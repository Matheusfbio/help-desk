import jwt from "jsonwebtoken";
import type { User } from "../roles/users/model/UserModel";

function generateToken(user: User) {
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });
}
