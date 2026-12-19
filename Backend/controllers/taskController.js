import Task from "../models/Task.js";

// ADD TASK
export const createTask = async(req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title || !dueDate) {
            return res.status(400).json({
                message: "Title and due date are required"
            });
        }

        const task = await Task.create({
            user: req.user._id,
            title,
            description,
            priority,
            dueDate
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL TASKS WITH SEARCH AND FILTER
export const getTasks = async(req, res) => {
    try {
        const { search, priority, status } = req.query;

        const filter = {
            user: req.user._id
        };

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        if (priority) {
            filter.priority = priority;
        }

        if (status === "completed") {
            filter.completed = true;
        } else if (status === "pending") {
            filter.completed = false;
        }

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE TASK
export const updateTask = async(req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const { title, description, priority, dueDate, completed } = req.body;

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (priority !== undefined) task.priority = priority;
        if (dueDate !== undefined) task.dueDate = dueDate;
        if (completed !== undefined) task.completed = completed;

        await task.save();

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE TASK
export const deleteTask = async(req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// COMPLETE / REOPEN TASK
export const toggleTask = async(req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.completed = !task.completed;
        await task.save();

        res.status(200).json({
            message: "Task status updated successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}; // DASHBOARD SUMMARY
export const getTaskSummary = async(req, res) => {
    try {
        const now = new Date();

        const tasks = await Task.find({
            user: req.user._id
        });

        const total = tasks.length;
        const completed = tasks.filter(task => task.completed).length;
        const pending = tasks.filter(task => !task.completed).length;

        const overdue = tasks.filter(task =>
            !task.completed && new Date(task.dueDate) < now
        ).length;

        const upcoming = tasks.filter(task =>
            !task.completed && new Date(task.dueDate) >= now
        ).length;

        res.status(200).json({
            total,
            completed,
            pending,
            overdue,
            upcoming
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};