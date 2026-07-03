import Video from "../models/video.js";
import User from "../models/users.js";

export const uploadVideo = async (req, res) => {

    try {

        const {
            title,
            description,
            videoUrl,
            thumbnailUrl,
            category,
        } = req.body;

        const video = new Video({
            title,
            description,
            videoUrl,
            thumbnailUrl,
            category,
            uploader: req.user.id,
        });

        await video.save();

        res.status(201).json({
            message: "Video uploaded successfully",
            video,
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
            .populate("uploader", "name email profilePicture subscribers")
            .sort({ createdAt: -1 });

        res.status(200).json(videos);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const getVideoById = async (req, res) => {

    try {

        const video = await Video.findById(req.params.id)
            .populate("uploader", "name email profilePicture subscribers");
        if (!video) {
            return res.status(404).json({
                message: "Video not found",
            });
        }

        video.views += 1;

        await video.save();

        res.status(200).json(video);
    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const likeVideo = async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        const userId = req.user.id;

        if (video.likes.includes(userId)) {

            video.likes = video.likes.filter(
                id => id.toString() !== userId
            );

            await video.save();

            return res.json({
                message: "Like removed"
            });
        }

        video.dislikes = video.dislikes.filter(
            id => id.toString() !== userId
        );

        video.likes.push(userId);

        await video.save();

        res.json({
            message: "Video liked"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const dislikeVideo = async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        const userId = req.user.id;

        if (video.dislikes.includes(userId)) {

            video.dislikes = video.dislikes.filter(
                id => id.toString() !== userId
            );

            await video.save();

            return res.json({
                message: "Dislike removed"
            });
        }

        video.likes = video.likes.filter(
            id => id.toString() !== userId
        );

       
        video.dislikes.push(userId);

        await video.save();

        res.json({
            message: "Video disliked"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const deleteVideo = async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

     
        if (video.uploader.toString() !== req.user.id) {

            return res.status(403).json({
                message: "You are not authorized to delete this video"
            });

        }

        await Video.findByIdAndDelete(req.params.id);

        res.json({
            message: "Video deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const updateVideo = async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        if (video.uploader.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to edit this video"
            });
        }

        const {
            title,
            description,
            thumbnailUrl,
            category
        } = req.body;

        if (title) video.title = title;
        if (description) video.description = description;
        if (thumbnailUrl) video.thumbnailUrl = thumbnailUrl;
        if (category) video.category = category;

        await video.save();

        res.json({
            message: "Video updated successfully",
            video
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const searchVideos = async (req, res) => {

    try {

        const query = req.query.q;

        const videos = await Video.find({
            title: {
                $regex: query,
                $options: "i",
            },
        })
        .populate("uploader", "name profilePicture")
        .sort({ createdAt: -1 });

        res.status(200).json(videos);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const getTrendingVideos = async (req, res) => {

    try {

        const videos = await Video.find()
            .populate("uploader", "name profilePicture")
            .sort({
                views: -1,
                createdAt: -1,
            });

        res.status(200).json(videos);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const getSubscribedVideos = async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        const videos = await Video.find({
            uploader: {
                $in: user.subscribedChannels,
            },
        })
        .populate("uploader", "name profilePicture")
        .sort({
            createdAt: -1,
        });

        res.status(200).json(videos);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const adminDeleteVideo = async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found",
            });
        }

        await video.deleteOne();

        res.json({
            message: "Video deleted successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};