import { Link } from "react-router-dom";

function VideoCard({ video }) {

    return (

        <Link
            to={`/watch/${video._id}`}
            style={{
                textDecoration: "none",
                color: "black",
            }}
        >

            <div
                style={{
                    border: "1px solid lightgray",
                    padding: "15px",
                    marginBottom: "20px",
                    borderRadius: "10px",
                }}
            >

                <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    style={{
                        width: "300px",
                        height: "180px",
                        objectFit: "cover",
                    }}
                />

                <h3>{video.title}</h3>

                <p>{video.uploader.name}</p>

                <p>{video.views} views</p>

            </div>

        </Link>

    );

}

export default VideoCard;