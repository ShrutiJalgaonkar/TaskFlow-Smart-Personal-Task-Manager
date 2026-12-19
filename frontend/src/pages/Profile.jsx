import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Profile() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/auth/profile");

                setName(response.data.name);
                setEmail(response.data.email);

            } catch (error) {
                setMessage("Unable to load profile");
            }
        };

        fetchProfile();
    }, []);

    const updateProfile = async (e) => {
        e.preventDefault();

        try {
            const response = await API.put("/auth/profile", {
                name,
                email
            });

            const oldUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            localStorage.setItem(
                "user",
                JSON.stringify({ ...oldUser, ...response.data.user })
            );

            setMessage("Profile updated successfully!");

        } catch (error) {
            setMessage(error.response?.data?.message || "Update failed");
        }
    };

    const updatePassword = async (e) => {
        e.preventDefault();

        try {
            const response = await API.put("/auth/change-password", {
                currentPassword,
                newPassword
            });

            setMessage(response.data.message);
            setCurrentPassword("");
            setNewPassword("");

        } catch (error) {
            setMessage(error.response?.data?.message || "Password change failed");
        }
    };

    return (
        <div className="container py-4">
            <Link to="/dashboard" className="btn btn-outline-primary mb-4">
                Back to Dashboard
            </Link>

            <h2 className="text-primary mb-4">My Profile</h2>

            {message && <div className="alert alert-info">{message}</div>}

            <div className="card shadow p-4 mb-4">
                <h4>Update Profile</h4>

                <form onSubmit={updateProfile}>
                    <label>Name</label>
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

                    <button className="btn btn-primary">
                        Save Profile
                    </button>
                </form>
            </div>

            <div className="card shadow p-4">
                <h4>Change Password</h4>

                <form onSubmit={updatePassword}>
                    <label>Current Password</label>
                    <input
                        type="password"
                        className="form-control mb-3"
                        value={currentPassword}
                        onChange={e => setCurrentPassword(e.target.value)}
                        required
                    />

                    <label>New Password</label>
                    <input
                        type="password"
                        className="form-control mb-3"
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        minLength="6"
                        required
                    />

                    <button className="btn btn-success">
                        Change Password
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Profile;