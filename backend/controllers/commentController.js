import Comment from "../models/Comment.js";
import Video from "../models/video.js";

export const addComment = async (req, res) => {
    try {

        const { text } = req.body;
        const { videoId } = req.params;

    
        const video = await Video.findById(videoId);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        const comment = new Comment({
            text,
            user: req.user.id,
            video: videoId,
        });

        await comment.save();

        res.status(201).json({
            message: "Comment added successfully",
            comment,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};
export const getCommentsByVideo = async (req, res) => {

    try {

        const comments = await Comment.find({
            video: req.params.videoId,
        })
        .populate("user", "name profilePicture")
        .sort({ createdAt: -1 });

        res.status(200).json(comments);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const deleteComment = async (req, res) => {

    try {

        const comment = await Comment.findById(req.params.commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        // Authorization
        if (comment.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to delete this comment"
            });
        }

        await Comment.findByIdAndDelete(req.params.commentId);

        res.json({
            message: "Comment deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};