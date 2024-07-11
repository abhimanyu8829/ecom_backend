import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../../data-source";
import { User } from "../../entity/User";
import {
  successResponse,
  errorResponse,
} from "../../middleware/errorhandler/responseHandler";
import { ExReq } from "../../types/auth";

const userRep = AppDataSource.getRepository(User);

// Function to verify password (without using bcrypt)
const verifyPassword = (
  enteredPassword: string,
  storedPassword: string
): boolean => {
  return enteredPassword === storedPassword; // Assuming passwords are stored in plain text (not recommended for production)
};

// Function to change password
export const changePassword = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user; // Assuming user is authenticated and set in req.user
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res
        .status(400)
        .json(
          errorResponse({}, 400, "Old password and new password are required")
        );
    }

    const existingUser = await userRep.findOne({ where: { id: user.id } });

    if (!existingUser) {
      return res.status(404).json(errorResponse({}, 404, "User not found"));
    }

    // Verify old password
    const isPasswordValid = verifyPassword(oldPassword, existingUser.password);
    if (!isPasswordValid) {
      return res
        .status(400)
        .json(errorResponse({}, 400, "Old password is incorrect"));
    }

    // Update password
    existingUser.password = newPassword; // Ensure to hash the password in a real scenario

    await userRep.save(existingUser);

    res
      .status(200)
      .json(successResponse({}, "Password changed successfully", 200));
  } catch (err: any) {
    console.error("Error changing password:", err);
    next(err);
  }
};
