import express from "express";
import { toggleWatchlist, getWatchlist } from "../controllers/watchlist.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/:id", protect, toggleWatchlist);
router.get("/", protect, getWatchlist);

export default router;
