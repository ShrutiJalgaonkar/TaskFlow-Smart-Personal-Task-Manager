
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {
    const [summary, setSummary] = useState({
        total: 0,
        completed: 0,
        pending: 0,
        overdue: 0,
        upcoming: 0
    });

    const [user, setUser] = useState(null);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const fetchSummary = async () => {
        try {
            const response = await API.get("/tasks/summary");
            setSummary(response.data);
            setMessage("");
        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
                return;
            }

            setMessage(
                error.response?.data?.message ||
                "Unable to load dashboard"
            );
        }
    };

    useEffect(() => {
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }

        fetchSummary();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const cards = [
        { title: "Total Tasks", value: summary.total, color: "primary" },
        { title: "Completed", value: summary.completed, color: "success" },
        { title: "Pending", value: summary.pending, color: "warning" },
        { title: "Overdue", value: summary.overdue, color: "danger" },
        { title: "Upcoming", value: summary.upcoming, color: "info" }
    ];

    return (
        <div className="container py-4">

            <nav className="navbar navbar-expand-lg bg-white shadow rounded p-3 mb-4">
                <h3 className="text-primary mb-0">TaskFlow</h3>

                <div className="ms-auto d-flex gap-2 flex-wrap">
                    <Link to="/tasks" className="btn btn-primary">
                        My Tasks
                    </Link>

                    <Link to="/profile" className="btn btn-outline-primary">
                        Profile
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="btn btn-danger"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <h2>Welcome, {user?.name || "User"}!</h2>

            <p className="text-muted">
                Here is your productivity overview.
            </p>

            {message && (
                <div className="alert alert-warning">
                    {message}
                </div>
            )}

            <div className="row mt-4">

                {cards.map(card => (
                    <div
                        className="col-md-4 col-lg-3 mb-3"
                        key={card.title}
                    >
                        <div className="card shadow-sm p-4 text-center">
                            <h5>{card.title}</h5>

                            <h2 className={`text-${card.color}`}>
                                {card.value}
                            </h2>
                        </div>
                    </div>
                ))}

            </div>

            <button
                className="btn btn-success mt-3"
                onClick={() => navigate("/tasks")}
            >
                + Add New Task
            </button>

        </div>
    );
}

export default Dashboard;
