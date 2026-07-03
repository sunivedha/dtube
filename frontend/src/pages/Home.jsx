import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import VideoCard from "../components/VideoCard";
import "./Home.css";

function Home() {

    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    const location = useLocation();

    useEffect(() => {

        fetchVideos();

    }, [location.search]);

    const fetchVideos = async () => {

        try {

            setLoading(true);

            const params = new URLSearchParams(location.search);

            const query = params.get("search");

            const response = query
                ? await api.get(`/videos/search?q=${query}`)
                : await api.get("/videos");

            setVideos(response.data);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    if(loading){

        return(

            <div className="loading">

                <h2>Loading videos...</h2>

            </div>

        );

    }

    return(

        <div className="home-container">

            <div className="home-header">

                <h2>

                    {location.search
                        ? "Search Results"
                        : "Latest Videos"}

                </h2>

            </div>

            {

                videos.length===0 ?

                (

                    <div className="empty-state">

                        <h2>No videos found</h2>

                        <p>
                            Try searching for something else.
                        </p>

                    </div>

                )

                :

                (

                    <div className="video-grid">

                        {

                            videos.map(video=>(

                                <VideoCard
                                    key={video._id}
                                    video={video}
                                />

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}

export default Home;