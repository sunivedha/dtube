import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Watch() {

    const { id } = useParams();

    const [video, setVideo] = useState(null);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

   useEffect(() => {

    fetchVideo();
    fetchComments();

}, []);

    const fetchVideo = async () => {

        try {

            const response = await api.get(`/videos/${id}`);

            setVideo(response.data);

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

    if (!video) {

        return <h2>Loading...</h2>;

    }

    return (

        <div>

            <img
                src="https://placehold.co/900x500"
                alt="video"
            />

            <h1>{video.title}</h1>

            <p>{video.description}</p>

            <h3>{video.uploader.name}</h3>

            <p>{video.views} views</p>
            <br />

                <button onClick={handleLike}>
                    👍 Like ({video.likes.length})
                </button>

                {" "}

                <button onClick={handleDislike}>
                    👎 Dislike ({video.dislikes.length})
                </button>
                <hr />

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
                 {

                    comments.map((item) => (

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

                    ))

                }

        </div>

    );

}

export default Watch;