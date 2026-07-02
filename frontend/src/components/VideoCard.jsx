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
                    src="https://placehold.co/400x220"
                    alt="thumbnail"
                    width="300"
                />

                <h3>{video.title}</h3>

                <p>{video.uploader.name}</p>

                <p>{video.views} views</p>

            </div>

        </Link>

    );

}

export default VideoCard;