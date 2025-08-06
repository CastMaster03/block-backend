import mongoose from "mongoose";


const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    mediaUrl: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    status: {
      type: String,
      enum: ['active', 'deleted'],
      default: 'active'
    },
  },
  { timestamps: true }
);

export const BlogModel = mongoose.model("Blog", blogSchema);
