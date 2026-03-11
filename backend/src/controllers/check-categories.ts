import prisma from "../config/prisma.js";


async function checkCategories() {
  try {
    const categories = await prisma.category.findMany();
    console.log("Existing categories:", categories);

    if (categories.length === 0) {
      console.log("No categories found. Seeding defaults...");
      const defaults = ["Food", "Transport", "Rent", "Salary", "Entertainment"];
      for (const name of defaults) {
        await prisma.category.create({ data: { name } });
      }
      console.log("Seed complete.");
    }
  } catch (error) {
    console.error("Error checking/seeding categories:", error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
}

checkCategories();
