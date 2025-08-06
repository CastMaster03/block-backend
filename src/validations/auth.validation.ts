import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { response } from '../utils/responseStructure';

const registerValidationSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'user').default('user')
});

export const loginValidationSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const registerValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = registerValidationSchema.validate(req.body);
  if (error) {
    return response(false, error.details[0].message, error, 400, res);
  }
  next();
};
export const loginValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = loginValidationSchema.validate(req.body);
  if (error) {
    return response(false, error.details[0].message, error, 400, res);
  }
  next();
};