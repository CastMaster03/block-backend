import { Router } from "express";
import {
  createBlog,
  updateBlog,
  deleteBlog,
  getBlogs,
  toggleLike,
} from "../controllers/blog.controller";
import { isAdmin, isAuthenticated } from "../middlewares/auth.middleware";
import upload from "../middlewares/upload.middleware";
import { createBlogValidation, updateBlogValidation } from "../validations/blog.validation";

const router = Router();

router.get("/", getBlogs);

router.post("/", [isAuthenticated, isAdmin, upload.single("media"), createBlogValidation], createBlog);
// router.post("/", [isAuthenticated, isAdmin, upload.single("media")], createBlog);
router.put("/:id", [isAuthenticated, isAdmin, upload.single("media"), updateBlogValidation], updateBlog);
// router.put("/:id", isAuthenticated, isAdmin, updateBlog);
router.delete("/:id", isAuthenticated, isAdmin, deleteBlog);

router.post("/:id/like", isAuthenticated, toggleLike);

export default router;
