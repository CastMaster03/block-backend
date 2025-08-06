import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { response } from '../utils/responseStructure';

export const blogCreateValidation = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  mediaUrl: Joi.string().allow('', null),
  mediaType: Joi.string().valid('image', 'gif', 'video', 'url').allow(null)
});

export const blogUpdateValidation = Joi.object({
  title: Joi.string(),
  description: Joi.string(),
  mediaUrl: Joi.string().allow('', null),
  mediaType: Joi.string().valid('image', 'gif', 'video', 'url').allow(null)
});


export const createBlogValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = blogCreateValidation.validate(req.body);
  if (error) {
    return response(false, error.details[0].message, error, 400, res);
  }
  next();
};

export const updateBlogValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = blogUpdateValidation.validate(req.body);
  if (error) {
    return response(false, error.details[0].message, error, 400, res);
  }
  next();
};