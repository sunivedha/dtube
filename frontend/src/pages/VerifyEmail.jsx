import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function VerifyEmail() {

    const { token } = useParams();

    const navigate = useNavigate();

    const [status, setStatus] = useState("Verifying your email...");

    useEffect(() => {

        verify();

    }, []);

    const verify = async () => {

        try {

            const response = await api.put(
                `/auth/verify-email/${token}`
            );

            setStatus(response.data.message);

            setTimeout(() => {

                navigate("/login");

            }, 2500);

        }

        catch (error) {

            setStatus(

                error.response?.data?.message ||

                "Verification failed."

            );

            setTimeout(() => {

                navigate("/login");

            }, 2500);

        }

    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <h2>Email Verification</h2>

                <p
                    style={{
                        textAlign: "center",
                        color: "#444",
                        fontSize: "16px",
                        lineHeight: "1.6",
                    }}
                >
                    {status}
                </p>

                <p
                    style={{
                        textAlign: "center",
                        marginTop: "20px",
                        color: "#888",
                    }}
                >
                    Redirecting to Login...
                </p>

            </div>

        </div>

    );

}

export default VerifyEmail;