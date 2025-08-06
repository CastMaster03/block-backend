import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { response } from '../utils/responseStructure';

const commentSchema = Joi.object({
  text: Joi.string().min(1).max(500).required(),
});

export const commentValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = commentSchema.validate(req.body);
  if (error) {
    return response(false, error.details[0].message, error, 400, res);
  }
  next();
};