import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { uploadImage, uploadVideo } from "../services/cloudinary";

function Upload() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const [videoFile, setVideoFile] = useState(null);
    const [thumbnailFile, setThumbnailFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!videoFile || !thumbnailFile) {
            alert("Please select both video and thumbnail.");
            return;
        }

        try {
            setLoading(true);

            const [videoUrl, thumbnailUrl] = await Promise.all([
                uploadVideo(videoFile),
                uploadImage(thumbnailFile),
            ]);

            const token = localStorage.getItem("token");

            await api.post(
                "/videos/upload",
                {
                    title,
                    description,
                    videoUrl,
                    thumbnailUrl,
                    category,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Video uploaded successfully!");

            navigate("/");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Upload Video</h2>

            <form onSubmit={handleUpload}>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <label>Select Video</label>

                <br />

                <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files[0])}
                />

                <br /><br />

                <label>Select Thumbnail</label>

                <br />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setThumbnailFile(e.target.files[0])}
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Uploading..." : "Upload"}
                </button>

            </form>
        </div>
    );
}

export default Upload;