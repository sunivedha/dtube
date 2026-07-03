import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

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

                localStorage.setItem("token", response.data.token);

                alert("Login Successful!");

                navigate("/");
        } catch (error) {

            alert(error.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div>

            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>
                <br /><br />

                <a href="/forgot-password">
                    Forgot Password?
                </a>       
                <br /><br />

<button
    onClick={async () => {

        const email = prompt("Enter your email");

        if (!email) return;

        try {

            const res = await api.post("/auth/resend-verification", {
                email,
            });

            alert(res.data.message);

        } catch (err) {

            alert(err.response?.data?.message || "Failed");

        }

    }}
>
    Resend Verification Email
</button>         

            </form>

        </div>

    );

}

export default Login;