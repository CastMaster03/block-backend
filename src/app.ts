import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db";
import path from "path";

dotenv.config();

import authRoutes from "./routes/auth.routes";
import blogRoutes from "./routes/blog.routes";
import commentRoutes from "./routes/comment.routes";

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
console.log('first', path.join(__dirname, "..", "/uploads"));
app.use("/uploads", express.static(path.join(__dirname, "..", "/uploads")));

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/comments", commentRoutes);

app.get("/", (_, res) => {
  res.send("Blog API is running");
});

export default app;
