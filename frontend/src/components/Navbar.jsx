import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import {
    FaSearch,
    FaUserCircle,
    FaUpload,
} from "react-icons/fa";

import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const [search, setSearch] = useState("");

    const [showMenu, setShowMenu] = useState(false);

    const menuRef = useRef(null);

    let userName = "Profile";
    let isAdmin = false;

    if (token) {

        try {

            const decoded = jwtDecode(token);

            userName = decoded.name;

            isAdmin = decoded.role === "admin";

        }

        catch (error) {

            console.log(error);

        }

    }

    useEffect(() => {

        function handleClickOutside(event) {

            if (
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ) {

                setShowMenu(false);

            }

        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

    };

    const handleSearch = () => {

        if (!search.trim()) return;

        navigate(`/?search=${search}`);

    };

    return (

        <nav className="navbar">

            <Link
                to="/"
                className="logo"
            >
                DTube
            </Link>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search videos..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    onKeyDown={(e) => {

                        if (e.key === "Enter") {

                            handleSearch();

                        }

                    }}
                />

                <button onClick={handleSearch}>

                    <FaSearch />

                </button>

            </div>

            <div className="nav-right">

                {!token ? (

                    <>

                        <Link
                            to="/login"
                            className="auth-link"
                        >
                            Login
                        </Link>

                        <Link
                            to="/signup"
                            className="auth-link"
                        >
                            Signup
                        </Link>

                    </>

                ) : (

                    <>

                        <Link
                            to="/upload"
                            className="upload-btn"
                        >

                            <FaUpload />

                            {" "}

                            Upload

                        </Link>

                        <div
                            className="profile"
                            ref={menuRef}
                        >

                            <button
                                className="profile-btn"
                                onClick={() =>
                                    setShowMenu(!showMenu)
                                }
                            >

                                <FaUserCircle />

                                {" "}

                                {userName}

                            </button>

                            {showMenu && (

                                <div className="dropdown">

                                    <Link
                                        to="/profile"
                                        onClick={() =>
                                            setShowMenu(false)
                                        }
                                    >
                                        My Profile
                                    </Link>

                                    <Link
                                        to="/channel/me"
                                        onClick={() =>
                                            setShowMenu(false)
                                        }
                                    >
                                        My Channel
                                    </Link>

                                    <Link
                                        to="/subscriptions"
                                        onClick={() =>
                                            setShowMenu(false)
                                        }
                                    >
                                        Subscriptions
                                    </Link>

                                    {isAdmin && (

                                        <Link
                                            to="/admin"
                                            className="admin-link"
                                            onClick={() =>
                                                setShowMenu(false)
                                            }
                                        >
                                            Admin Dashboard
                                        </Link>

                                    )}

                                    <button
                                        onClick={
                                            handleLogout
                                        }
                                    >
                                        Logout
                                    </button>

                                </div>

                            )}

                        </div>

                    </>

                )}

            </div>

        </nav>

    );

}

export default Navbar;