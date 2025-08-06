import { Request, Response } from "express";
import { CommentModel } from "../models/comment.model";
import { response } from "../utils/responseStructure";

export const addComment = async (req: any, res: Response) => {
  try {
    const { text } = req.body;
    const comment = await CommentModel.create({
      blogId: req.params.id,
      userId: req.user.userId,
      text,
    }); 
    return response(true, "Comment added successfully", comment, 201, res);
  } catch (err) {
    return response(false, "Failed to add comment", err, 400, res);
  }
};

export const getComments = async (req: Request, res: Response) => {
  try {
    const comments = await CommentModel.find({ blogId: req.params.id }).populate("userId", "name");
    return response(true, "Comments fetched successfully", comments, 200, res);
  } catch (err) {
    return response(false, "Failed to fetch comments", err, 400, res);
  }
};
