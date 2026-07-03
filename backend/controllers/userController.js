import User from "../models/users.js";
import Video from "../models/video.js";

export const getMyProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found",
            });

        }

        const videos = await Video.find({
            uploader: req.user.id,
        }).sort({ createdAt: -1 });

        res.json({
            user,
            videos,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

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
export const subscribeUser = async (req, res) => {

    try {

        const channelId = req.params.id;
        const userId = req.user.id;

        if (channelId === userId) {
            return res.status(400).json({
                message: "You cannot subscribe to yourself"
            });
        }

        const user = await User.findById(userId);
        const channel = await User.findById(channelId);

        if (!channel) {
            return res.status(404).json({
                message: "Channel not found"
            });
        }

        if (user.subscribedChannels.includes(channelId)) {
            return res.status(400).json({
                message: "Already subscribed"
            });
        }

        user.subscribedChannels.push(channelId);
        channel.subscribers.push(userId);

        await user.save();
        await channel.save();

        res.json({
            message: "Subscribed successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const unsubscribeUser = async (req, res) => {

    try {

        const channelId = req.params.id;
        const userId = req.user.id;

        const user = await User.findById(userId);
        const channel = await User.findById(channelId);

        if (!channel) {
            return res.status(404).json({
                message: "Channel not found"
            });
        }

        user.subscribedChannels = user.subscribedChannels.filter(
            (id) => id.toString() !== channelId
        );

        channel.subscribers = channel.subscribers.filter(
            (id) => id.toString() !== userId
        );

        await user.save();
        await channel.save();

        res.json({
            message: "Unsubscribed successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
/*export const getMyProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found",
            });

        }

        const videos = await Video.find({
            uploader: req.user.id,
        }).sort({ createdAt: -1 });

        res.json({
            user,
            videos,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};*/

export const updateMyProfile = async (req, res) => {

    try {

        const { name, profilePicture } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found",
            });

        }

        if (name) {

            user.name = name;

        }

        if (profilePicture !== undefined) {

            user.profilePicture = profilePicture;

        }

        await user.save();

        res.json({
            message: "Profile updated successfully",
            user,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};