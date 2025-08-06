import { Router } from "express";
import { addComment, getComments } from "../controllers/comment.controller";
import { isAuthenticated } from "../middlewares/auth.middleware";
import { commentValidation } from "../validations/comment.validation";

const router = Router();

router.get("/:id", getComments);
router.post("/:id", [isAuthenticated, commentValidation], addComment);

export default router;
