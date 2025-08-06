import { Request, Response } from "express";
import { UserModel } from "../models/user.model";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt";
import { response } from "../utils/responseStructure";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await UserModel.findOne({ email });

    if (existing) {
      return response(false, "Email already exists", null, 400, res);
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      name, email,
      password: hashed,
      role: role
    });

    const token = generateToken(user._id.toString(), user.role);

    return response(true, "User registered successfully", { user, token }, 201, res);
  } catch (err) {
    return response(false, "Registration failed", err, 500, res);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });

    if (!user) {
      return response(false, "User not found", null, 404, res);
    }

    if (!user.password) {
      return response(false, "Password not set", null, 400, res);
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return response(false, "Invalid credentials", null, 401, res);
    }

    const token = generateToken(user._id.toString(), user.role);

    return response(true, "Login successful", { user, token }, 200, res);
  } catch (err) {
    return response(false, "Login failed", err, 500, res);
  }
};
