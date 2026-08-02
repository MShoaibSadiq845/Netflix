import { User } from "../models/User.js";
import { Video } from "../models/Video.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.json(users);
};

export const toggleBlockUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.isBlocked = !user.isBlocked;
  await user.save();

  res.json({ message: `User ${user.isBlocked ? "Blocked" : "Unblocked"} successfully`, user });
};

export const toggleVideoVisibility = async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });

  video.isVisible = !video.isVisible;
  await video.save();

  res.json({ message: `Video visibility updated to ${video.isVisible}`, video });
};

export const getAllAdminVideos = async (req, res) => {
  const videos = await Video.find().sort({ createdAt: -1 });
  res.json(videos);
};