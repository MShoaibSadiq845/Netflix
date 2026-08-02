import { User } from "../models/User.js";
import { Video } from "../models/Video.js";

// Toggle video in User's watchlist
export const toggleWatchlist = async (req, res) => {
  const { id } = req.params;
  const videoId = id;
  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Check if video exists
  const video = await Video.findById(videoId);
  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  const isAlreadyInWatchlist = user.watchlist.includes(videoId);

  if (isAlreadyInWatchlist) {
    // Remove it
    user.watchlist = user.watchlist.filter(
      (id) => id.toString() !== videoId.toString()
    );
    await user.save();
    return res.json({
      message: "Removed from watchlist",
      watchlist: user.watchlist,
    });
  } else {
    // Add it
    user.watchlist.push(videoId);
    await user.save();
    return res.json({
      message: "Added to watchlist",
      watchlist: user.watchlist,
    });
  }
};

// Get User's watchlist videos
export const getWatchlist = async (req, res) => {
  const user = await User.findById(req.user._id).populate("watchlist");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user.watchlist);
};
