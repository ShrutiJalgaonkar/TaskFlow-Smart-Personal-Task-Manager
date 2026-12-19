import express from "express";

import {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    changePassword
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// GET USER PROFILE
router.get("/profile", protect, getProfile);

// UPDATE USER PROFILE
router.put("/profile", protect, updateProfile);

// CHANGE PASSWORD
router.put("/change-password", protect, changePassword);

export default router;