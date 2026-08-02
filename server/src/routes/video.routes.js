import express from "express";
import { getVideos, getVideoById, uploadVideo, streamVideo, downloadVideo } from "../controllers/video.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/role.middleware.js";
import { checkSubscription } from "../middlewares/subscription.middleware.js";
import { upload } from "../config/multer.js";

const router = express.Router();

router.get("/", getVideos);

// Stream route protected by Auth & Active Subscription
router.get("/stream/:id", protect, checkSubscription, streamVideo);

// Download route protected by Auth & Active Subscription
router.get("/download/:id", protect, checkSubscription, downloadVideo);

// Generic single video — MUST be last so /stream/:id and /download/:id match first
router.get("/:id", getVideoById);

// Upload route protected by Admin check
router.post(
  "/upload",
  protect,
  adminOnly,
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  uploadVideo
);

export default router;