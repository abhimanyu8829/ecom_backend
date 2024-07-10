import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../../data-source";
import { User } from "../../entity/User";
import {
  successResponse,
  errorResponse,
} from "../../middleware/errorhandler/responseHandler";
import { ExReq } from "../../types/auth";

const userRep = AppDataSource.getRepository(User);

export const updateUserDetails = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { firstName, lastName, age, password } = req.body;
    const user = req.user;

    const existingUser = await userRep.findOneBy({ id: user.id });

    if (!existingUser) {
      return res.status(404).json(errorResponse({}, 404, "User not found"));
    }

    if (firstName) existingUser.firstName = firstName;
    if (lastName) existingUser.lastName = lastName;
    if (age) existingUser.age = age;
    if (password) existingUser.password = password;

    await userRep.save(existingUser);

    res
      .status(200)
      .json(
        successResponse(existingUser, "User details updated successfully", 200)
      );
  } catch (err: any) {
    next(err);
  }
};
