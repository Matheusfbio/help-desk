import Send from "../utils/response.utils";
import { prisma } from "../../lib/prisma";
import { Request, Response } from "express";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserInfo:
 *       type: object
 *       properties:
 *         ok:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: "success"
 *         data:
 *           type: object
 *           properties:
 *             user:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "df6685ce-b928-4bb8-9ae4-7b217dfc7d77"
 *                 name:
 *                   type: string
 *                   example: "Matheus12"
 *                 email:
 *                   type: string
 *                   example: "matheus@example.com"
 *                 role:
 *                   type: string
 *                   enum: [USER, ADMIN]
 *                   example: "USER"
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                 updatedAt:
 *                   type: string
 *                   format: date-time
 *   securitySchemes:
 *     cookieAuth:
 *       type: apiKey
 *       in: cookie
 *       name: accessToken
 */

class UserController {
  /**
   * @swagger
   * /api/user/info:
   *   get:
   *     summary: Get current user information
   *     tags: [User]
   *     description: Retrieve information about the currently authenticated user
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: User information retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UserInfo'
   *       401:
   *         description: Unauthorized - invalid or missing access token
   *       404:
   *         description: User not found
   */
  /**
   * Get the user information based on the authenticated user.
   * The userId is passed from the AuthMiddleware.
   */
  static getUser = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId; // Extract userId from the authenticated request

      // Fetch the user data from the database (Prisma in this case)
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
          // Add other fields you want to return
        },
      });

      // If the user is not found, return a 404 error
      if (!user) {
        return Send.notFound(res, {}, "User not found");
      }

      // Return the user data in the response
      return Send.success(res, { user });
    } catch (error) {
      console.error("Error fetching user info:", error);
      return Send.error(res, {}, "Internal server error");
    }
  };
}

export default UserController;
