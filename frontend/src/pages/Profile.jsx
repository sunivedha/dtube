import { useEffect, useState } from "react";
import api from "../services/api";
import VideoCard from "../components/VideoCard";
import "./Profile.css";

function Profile() {

    const [user, setUser] = useState(null);
    const [videos, setVideos] = useState([]);

    const [name, setName] = useState("");
    const [profilePicture, setProfilePicture] = useState("");

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const res = await api.get(
                "/users/profile/me",
                config
            );

            setUser(res.data.user);
            setVideos(res.data.videos);

            setName(res.data.user.name);
            setProfilePicture(
                res.data.user.profilePicture
            );

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to load profile"
            );

        }

    };

    const updateProfile = async () => {

        try {

            await api.put(
                "/users/profile/me",
                {
                    name,
                    profilePicture,
                },
                config
            );

            alert("Profile updated.");

            loadProfile();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Update failed"
            );

        }

    };

    if (!user) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="profile-page">

            <div className="profile-header">

                <img
                    src={
                        profilePicture ||
                        "https://via.placeholder.com/150"
                    }
                    alt="profile"
                />

                <div>

                    <h1>{user.name}</h1>

                    <p>{user.email}</p>

                    <p>
                        Joined:
                        {" "}
                        {new Date(
                            user.createdAt
                        ).toLocaleDateString()}
                    </p>

                    <p>
                        Subscribers:
                        {" "}
                        {user.subscribers.length}
                    </p>

                    <p>
                        Subscribed:
                        {" "}
                        {user.subscribedChannels.length}
                    </p>

                </div>

            </div>

            <div className="edit-box">

                <h2>Edit Profile</h2>

                <input
                    value={name}
                    onChange={(e)=>
                        setName(e.target.value)
                    }
                    placeholder="Name"
                />

                <input
                    value={profilePicture}
                    onChange={(e)=>
                        setProfilePicture(
                            e.target.value
                        )
                    }
                    placeholder="Profile Picture URL"
                />

                <button
                    onClick={updateProfile}
                >
                    Save Changes
                </button>

            </div>

            <h2>Your Videos</h2>

            <div className="video-grid">

                {videos.map((video)=>(
                    <VideoCard
                        key={video._id}
                        video={video}
                    />
                ))}

            </div>

        </div>

    );

}

export default Profile;