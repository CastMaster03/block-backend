import { Request, Response } from "express";
import { BlogModel } from "../models/blog.model";
import { response } from "../utils/responseStructure";

export const createBlog = async (req: any, res: Response) => {
  try {
    const { title, description } = req.body;
    const mediaFile = req.file ? req.file.filename : null;

    const newBlog = await BlogModel.create({
      title,
      description,
      mediaUrl: mediaFile,
      status: 'active',
      createdBy: req.user.userId,
    });
    console.log('mediaFile', mediaFile);
    console.log('newBlog', newBlog);
    return response(true, "Blog created successfully", newBlog, 201, res);
  } catch (error) {
    return response(false, "Failed to create blog", error, 400, res);
  }
};

export const updateBlog = async (req: any, res: Response) => {
  try {
    const blogId = req.params.id;
    const blog = await BlogModel.findById(blogId);
    // const mediaFile = req.file ? req.file.filename : null;

    if (!blog) {
      return response(false, "Blog not found", null, 404, res);
    }

    if (blog.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
      return response(false, "Unauthorized", null, 403, res);
    }

    const { title, description } = req.body;
    let mediaFile = blog.mediaUrl;

    // console.log('mediaFile', mediaFile);
    if (req.file) {
      mediaFile = req.file.filename;
    }

    blog.title = title || blog.title;
    blog.description = description || blog.description;
    blog.mediaUrl  = mediaFile;

    // console.log('blog', blog);
    await blog.save();

    const updatedBlog = await BlogModel.findByIdAndUpdate(blogId, req.body, { new: true });
    // console.log('updateBlog', updateBlog);
    return response(true, "Blog updated successfully", updatedBlog, 200, res);
  } catch (error) {
    return response(false, "Failed to update blog", error, 400, res);
  }
};

export const deleteBlog = async (req: any, res: Response) => {
  try {
    const blogId = req.params.id;
    const blog = await BlogModel.findById(blogId);

    if (!blog) {
      return response(false, "Blog not found", null, 404, res);
    }

    if (blog.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
      return response(false, "Unauthorized", null, 403, res);
    }

    blog.status = 'deleted';
    console.log('blog', blog);
    await blog.save();

    return response(true, "Blog deleted successfully", null, 200, res);
  } catch (error) {
    return response(false, "Failed to delete blog", error, 400, res);
  }
};

export const getBlogs = async (_req: Request, res: Response) => {
  try {
    const blogs = await BlogModel.find({ status: 'active' })
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    return response(true, "Blogs fetched successfully", blogs, 200, res);
  } catch (error) {
    return response(false, "Failed to fetch blogs", error, 400, res);
  }
};

export const toggleLike = async (req: any, res: Response) => {
  try {
    const blogId = req.params.id;
    const userId = req.user.userId;

    const blog = await BlogModel.findById(blogId);

    if (!blog) {
      return response(false, "Blog not found", null, 404, res);
    }

    const hasLiked = blog.likes.includes(userId);

    if (hasLiked) {
      blog.likes = blog.likes.filter((id) => id.toString() !== userId);
    } else {
      blog.likes.push(userId);
    }

    await blog.save();

    return response(
      true,
      hasLiked ? "Blog unliked" : "Blog liked",
      { likes: blog.likes.length, liked: !hasLiked },
      200,
      res
    );
  } catch (error) {
    return response(false, "Failed to toggle like", error, 400, res);
  }
};
