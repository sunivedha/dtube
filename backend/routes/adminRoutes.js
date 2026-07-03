import express from "express";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import {
    getDashboardStats,
    getAllUsers,
    deleteUser,
    getAllComments,
    deleteComment,
    getAllVideos,
} from "../controllers/adminController.js";

const router = express.Router();

router.get(
    "/dashboard",
    protect,
    adminOnly,
    getDashboardStats
);
router.get(
    "/users",
    protect,
    adminOnly,
    getAllUsers
);

router.delete(
    "/users/:id",
    protect,
    adminOnly,
    deleteUser
);

router.get(
    "/comments",
    protect,
    adminOnly,
    getAllComments
);

router.delete(
    "/comments/:id",
    protect,
    adminOnly,
    deleteComment
);

router.get(
    "/videos",
    protect,
    adminOnly,
    getAllVideos
);

export default router;