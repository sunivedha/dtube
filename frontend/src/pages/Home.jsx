import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import VideoCard from "../components/VideoCard";

function Home() {
    const [videos, setVideos] = useState([]);
    const location = useLocation();

    useEffect(() => {
        fetchVideos();
    }, [location.search]);

    const fetchVideos = async () => {
        try {
            const params = new URLSearchParams(location.search);
            const query = params.get("search");

            const response = query
                ? await api.get(`/videos/search?q=${query}`)
                : await api.get("/videos");

            setVideos(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>All Videos</h2>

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

export default Home;