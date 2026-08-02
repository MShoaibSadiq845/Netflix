import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, "Name is required"],
    },
    userEmail: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
    },
    phone: {
      type: String,
      default: "",
    },
    message: {
      type: String,
      required: [true, "Message is required"],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["pending", "read", "replied"],
      default: "pending",
    },
    adminReply: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export const Application = mongoose.model("Application", applicationSchema);
