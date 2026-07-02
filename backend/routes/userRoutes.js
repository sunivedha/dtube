import express from "express";
import {
    getUserProfile,
    subscribeUser,
    unsubscribeUser
} from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", getUserProfile);
router.put("/:id/subscribe", protect, subscribeUser);
router.put("/:id/unsubscribe", protect, unsubscribeUser);

export default router;