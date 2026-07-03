import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function ResetPassword() {

    const { token } = useParams();

    const navigate = useNavigate();

    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.put(
                `/auth/reset-password/${token}`,
                {
                    password,
                }
            );

            alert(response.data.message);

            navigate("/login");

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

                <h2>Reset Password</h2>

                <p
                    style={{
                        textAlign: "center",
                        color: "#666",
                        marginBottom: "25px",
                    }}
                >
                    Choose a new password for your account.
                </p>

                <form
                    className="auth-form"
                    onSubmit={handleSubmit}
                >

                    <input
                        type="password"
                        placeholder="New Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                    />

                    <button
                        type="submit"
                        className="auth-btn"
                    >
                        Reset Password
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

export default ResetPassword;