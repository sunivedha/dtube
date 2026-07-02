import { useEffect, useState } from "react";
import api from "../services/api";
import VideoCard from "../components/VideoCard";

function Subscriptions() {

    const [videos, setVideos] = useState([]);

    useEffect(() => {

        fetchSubscribedVideos();

    }, []);

    const fetchSubscribedVideos = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                "/videos/subscriptions",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setVideos(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div style={{ padding: "20px" }}>

            <h2>Subscriptions</h2>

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

export default Subscriptions;