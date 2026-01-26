import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: User unique identifier
 *           example: "693e39d9-bd26-4746-88c5-431fc9723ce3"
 *         name:
 *           type: string
 *           description: User full name
 *           example: "Matheus Fabio"
 *         email:
 *           type: string
 *           format: email
 *           description: User email address
 *           example: "matheus@test.com"
 *         password:
 *           type: string
 *           description: User password
 *           example: "Dawe8"
 *         role:
 *           type: string
 *           enum: [USER, ADMIN]
 *           description: User role
 *           example: "USER"
 *     UserInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - role
 *       properties:
 *         name:
 *           type: string
 *           example: "Matheus Fabio"
 *         email:
 *           type: string
 *           format: email
 *           example: "matheus@test.com"
 *         password:
 *           type: string
 *           example: "Alegri@18"
 *         role:
 *           type: string
 *           enum: [USER, ADMIN]
 *           example: "USER"
 *     Error:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *         details:
 *           type: object
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     description: Retrieve a list of all users in the system
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       500:
 *         description: Internal server error
 */
router.get("/users", async (req, res) => {
  const dataUsers = await prisma.user.findMany();
  res.json(dataUsers);
  console.log(dataUsers);
});

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     description: Create a new user in the system
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User created successfully"
 *       500:
 *         description: User creation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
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

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Update a user
 *     tags: [Users]
 *     description: Update an existing user by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *         example: "693e39d9-bd26-4746-88c5-431fc9723ce3"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Matheus Lima"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "Lima@test.com"
 *               password:
 *                 type: string
 *                 example: "Alegri@18"
 *               role:
 *                 type: string
 *                 enum: [USER, ADMIN]
 *                 example: "ADMIN"
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       500:
 *         description: User update failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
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

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete a user
 *     tags: [Users]
 *     description: Delete an existing user by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *         example: "693e39d9-bd26-4746-88c5-431fc9723ce3"
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       500:
 *         description: User deletion failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deleteUser = await prisma.user.delete({
      where: {
        id: String(id),
      },
    });
    res.json(deleteUser);
  } catch (error) {
    res.status(500).json({ error: "User delete failed", details: error });
  }
});

export default router;
