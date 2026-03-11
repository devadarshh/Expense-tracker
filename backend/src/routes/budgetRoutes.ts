import { Router } from "express";
import {
  createOrUpdateBudget,
  getBudgets,
} from "../controllers/budgetController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", authenticate, createOrUpdateBudget);
router.get("/", authenticate, getBudgets);

export default router;
