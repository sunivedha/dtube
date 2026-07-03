import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            await api.post("/auth/signup", {
                name,
                email,
                password,
            });

            alert(
                "Account created successfully!\n\nPlease verify your email before logging in."
            );

            navigate("/login");

        }

        catch (error) {

            alert(
                error.response?.data?.message ||
                "Signup Failed"
            );

        }

    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <h2>Create Your Account</h2>

                <form
                    className="auth-form"
                    onSubmit={handleSignup}
                >

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        required
                        autoComplete="name"
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                    />

                    <button
                        type="submit"
                        className="auth-btn"
                    >
                        Create Account
                    </button>

                    <Link
                        className="auth-link"
                        to="/login"
                    >
                        Already have an account? Login
                    </Link>

                </form>

            </div>

        </div>

    );

}

export default Signup;