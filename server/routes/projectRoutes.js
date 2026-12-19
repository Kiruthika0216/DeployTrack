const express = require("express");
const router = express.Router();

const {
    createProject,
    getProjects
} = require("../controllers/projectController");

const protect = require("../middleware/authMiddleware");

// Create a project (login required)
router.post("/", protect, createProject);

// Get all projects belonging to logged-in user
router.get("/", protect, getProjects);

module.exports = router;