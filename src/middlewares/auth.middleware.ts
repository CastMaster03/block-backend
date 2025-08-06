import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { response } from "../utils/responseStructure";

export const isAuthenticated = (req: any, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return response(false, "Unauthorized", null, 401, res);
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return response(false, "Forbidden", err, 403, res);
  }
};

export const isAdmin = (req: Request | any, res: Response, next: NextFunction) => {
  if (req.user?.role.toString().toLowerCase() !== "admin") {
    return response(false, "Access denied. Admins only.", null, 403, res);
  }
  next();
};