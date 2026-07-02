import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    uploadVideo,
    getAllVideos,
    getVideoById,
    likeVideo,
    dislikeVideo,
    deleteVideo,
    updateVideo,
    searchVideos
} from "../controllers/videoController.js";

const router = express.Router();

router.get("/search", searchVideos);
router.get("/", getAllVideos);
router.get("/:id", getVideoById);
router.put("/:id/like", protect, likeVideo);
router.put("/:id/dislike", protect, dislikeVideo);
router.delete("/:id", protect, deleteVideo);
router.put("/:id", protect, updateVideo);
router.post("/upload", protect, uploadVideo);

export default router;