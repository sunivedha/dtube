import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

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

                alert("Account created successfully! Please verify your email before logging in.");

                navigate("/login");

        } catch (error) {

            alert(error.response?.data?.message || "Signup Failed");

        }

    };

    return (

        <div>

            <h2>Signup</h2>

            <form onSubmit={handleSignup}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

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
                    Signup
                </button>

            </form>

        </div>

    );

}

export default Signup;