import { Scalekit } from "@scalekit-sdk/node";
import dotenv from "dotenv";

dotenv.config();

const environmentUrl = process.env.SCALEKIT_ENVIRONMENT_URL!;
const clientId = process.env.SCALEKIT_CLIENT_ID!;
const clientSecret = process.env.SCALEKIT_CLIENT_SECRET!;

if (!environmentUrl || !clientId || !clientSecret) {
  console.warn(
    "Scalekit environment variables are missing. Auth might not work correctly.",
  );
}

export const scalekit = new Scalekit(environmentUrl, clientId, clientSecret);
