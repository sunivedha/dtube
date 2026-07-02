import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const [search, setSearch] = useState("");

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

    };

    const handleSearch = () => {

        if (search.trim() === "") return;

        navigate(`/?search=${search}`);

    };

    return (

        <nav
            style={{
                display: "flex",
                gap: "20px",
                padding: "20px",
                background: "#222",
            }}
        >
            <input
            type="text"
            placeholder="Search videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
           />

        <button onClick={handleSearch}>
            Search
        </button>

            <Link to="/" style={{ color: "white" }}>
                Home
            </Link>
            <Link
    to="/subscriptions"
    style={{ color: "white" }}
>
    Subscriptions
</Link>

            {

                !token ? (

                    <>

                        <Link to="/login" style={{ color: "white" }}>
                            Login
                        </Link>

                        <Link to="/signup" style={{ color: "white" }}>
                            Signup
                        </Link>

                    </>

                ) : (

                    <>

                        <Link to="/upload" style={{ color: "white" }}>
                            Upload
                        </Link>

                        <button onClick={handleLogout}>
                            Logout
                        </button>

                    </>

                )

            }

        </nav>

    );

}

export default Navbar;