import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";
import { JWT_SEC_KEY } from "../config/config";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";

const userRepository = AppDataSource.getRepository(User);

async function authenticate(req: Request, res: Response, next: NextFunction) {
  const authorization = req.headers.authorization; //  "Berrer {token}"

  if (!authorization) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  const token = authorization.split(" ")[1];

  try {
    const data = (await verify(token, JWT_SEC_KEY)) as {
      id: number;
      email: string;
    };

    const user = await userRepository.findOneBy({ id: data.id });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // @ts-ignore
    req.user = user;
    next();
  } catch (error: unknown) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
}

export default authenticate;
