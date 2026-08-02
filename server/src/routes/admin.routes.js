import express from "express";
import { getAllUsers, toggleBlockUser, toggleVideoVisibility, getAllAdminVideos } from "../controllers/admin.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/role.middleware.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/users", getAllUsers);
router.put("/users/block/:id", toggleBlockUser);
router.get("/videos", getAllAdminVideos);
router.put("/videos/visibility/:id", toggleVideoVisibility);

export default router;