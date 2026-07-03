import { Link } from "react-router-dom";
import "./VideoCard.css";

function VideoCard({ video }) {

    return (

        <Link
            to={`/watch/${video._id}`}
            className="video-link"
        >

            <div className="video-card">

                <img
                    className="thumbnail"
                    src={video.thumbnailUrl}
                    alt={video.title}
                />

                <div className="video-info">

                    <h3 className="video-title">

                        {video.title}

                    </h3>

                    <div className="channel-name">

                        {video.uploader?.name || "Deleted User"}

                    </div>

                    <div className="video-stats">

                        {video.views} views

                    </div>

                </div>

            </div>

        </Link>

    );

}

export default VideoCard;