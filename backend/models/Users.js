import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    name:{
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique:true,
    },

    password: {
        type:String,
        required: true,
    },

    profilePicture:{
        type: String,
        default:"",
    },

    subscribers: [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        },
    ],

    subscribedChannels: [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        },
    ],

    role:{
        type: String,
        enum: ["user","admin"],
        default:"user",
    },
},
{
    timestamps: true,
}
);

const User = mongoose.model("User",userSchema);

export default User;