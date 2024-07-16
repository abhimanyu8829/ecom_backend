import { Request, Response } from "express";
import { AppDataSource } from "../../data-source";
import { User } from "../../entity/User";
import { sign } from "jsonwebtoken";
import { JWT_SEC_KEY } from "../../config/config";
const userRepository = AppDataSource.getRepository(User);

export async function register(req: Request, res: Response) {
  const { firstName, lastName, age, email, password, confirmPassword } =
    req.body;

  if (!firstName || firstName === "") {
    return res.status(400).json({
      success: false,
      message: "First name is required",
    });
  }
  if (!lastName || lastName === "") {
    return res.status(400).json({
      success: false,
      message: "Last name is required",
    });
  }
  if (!email || email === "") {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }
  if (!password || password === "") {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match",
    });
  }

  const existingUser = await userRepository.findOneBy({ email });

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email is already registered",
    });
  }

  // Create a new user
  const user = new User();
  user.firstName = firstName;
  user.lastName = lastName;
  user.age = age;
  user.email = email;
  user.password = password;
  user.isEmailVerified = false;

  try {
    await userRepository.save(user);
    return res.json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    console.error("Error saving user:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || email === "") {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  if (!password || password === "") {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }

  const user = await userRepository.findOneBy({ email });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid email",
    });
  }

  if (password !== user.password) {
    return res.status(400).json({
      success: false,
      message: "Invalid password",
    });
  }

  const token = sign(
    {
      id: user.id,
      email: user.email,
    },
    JWT_SEC_KEY,
    {
      expiresIn: "10h",
    }
  );

  res.json({
    success: true,
    message: "User logged in successfully",
    data: {
      token,
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
    },
  });
}
