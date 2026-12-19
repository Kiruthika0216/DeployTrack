const express = require("express");
const router = express.Router();

const {
    createIncident,
    getIncidents,
    updateIncidentStatus
} = require("../controllers/incidentController");

const protect = require("../middleware/authMiddleware");

// Report a new incident
router.post("/", protect, createIncident);

// Get all incidents
router.get("/", protect, getIncidents);

// Update incident status
router.patch("/:id/status", protect, updateIncidentStatus);

module.exports = router;