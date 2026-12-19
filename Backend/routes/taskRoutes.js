import express from "express";

import {
    createTask,
    getTasks,
    updateTask,
    toggleTask,
    deleteTask,
    getTaskSummary
} from "../controllers/taskController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createTask);
router.get("/", getTasks);

// DASHBOARD SUMMARY
router.get("/summary", getTaskSummary);

router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/toggle", toggleTask);

export default router;