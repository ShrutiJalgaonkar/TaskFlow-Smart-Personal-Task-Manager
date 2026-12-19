import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await API.post("/auth/register", {
                name,
                email,
                password
            });

            navigate("/login");

        } catch (error) {
            console.error("Register Error:", error);
        
            setMessage(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="card shadow p-4 auth-card">
                <h2 className="text-center text-success mb-4">Create Account</h2>

                {message && <div className="alert alert-danger">{message}</div>}

                <form onSubmit={handleRegister}>
                    <label>Full Name</label>
                    <input
                        className="form-control mb-3"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        className="form-control mb-3"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        className="form-control mb-3"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        minLength="6"
                        required
                    />

                    <button className="btn btn-success w-100">
                        Register
                    </button>
                </form>

                <p className="text-center mt-3">
                    Already registered? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;