import { Video } from "../models/Video.js";
import mongoose from "mongoose";

// ──────────────────────────────────────────────────────────────────────────────
// MOCK / SEED DATA — auto-inserted if collection is empty
// ──────────────────────────────────────────────────────────────────────────────
const MOCK_VIDEOS = [
  {
    title: "Avengers: Endgame",
    description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.",
    genre: "Action",
    releaseYear: 2019,
    duration: "3h 2m",
    thumbnailUrl: "/images/19.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  },
  {
    title: "Spider-Man: No Way Home",
    description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    genre: "Action",
    releaseYear: 2021,
    duration: "2h 28m",
    thumbnailUrl: "/images/20.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  },
  {
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    genre: "Horror",
    releaseYear: 2022,
    duration: "8 Episodes",
    thumbnailUrl: "/images/43.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    title: "City Hunter",
    description: "A premier sweeper who navigates the gritty underbelly of Tokyo must team up with a partner to solve a mysterious disappearance.",
    genre: "Comedy",
    releaseYear: 2023,
    duration: "1h 45m",
    thumbnailUrl: "/images/24.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
  },
  {
    title: "Dark Series",
    description: "A family saga with a supernatural twist, set in a German town, where the disappearance of two young children exposes the relationships among four families.",
    genre: "Thriller",
    releaseYear: 2022,
    duration: "10 Episodes",
    thumbnailUrl: "/images/44.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
  },
  {
    title: "Kantara",
    description: "A fiery young man clashes with an unforgiving forest officer in a south Indian village where spirituality, fate and folklore rule the lands.",
    genre: "Adventure",
    releaseYear: 2022,
    duration: "2h 30m",
    thumbnailUrl: "/images/40.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
  }
];

// ──────────────────────────────────────────────────────────────────────────────
// GET /api/videos — list all visible videos (optional genre filter)
// ──────────────────────────────────────────────────────────────────────────────
export const getVideos = async (req, res) => {
  const { genre } = req.query;

  // Auto-seed if collection is empty
  try {
    const count = await Video.countDocuments();
    if (count === 0) {
      await Video.insertMany(MOCK_VIDEOS);
    }
  } catch (seedErr) {
    console.error("Auto seeding failed:", seedErr);
  }

  const filter = { isVisible: true };
  if (genre && genre !== "All") {
    filter.genre = { $regex: new RegExp(`^${genre}$`, "i") };
  }
  const videos = await Video.find(filter).sort({ createdAt: -1 });
  res.json(videos);
};

// ──────────────────────────────────────────────────────────────────────────────
// GET /api/videos/:id — single video details
// ──────────────────────────────────────────────────────────────────────────────
export const getVideoById = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Video not found" });
  }
  const video = await Video.findById(req.params.id);
  if (video) res.json(video);
  else res.status(404).json({ message: "Video not found" });
};

// ──────────────────────────────────────────────────────────────────────────────
// POST /api/videos/upload — Create video with Cloudinary poster + external videoUrl
// ──────────────────────────────────────────────────────────────────────────────
export const uploadVideo = async (req, res) => {
  try {
    const { title, description, genre, releaseYear, duration, videoUrl } = req.body;

    if (!title || !videoUrl) {
      return res.status(400).json({ message: "Title and Video URL are required" });
    }

    // Cloudinary poster URL from multer-storage-cloudinary
    const posterUrl = req.file ? req.file.path : null;

    const video = await Video.create({
      title,
      description: description || "",
      genre: genre || "Uncategorized",
      releaseYear: releaseYear || new Date().getFullYear(),
      duration: duration || "—",
      posterUrl,
      thumbnailUrl: posterUrl, // also set thumbnailUrl for backward compat in frontend
      videoUrl,
    });

    res.status(201).json(video);
  } catch (error) {
    console.error("Upload video error:", error);
    res.status(500).json({ message: "Failed to create video entry", error: error.message });
  }
};

// ──────────────────────────────────────────────────────────────────────────────
// GET /api/videos/stream/:id — redirect to external video URL
// ──────────────────────────────────────────────────────────────────────────────
export const streamVideo = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Video not found" });
  }
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });

  // Redirect to the external video URL
  res.redirect(video.videoUrl);
};

// ──────────────────────────────────────────────────────────────────────────────
// GET /api/videos/download/:id — redirect to external URL for download
// ──────────────────────────────────────────────────────────────────────────────
export const downloadVideo = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Video not found" });
  }
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });

  // Redirect to external URL — browser will handle download
  res.redirect(video.videoUrl);
};