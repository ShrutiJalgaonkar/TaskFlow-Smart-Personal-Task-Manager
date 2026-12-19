import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState("");

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [dueDate, setDueDate] = useState("");

    const [search, setSearch] = useState("");
    const [filterPriority, setFilterPriority] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    const [editingId, setEditingId] = useState(null);

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks", {
                params: {
                    search,
                    priority: filterPriority,
                    status: filterStatus
                }
            });

            setTasks(response.data);
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to load tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [search, filterPriority, filterStatus]);

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setPriority("Medium");
        setDueDate("");
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const taskData = {
                title,
                description,
                priority,
                dueDate
            };

            if (editingId) {
                await API.put(`/tasks/${editingId}`, taskData);
                setMessage("Task updated successfully!");
            } else {
                await API.post("/tasks", taskData);
                setMessage("Task added successfully!");
            }

            resetForm();
            fetchTasks();

        } catch (error) {
            setMessage(error.response?.data?.message || "Operation failed");
        }
    };

    const handleEdit = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setPriority(task.priority);

        const date = new Date(task.dueDate);
        const localDate = new Date(
            date.getTime() - date.getTimezoneOffset() * 60000
        ).toISOString().slice(0, 16);

        setDueDate(localDate);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleToggle = async (id) => {
        try {
            await API.patch(`/tasks/${id}/toggle`);
            fetchTasks();
        } catch (error) {
            setMessage("Unable to update task");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await API.delete(`/tasks/${id}`);
            setMessage("Task deleted successfully!");
            fetchTasks();
        } catch (error) {
            setMessage("Unable to delete task");
        }
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
                <h2 className="text-primary">My Tasks</h2>
                <Link to="/dashboard" className="btn btn-outline-primary">
                    Back to Dashboard
                </Link>
            </div>

            {message && (
                <div className="alert alert-info">{message}</div>
            )}

            <div className="card shadow p-4 mb-4">
                <h4>{editingId ? "Edit Task" : "Add New Task"}</h4>

                <form onSubmit={handleSubmit}>
                    <label>Task Title</label>
                    <input
                        className="form-control mb-3"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        className="form-control mb-3"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                    />

                    <label>Priority</label>
                    <select
                        className="form-select mb-3"
                        value={priority}
                        onChange={e => setPriority(e.target.value)}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <label>Due Date & Time</label>
                    <input
                        type="datetime-local"
                        className="form-control mb-3"
                        value={dueDate}
                        onChange={e => setDueDate(e.target.value)}
                        required
                    />

                    <button className="btn btn-primary me-2">
                        {editingId ? "Update Task" : "Add Task"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    )}
                </form>
            </div>

            <div className="card shadow-sm p-3 mb-4">
                <h5>Search and Filter</h5>

                <div className="row">
                    <div className="col-md-4 mb-2">
                        <input
                            className="form-control"
                            placeholder="Search task title..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4 mb-2">
                        <select
                            className="form-select"
                            value={filterPriority}
                            onChange={e => setFilterPriority(e.target.value)}
                        >
                            <option value="">All Priorities</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div className="col-md-4 mb-2">
                        <select
                            className="form-select"
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>
            </div>

            <h4 className="mb-3">Tasks ({tasks.length})</h4>

            {tasks.length === 0 ? (
                <p>No tasks available.</p>
            ) : (
                tasks.map(task => (
                    <div className="card shadow-sm p-3 mb-3" key={task._id}>
                        <div className="d-flex justify-content-between flex-wrap gap-3">
                            <div>
                                <h5>{task.title}</h5>
                                <p>{task.description}</p>
                                <p>Priority: <strong>{task.priority}</strong></p>
                                <p>
                                    Due: {new Date(task.dueDate).toLocaleString()}
                                </p>

                                <span className={
                                    task.completed
                                        ? "badge bg-success"
                                        : "badge bg-warning text-dark"
                                }>
                                    {task.completed ? "Completed" : "Pending"}
                                </span>
                            </div>

                            <div className="d-flex gap-2 align-items-start flex-wrap">
                                <button
                                    className="btn btn-success btn-sm"
                                    onClick={() => handleToggle(task._id)}
                                >
                                    {task.completed ? "Reopen" : "Complete"}
                                </button>

                                <button
                                    className="btn btn-warning btn-sm"
                                    onClick={() => handleEdit(task)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(task._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default Tasks;