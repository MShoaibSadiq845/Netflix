import express from "express";
import {
  submitApplication,
  getAllApplications,
  replyToApplication,
  toggleReadApplication,
  deleteApplication,
} from "../controllers/application.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/role.middleware.js";

const router = express.Router();

// Public submission
router.post("/", submitApplication);

// Admin-only management
router.get("/", protect, adminOnly, getAllApplications);
router.post("/:id/reply", protect, adminOnly, replyToApplication);
router.put("/:id/read", protect, adminOnly, toggleReadApplication);
router.delete("/:id", protect, adminOnly, deleteApplication);

export default router;
