import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

router.post("/users", async (req, res) => {
  try {
    await prisma.user.create({
      data: req.body,
    });
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ error: "User creation failed", details: error });
  }
});

router.get("/users", async (req, res) => {
  const dataUsers = await prisma.user.findMany();
  res.json(dataUsers);
  console.log(dataUsers);
});

router.patch("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;
  try {
    const updateUser = await prisma.user.update({
      data: {
        name,
        email,
        password,
        role,
      },
      where: {
        id: String(id),
      },
    });
    res.json(updateUser);
    console.log(updateUser);
  } catch (error) {
    res.status(500).json({ error: "User update failed", details: error });
  }
});

export default router;
