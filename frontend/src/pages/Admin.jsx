import { useEffect, useState } from "react";
import api from "../services/api";
import "./Admin.css";


function Admin() {

    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [videos, setVideos] = useState([]);
    const [comments, setComments] = useState([]);
    const [activeTab, setActiveTab] = useState("dashboard");

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchData();
    }, []);

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const fetchData = async () => {

        try {

            const [
                statsRes,
                usersRes,
                videosRes,
                commentsRes,
            ] = await Promise.all([
                api.get("/admin/dashboard", config),
                api.get("/admin/users", config),
                api.get("/admin/videos", config),
                api.get("/admin/comments", config),
            ]);

            setStats(statsRes.data);
            setUsers(usersRes.data);
            setVideos(videosRes.data);
            setComments(commentsRes.data);

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Access denied");

        }

    };

    const deleteUser = async (id) => {

        if (!window.confirm("Delete this user?")) return;

        try {

            await api.delete(`/admin/users/${id}`, config);

            fetchData();

        } catch (error) {

            alert(error.response?.data?.message || "Delete failed");

        }

    };

    const deleteVideo = async (id) => {

        if (!window.confirm("Delete this video?")) return;

        try {

            await api.delete(`/videos/admin/${id}`, config);

            fetchData();

        } catch (error) {

            alert(error.response?.data?.message || "Delete failed");

        }

    };

    const deleteComment = async (id) => {

        if (!window.confirm("Delete this comment?")) return;

        try {

            await api.delete(`/admin/comments/${id}`, config);

            fetchData();

        } catch (error) {

            alert(error.response?.data?.message || "Delete failed");

        }

    };

    if (!stats) {

        return <h2 style={{ padding: "30px" }}>Loading...</h2>;

    }

    return (

        <div className="admin-container">

            <div className="sidebar">

                <h2>DTube Admin</h2>
<p
    onClick={() => setActiveTab("dashboard")}
    style={{
        cursor: "pointer",
        fontWeight: activeTab === "dashboard" ? "bold" : "normal",
        color: activeTab === "dashboard" ? "#FFD700" : "white",
    }}
>
    📊 Dashboard
</p>

<p
    onClick={() => setActiveTab("users")}
    style={{
        cursor: "pointer",
        fontWeight: activeTab === "users" ? "bold" : "normal",
        color: activeTab === "users" ? "#FFD700" : "white",
    }}
>
    👥 Users
</p>

<p
    onClick={() => setActiveTab("videos")}
    style={{
        cursor: "pointer",
        fontWeight: activeTab === "videos" ? "bold" : "normal",
        color: activeTab === "videos" ? "#FFD700" : "white",
    }}
>
    🎥 Videos
</p>

<p
    onClick={() => setActiveTab("comments")}
    style={{
        cursor: "pointer",
        fontWeight: activeTab === "comments" ? "bold" : "normal",
        color: activeTab === "comments" ? "#FFD700" : "white",
    }}
>
    💬 Comments
</p>

            </div>

            <div className="main">

                <h1>Admin Dashboard</h1>

                {activeTab === "dashboard" && (

<div className="cards">

    <div className="card">
        <h3>👥 Users</h3>
        <h1>{stats.totalUsers}</h1>
    </div>

    <div className="card">
        <h3>🎥 Videos</h3>
        <h1>{stats.totalVideos}</h1>
    </div>

    <div className="card">
        <h3>💬 Comments</h3>
        <h1>{stats.totalComments}</h1>
    </div>

    <div className="card">
        <h3>👁 Views</h3>
        <h1>{stats.totalViews}</h1>
    </div>

</div>

)}

               {activeTab === "users" && (

<div className="section">

                    <h2>Users</h2>

                    <table>

                        <thead>

                            <tr>

                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Verified</th>
                                <th>Delete</th>

                            </tr>

                        </thead>

                        <tbody>

                            {users.map((user) => (

                                <tr key={user._id}>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>{user.role}</td>

                                    <td>{user.isVerified ? "✅" : "❌"}</td>

                                    <td>

                                        <button
                                            onClick={() => deleteUser(user._id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

</div>

)}

                {activeTab === "videos" && (

<div className="section">

                    <h2>Videos</h2>

                    <table>

                        <thead>

                            <tr>

                                <th>Thumbnail</th>
                                <th>Title</th>
                                <th>Uploader</th>
                                <th>Views</th>
                                <th>Delete</th>

                            </tr>

                        </thead>

                        <tbody>

                            {videos.map((video) => (

                                <tr key={video._id}>

                                    <td>

                                        <img
                                            src={video.thumbnailUrl}
                                            alt={video.title}
                                            width="120"
                                        />

                                    </td>

                                    <td>{video.title}</td>

                                    <td>{video.uploader?.name || "Deleted User"}</td>

                                    <td>{video.views}</td>

                                    <td>

                                        <button
                                            onClick={() => deleteVideo(video._id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

</div>

)}
                {activeTab === "comments" && (

<div className="section">

                    <h2>Comments</h2>

                    <table>

                        <thead>

                            <tr>

                                <th>User</th>
                                <th>Comment</th>
                                <th>Video</th>
                                <th>Delete</th>

                            </tr>

                        </thead>

                        <tbody>

                            {comments.map((comment) => (

                                <tr key={comment._id}>

                                    <td>{comment.user?.name || "Deleted User"}</td>

                                    <td>{comment.text}</td>

                                    <td>{comment.video?.title || "Deleted Video"}</td>

                                    <td>

                                        <button
                                            onClick={() => deleteComment(comment._id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

</div>

)}

            </div>

        </div>

    );

}

export default Admin;