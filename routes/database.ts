import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

router.get("/test-db", async (req, res) => {
  try {
    await prisma.$connect();
    res.json({ message: "Database connected successfully!" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Database connection failed", details: error });
  }
  prisma.$disconnect();
});

export default router;
