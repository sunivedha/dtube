import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
{
    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        default: "",
    },

    videoUrl: {
        type: String,
        required: true,
    },

    thumbnailUrl: {
        type: String,
        default: "",
    },

    uploader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    views: {
        type: Number,
        default: 0,
    },

    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],

    dislikes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],

    category: {
        type: String,
        default: "General",
    },
},
{
    timestamps: true,
}
);

const Video = mongoose.model("Video", videoSchema);

export default Video;