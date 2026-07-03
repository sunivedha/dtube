import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function VerifyEmail() {

    const { token } = useParams();

    const navigate = useNavigate();

    useEffect(() => {

        verify();

    }, []);

    const verify = async () => {

        try {

            const response = await api.put(
                `/auth/verify-email/${token}`
            );

            alert(response.data.message);

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Verification failed"
            );

            navigate("/login");

        }

    };

    return (

        <div>

            <h2>Verifying your email...</h2>

        </div>

    );

}

export default VerifyEmail;