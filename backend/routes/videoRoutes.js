import express from "express";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import {
    uploadVideo,
    getAllVideos,
    getVideoById,
    likeVideo,
    dislikeVideo,
    deleteVideo,
    updateVideo,
    getTrendingVideos,
    getSubscribedVideos,
    searchVideos,
    adminDeleteVideo
} from "../controllers/videoController.js";

const router = express.Router();


router.get("/search", searchVideos);
router.get("/trending", getTrendingVideos);
router.put("/:id/like", protect, likeVideo);
router.put("/:id/dislike", protect, dislikeVideo);
router.delete("/:id", protect, deleteVideo);
router.put("/:id", protect, updateVideo);
router.post("/upload", protect, uploadVideo);
router.get("/subscriptions", protect, getSubscribedVideos);
router.get("/", getAllVideos);
router.get("/:id", getVideoById);
router.delete(
    "/admin/:id",
    protect,
    adminOnly,
    adminDeleteVideo
);

export default router;