import { Router } from "express";
import { prisma } from "../lib/prisma.js";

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
});

router.get("/users", async (req, res) => {
  const users = await prisma.users.findMany();
  res.json(users);
});

export default router;
