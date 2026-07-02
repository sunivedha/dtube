import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import VideoCard from "../components/VideoCard";

function Channel() {

    const { id } = useParams();

    const [user, setUser] = useState(null);
    const [videos, setVideos] = useState([]);

    useEffect(() => {

        fetchChannel();

    }, [id]);

    const fetchChannel = async () => {

        try {

            const response = await api.get(`/users/${id}`);

            setUser(response.data.user);
            setVideos(response.data.videos);

        } catch (error) {

            console.log(error);

        }

    };

    if (!user) {

        return <h2>Loading...</h2>;

    }

    return (

        <div style={{ padding: "20px" }}>

            <h1>{user.name}</h1>

            <p>{user.email}</p>

            <p>
                Subscribers: {user.subscribers.length}
            </p>

            <hr />

            <h2>Videos</h2>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "20px",
                }}
            >

                {videos.map((video) => (

                    <VideoCard
                        key={video._id}
                        video={video}
                    />

                ))}

            </div>

        </div>

    );

}

export default Channel;