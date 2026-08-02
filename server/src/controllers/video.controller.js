import { Video } from "../models/Video.js";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";

const MOCK_VIDEOS = [
  {
    title: "Avengers: Endgame",
    description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.",
    genre: "Action",
    releaseYear: 2019,
    duration: "3h 2m",
    thumbnailUrl: "/images/19.png",
    videoUrl: "/uploads/videos/sample.mp4"
  },
  {
    title: "Spider-Man: No Way Home",
    description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    genre: "Action",
    releaseYear: 2021,
    duration: "2h 28m",
    thumbnailUrl: "/images/20.png",
    videoUrl: "/uploads/videos/sample.mp4"
  },
  {
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    genre: "Horror",
    releaseYear: 2022,
    duration: "8 Episodes",
    thumbnailUrl: "/images/43.png",
    videoUrl: "/uploads/videos/sample.mp4"
  },
  {
    title: "City Hunter",
    description: "A premier sweeper who navigates the gritty underbelly of Tokyo must team up with a partner to solve a mysterious disappearance.",
    genre: "Comedy",
    releaseYear: 2023,
    duration: "1h 45m",
    thumbnailUrl: "/images/24.png",
    videoUrl: "/uploads/videos/sample.mp4"
  },
  {
    title: "Dark Series",
    description: "A family saga with a supernatural twist, set in a German town, where the disappearance of two young children exposes the relationships among four families.",
    genre: "Thriller",
    releaseYear: 2022,
    duration: "10 Episodes",
    thumbnailUrl: "/images/44.png",
    videoUrl: "/uploads/videos/sample.mp4"
  },
  {
    title: "Kantara",
    description: "A fiery young man clashes with an unforgiving forest officer in a south Indian village where spirituality, fate and folklore rule the lands.",
    genre: "Adventure",
    releaseYear: 2022,
    duration: "2h 30m",
    thumbnailUrl: "/images/40.png",
    videoUrl: "/uploads/videos/sample.mp4"
  }
];

// Get all visible movies (with optional genre filtering)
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
    // case-insensitive query match
    filter.genre = { $regex: new RegExp(`^${genre}$`, "i") };
  }
  const videos = await Video.find(filter).sort({ createdAt: -1 });
  res.json(videos);
};

// Get single video details
export const getVideoById = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Video not found" });
  }
  const video = await Video.findById(req.params.id);
  if (video) res.json(video);
  else res.status(404).json({ message: "Video not found" });
};

// Upload Video + Thumbnail (Admin only)
export const uploadVideo = async (req, res) => {
  const { title, description, genre, releaseYear, duration } = req.body;

  if (!req.files || !req.files.video || !req.files.thumbnail) {
    return res.status(400).json({ message: "Please upload both video and thumbnail files" });
  }

  const videoUrl = `/uploads/videos/${req.files.video[0].filename}`;
  const thumbnailUrl = `/uploads/thumbnails/${req.files.thumbnail[0].filename}`;

  const video = await Video.create({
    title,
    description,
    genre,
    releaseYear,
    duration,
    videoUrl,
    thumbnailUrl,
  });

  res.status(201).json(video);
};

// Stream Video Chunking (Protected by Subscription)
export const streamVideo = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Video not found" });
  }
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });

  const videoPath = path.join(process.cwd(), video.videoUrl);
  if (!fs.existsSync(videoPath)) {
    return res.status(404).json({ message: "Video file missing on server" });
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunksize = end - start + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": "video/mp4",
    };
    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
};

// Download Video securely (entitlement verified via middleware)
export const downloadVideo = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Video not found" });
  }
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });

  const videoPath = path.join(process.cwd(), video.videoUrl);
  if (!fs.existsSync(videoPath)) {
    return res.status(404).json({ message: "Video file missing on server" });
  }

  res.download(videoPath, `${video.title}.mp4`, (err) => {
    if (err) {
      console.error("Secure download error:", err);
      if (!res.headersSent) {
        res.status(500).json({ message: "Failed to download video file" });
      }
    }
  });
};