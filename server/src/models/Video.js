import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    genre: { type: String, required: true },
    releaseYear: { type: Number, default: () => new Date().getFullYear() },
    duration: { type: String, default: "—" },
    // Cloudinary poster image URL (new uploads)
    posterUrl: { type: String, default: null },
    // Legacy local thumbnail path (kept for backward compat with seeded data)
    thumbnailUrl: { type: String, default: null },
    // External streaming link (YouTube, Google Drive, direct MP4 URL, etc.)
    videoUrl: { type: String, required: true },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Video = mongoose.model("Video", videoSchema);