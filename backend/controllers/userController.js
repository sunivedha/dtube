import User from "../models/users.js";
import Video from "../models/video.js";

export const getUserProfile = async (req, res) => {

    try {

        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const videos = await Video.find({
            uploader: req.params.id,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            user,
            videos,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};