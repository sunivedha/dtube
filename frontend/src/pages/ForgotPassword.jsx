import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function ForgotPassword() {

    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post(
                "/auth/forgot-password",
                {
                    email,
                }
            );

            alert(response.data.message);

            setEmail("");

        }

        catch (error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <h2>Forgot Password</h2>

                <p
                    style={{
                        textAlign: "center",
                        color: "#666",
                        marginBottom: "25px",
                    }}
                >
                    Enter your registered email address and we'll send you a password reset link.
                </p>

                <form
                    className="auth-form"
                    onSubmit={handleSubmit}
                >

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />

                    <button
                        type="submit"
                        className="auth-btn"
                    >
                        Send Reset Link
                    </button>

                    <Link
                        to="/login"
                        className="auth-link"
                    >
                        Back to Login
                    </Link>

                </form>

            </div>

        </div>

    );

}

export default ForgotPassword;