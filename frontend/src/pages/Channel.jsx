import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import VideoCard from "../components/VideoCard";
import "./Channel.css";

function Channel() {

    const { id } = useParams();

    const [user, setUser] = useState(null);
    const [videos, setVideos] = useState([]);

    useEffect(() => {

        fetchChannel();

    }, [id]);

    const fetchChannel = async () => {

    try {

        let response;

        if (id === "me") {

            const token = localStorage.getItem("token");

            response = await api.get(
                "/users/channel/me",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

        } else {

            response = await api.get(`/users/${id}`);

        }

        setUser(response.data.user);

        setVideos(response.data.videos);

    }

    catch (error) {

        console.log(error);

    }

};

    if (!user) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="channel-page">

            <div className="channel-header">

                <div className="channel-avatar">

                    {user.name.charAt(0).toUpperCase()}

                </div>

                <div className="channel-info">

                    <h1>{user.name}</h1>

                    <div className="channel-email">

                        {user.email}

                    </div>

                    <div className="channel-subs">

                        {user.subscribers.length} Subscribers

                    </div>

                </div>

            </div>

            <hr className="channel-divider"/>

            <h2 className="channel-title">

                Videos

            </h2>

            {

                videos.length===0 ?

                (

                    <div className="no-videos">

                        No videos uploaded yet.

                    </div>

                )

                :

                (

                    <div className="video-grid">

                        {

                            videos.map(video=>

                                <VideoCard

                                    key={video._id}

                                    video={video}

                                />

                            )

                        }

                    </div>

                )

            }

        </div>

    );

}

export default Channel;