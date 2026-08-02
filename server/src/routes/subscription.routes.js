import express from "express";
import { activateFreeTrial, activatePlan } from "../controllers/subscription.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/free-trial", protect, activateFreeTrial);
router.post("/activate", protect, activatePlan);

export default router;