import User from "../models/users.js";
import Video from "../models/video.js";
import Comment from "../models/Comment.js";

export const getDashboardStats = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalVideos = await Video.countDocuments();

        const totalComments = await Comment.countDocuments();

        const videos = await Video.find({}, "views");

        let totalViews = 0;

        videos.forEach(video => {
            totalViews += video.views;
        });

        res.json({
            totalUsers,
            totalVideos,
            totalComments,
            totalViews,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

export const deleteUser = async (req, res) => {

    try {

        if (req.user.id === req.params.id) {

            return res.status(400).json({
                message: "You cannot delete your own admin account",
            });

        }

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found",
            });

        }

            await Video.deleteMany({
                uploader: user._id,
            });

            await Comment.deleteMany({
                user: user._id,
            });

            await user.deleteOne();

        res.json({
            message: "User deleted successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const getAllComments = async (req, res) => {

    try {

        const comments = await Comment.find()
            .populate("user", "name email")
            .populate("video", "title");

        res.json(comments);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

export const deleteComment = async (req, res) => {

    try {

        const comment = await Comment.findById(req.params.id);

        if (!comment) {

            return res.status(404).json({
                message: "Comment not found",
            });

        }

        await comment.deleteOne();

        res.json({
            message: "Comment deleted successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const getAllVideos = async (req, res) => {

    try {

        const videos = await Video.find()
            .populate("uploader", "name email")
            .sort({ createdAt: -1 });

        res.json(videos);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};