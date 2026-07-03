import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            alert("Login Successful!");

            navigate("/");

        }

        catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    const resendVerification = async () => {

        const email = prompt(
            "Enter your registered email"
        );

        if (!email) return;

        try {

            const res = await api.post(
                "/auth/resend-verification",
                {
                    email,
                }
            );

            alert(res.data.message);

        }

        catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed"
            );

        }

    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <h2>Welcome Back</h2>

                <form
                    className="auth-form"
                    onSubmit={handleLogin}
                >

                    <input
                        type="email"
                        placeholder="Email"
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
                        autoComplete="current-password"
                    />

                    <button
                        className="auth-btn"
                        type="submit"
                    >
                        Login
                    </button>

                    <Link
                        className="auth-link"
                        to="/forgot-password"
                    >
                        Forgot Password?
                    </Link>

                    <button
                        type="button"
                        className="secondary-btn"
                        onClick={resendVerification}
                    >
                        Resend Verification Email
                    </button>

                    <Link
                        className="auth-link"
                        to="/signup"
                    >
                        Don't have an account? Sign Up
                    </Link>

                </form>

            </div>

        </div>

    );

}

export default Login;