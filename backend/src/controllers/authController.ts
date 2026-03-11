import { type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import prisma from "../config/prisma.js";
import { generateToken } from "../utils/jwtUtils.js";
import { scalekit } from "../config/scalekit.js";

export const getScalekitAuthUrl = async (req: Request, res: Response) => {
  try {
    const { email, organizationId, connectionId, provider } = req.query;

    const options: any = {
      scopes: ["openid", "profile", "email"],
    };

    if (email && typeof email === "string") {
      options.loginHint = email;
      const domain = email.split("@")[1];
      // Only set domainHint for non-common domains to trigger SSO discovery
      const commonDomains = [
        "gmail.com",
        "outlook.com",
        "hotmail.com",
        "yahoo.com",
        "icloud.com",
      ];
      if (domain && !commonDomains.includes(domain.toLowerCase())) {
        options.domainHint = domain;
      } else if (domain) {
        // Map common domains to social providers
        const lowerDomain = domain.toLowerCase();
        if (lowerDomain === "gmail.com") {
          options.provider = "google";
        } else if (
          lowerDomain === "outlook.com" ||
          lowerDomain === "hotmail.com"
        ) {
          options.provider = "microsoft";
        } else if (lowerDomain === "yahoo.com") {
          options.provider = "yahoo";
        } else if (lowerDomain === "icloud.com") {
          options.provider = "apple";
        }
      }
    }

    if (organizationId) options.organizationId = organizationId as string;
    if (connectionId) options.connectionId = connectionId as string;
    if (provider) options.provider = provider as string;

    const url = scalekit.getAuthorizationUrl(
      process.env.SCALEKIT_CALLBACK_URL!,
      options,
    );
    res.json({ url });
  } catch (error) {
    console.error("Scalekit Auth URL Error:", error);
    res.status(500).json({ message: "Failed to generate auth URL" });
  }
};

export const handleScalekitCallback = async (req: Request, res: Response) => {
  const { code } = req.query;
  if (!code || typeof code !== "string") {
    return res.status(400).json({ message: "Invalid authorization code" });
  }

  try {
    const result = await scalekit.authenticateWithCode(
      code,
      process.env.SCALEKIT_CALLBACK_URL!,
    );

    const { user: scalekitUser } = result;

    // Sync user with our database
    let user = await prisma.user.findUnique({
      where: { email: scalekitUser.email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email: scalekitUser.email,
          name: scalekitUser.name || scalekitUser.email.split("@")[0] || "",
          password: "", // Scalekit users don't need a local password
        },
      });
    }

    // Generate our JWT (or we could use Scalekit's ID token directly)
    const token = generateToken(user.id);

    // Set HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Redirect back to frontend with user info (or handle on frontend)
    res.redirect(`${process.env.FRONTEND_URL}/dashboard?login=success`);
  } catch (error) {
    console.error("Scalekit Callback Error:", error);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    const token = generateToken(user.id);
    res.status(201).json({
      user: { id: user.id, email: user.email, name: user.name },
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user.id);
    res.status(200).json({
      user: { id: user.id, email: user.email, name: user.name },
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
import { type AuthRequest } from "../middleware/authMiddleware.js";

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { name, email } = req.body;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const user = await prisma.user.update({
      where: { id: userId },
      data: { name, email },
      select: { id: true, email: true, name: true },
    });

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const logout = async (req: Request, res: Response) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logged out successfully" });
};
