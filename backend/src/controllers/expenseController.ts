import { type Response } from "express";
import { type AuthRequest } from "../middleware/authMiddleware.js";
import prisma from "../config/prisma.js";
import { type Server } from "socket.io";
import { invalidateDashboardStats } from "../services/cacheService.js";

export const createExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { amount, description, categoryId, date } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 1. Create the expense
    const expense = await prisma.expense.create({
      data: {
        amount,
        description,
        categoryId,
        date: date ? new Date(date) : new Date(),
        userId,
      },
    });

    // 1.5 Invalidate cache
    await invalidateDashboardStats(userId);

    // 2. Real-time check: Calculate total expenses for this month's budget
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const budget = await prisma.budget.findUnique({
      where: { userId_month_year: { userId, month, year } },
    });

    if (budget) {
      const expenses = await prisma.expense.aggregate({
        where: {
          userId,
          date: {
            gte: new Date(year, month - 1, 1),
            lt: new Date(year, month, 1),
          },
        },
        _sum: { amount: true },
      });

      const totalSpent = Number(expenses._sum.amount) || 0;

      // 3. Emit alert if limit exceeded
      if (totalSpent > Number(budget.limit)) {
        const io: Server = req.app.get("io");
        io.emit(`budget_alert_${userId}`, {
          message: `Warning: You have exceeded your budget for ${month}/${year}!`,
          totalSpent,
          limit: budget.limit,
        });
      }
    }

    res.status(201).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getExpenses = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const expenses = await prisma.expense.findMany({
      where: { userId },
      include: { category: true },
      orderBy: { date: "desc" },
    });

    res.status(200).json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const updateExpense = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const { amount, description, categoryId, date } = req.body;
    const userId = req.user?.userId;

    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const updateData: any = {};
    if (amount !== undefined) updateData.amount = amount;
    if (description !== undefined) updateData.description = description;
    if (categoryId !== undefined) updateData.categoryId = categoryId as string;
    if (date !== undefined) updateData.date = new Date(date);

    const expense = await prisma.expense.update({
      where: { id, userId },
      data: updateData,
    });
    await invalidateDashboardStats(userId);
    res.status(200).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteExpense = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const userId = req.user?.userId;

    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    await prisma.expense.delete({
      where: { id, userId },
    });

    await invalidateDashboardStats(userId);
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
