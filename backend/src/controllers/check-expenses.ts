import prisma from "../config/prisma.js";

async function checkExpenses() {
  try {
    const expenses = await prisma.expense.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    });
    console.log("Recent expenses:", JSON.stringify(expenses, null, 2));
  } catch (error) {
    console.error("Error checking expenses:", error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
}

checkExpenses();
