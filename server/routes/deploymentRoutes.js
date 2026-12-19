const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createDeployment,
  getDeployments,
  updateDeploymentStatus,
} = require("../controllers/deploymentController");

// Create deployment
router.post("/", protect, createDeployment);

// Get all deployments
router.get("/", protect, getDeployments);

// Update deployment status
router.patch("/:id/status", protect, updateDeploymentStatus);

module.exports = router;