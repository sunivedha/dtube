import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { uploadImage, uploadVideo } from "../services/cloudinary";
import "./Upload.css";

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

        }

        catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Upload failed");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="upload-page">

            <div className="upload-card">

                <h2>Upload New Video</h2>

                <form
                    className="upload-form"
                    onSubmit={handleUpload}
                >

                    <input
                        type="text"
                        placeholder="Video title"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Describe your video"
                        value={description}
                        onChange={(e)=>setDescription(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        value={category}
                        onChange={(e)=>setCategory(e.target.value)}
                    />

                    <div className="file-box">

                        <label>Video File</label>

                        <input
                            type="file"
                            accept="video/*"
                            onChange={(e)=>setVideoFile(e.target.files[0])}
                        />

                        {
                            videoFile &&
                            <div className="file-name">
                                {videoFile.name}
                            </div>
                        }

                    </div>

                    <div className="file-box">

                        <label>Thumbnail</label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e)=>setThumbnailFile(e.target.files[0])}
                        />

                        {
                            thumbnailFile &&
                            <>
                                <div className="file-name">
                                    {thumbnailFile.name}
                                </div>

                                <img
                                    src={URL.createObjectURL(thumbnailFile)}
                                    alt="preview"
                                    className="thumbnail-preview"
                                />
                            </>
                        }

                    </div>

                    <button
                        className="upload-btn-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {
                            loading
                            ? "Uploading..."
                            : "Upload Video"
                        }
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Upload;