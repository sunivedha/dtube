import express from "express";
import {
    getUserProfile,
    subscribeUser,
    unsubscribeUser,
    getMyProfile,
    updateMyProfile,
} from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();
router.get(
    "/profile/me",
    protect,
    getMyProfile
);

router.put(
    "/profile/me",
    protect,
    updateMyProfile
);
router.get("/channel/me", protect, getMyProfile);
router.get("/:id", getUserProfile);
router.put("/:id/subscribe", protect, subscribeUser);
router.put("/:id/unsubscribe", protect, unsubscribeUser);

export default router;