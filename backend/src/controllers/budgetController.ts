import { type Response } from "express";
import { type AuthRequest } from "../middleware/authMiddleware.js";
import prisma from "../config/prisma.js";
import { invalidateDashboardStats } from "../services/cacheService.js";

export const createOrUpdateBudget = async (req: AuthRequest, res: Response) => {
  try {
    const { amount, month, year, limit } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const budget = await prisma.budget.upsert({
      where: {
        userId_month_year: {
          userId,
          month: parseInt(month),
          year: parseInt(year),
        },
      },
      update: {
        amount,
        limit: limit || amount, // Default limit to amount if not provided
      },
      create: {
        amount,
        month: parseInt(month),
        year: parseInt(year),
        limit: limit || amount,
        userId,
      },
    });

    await invalidateDashboardStats(userId);

    res.status(200).json(budget);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getBudgets = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const budgets = await prisma.budget.findMany({
      where: { userId },
      orderBy: [{ year: "desc" }, { month: "desc" }],
    });

    res.status(200).json(budgets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
