import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import "./Watch.css";

function Watch() {
    const { id } = useParams();

    const [video, setVideo] = useState(null);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [isSubscribed, setIsSubscribed] = useState(false);

    useEffect(() => {
        fetchVideo();
        fetchComments();
    }, []);

    const fetchVideo = async () => {
        try {
            const response = await api.get(`/videos/${id}`);

            setVideo(response.data);

            const token = localStorage.getItem("token");

            if (token) {
                const payload = JSON.parse(atob(token.split(".")[1]));
                const currentUserId = payload.id;

                setIsSubscribed(
                    response.data.uploader.subscribers?.includes(currentUserId)
                );
            }
        } catch (error) {
            console.log(error);
        }
    };

    const fetchComments = async () => {
        try {
            const response = await api.get(`/comments/${id}`);
            setComments(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleLike = async () => {
        try {
            const token = localStorage.getItem("token");

            await api.put(
                `/videos/${id}/like`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            fetchVideo();
        } catch (error) {
            console.log(error);
        }
    };

    const handleDislike = async () => {
        try {
            const token = localStorage.getItem("token");

            await api.put(
                `/videos/${id}/dislike`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            fetchVideo();
        } catch (error) {
            console.log(error);
        }
    };

    const handleComment = async () => {
        try {
            const token = localStorage.getItem("token");

            await api.post(
                `/comments/${id}`,
                {
                    text: comment,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setComment("");
            fetchComments();
        } catch (error) {
            console.log(error);
        }
    };

    const handleSubscribe = async () => {
        try {
            const token = localStorage.getItem("token");

            if (isSubscribed) {
                await api.put(
                    `/users/${video.uploader._id}/unsubscribe`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
            } else {
                await api.put(
                    `/users/${video.uploader._id}/subscribe`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
            }

            fetchVideo();
        } catch (error) {
            console.log(error);
        }
    };

    if (!video) {
        return <h2>Loading...</h2>;
    }

   return (
    <div className="watch-page">
            <video
    controls
    className="video-player"
>
    <source
        src={video.videoUrl}
        type="video/mp4"
    />

    Your browser does not support the video tag.
</video>

           <h1 className="video-title">
    {video.title}
</h1>

            <p>{video.description}</p>

           <div className="video-meta">

    <div className="channel-box">

        <div className="channel-avatar">

            {video.uploader.name.charAt(0).toUpperCase()}

        </div>

        <div>

            <Link
                to={`/channel/${video.uploader._id}`}
                style={{
                    textDecoration:"none"
                }}
            >

                <div className="channel-name">

                    {video.uploader?.name || "Unknown User"}

                </div>

            </Link>

            <div className="channel-subs">

                {video.uploader.subscribers?.length || 0} subscribers

            </div>

        </div>

    </div>

    <button
        className="subscribe-btn"
        onClick={handleSubscribe}
    >

        {isSubscribed
            ? "Subscribed"
            : "Subscribe"}

    </button>

</div>

           <p>
    {video.views} views •{" "}
    {new Date(video.createdAt).toLocaleDateString()}
</p>
<div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>

    <button onClick={handleLike}>
        Like ({video.likes.length})
    </button>

    <button onClick={handleDislike}>
        Dislike ({video.dislikes.length})
    </button>

</div>

            <h2>Comments</h2>

            <input
                type="text"
                placeholder="Write a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{
                    width: "300px",
                    padding: "10px",
                }}
            />

            {" "}

            <button onClick={handleComment}>
                Comment
            </button>

            <br />
            <br />

            {comments.map((item) => (
                <div
                    key={item._id}
                    style={{
                        borderBottom: "1px solid lightgray",
                        padding: "10px 0",
                    }}
                >
                    <strong>{item.user.name}</strong>

                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    );
}

export default Watch;