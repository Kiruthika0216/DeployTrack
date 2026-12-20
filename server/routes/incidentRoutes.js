const express = require("express");
const router = express.Router();

const {
    createIncident,
    getIncidents,
    updateIncidentStatus,
    updateIncidentDescription
} = require("../controllers/incidentController");
const protect = require("../middleware/authMiddleware");

// Report a new incident
router.post("/", protect, createIncident);

// Get all incidents
router.get("/", protect, getIncidents);

// Update incident status
router.patch("/:id/status", protect, updateIncidentStatus);
// Update incident description
router.patch("/:id/description", protect, updateIncidentDescription);
// UPDATE INCIDENT DESCRIPTION
exports.updateIncidentDescription = async (req, res) => {
    try {
        const { description } = req.body;

        if (!description || !description.trim()) {
            return res.status(400).json({
                message: "Incident description is required"
            });
        }

        const incident = await Incident.findOneAndUpdate(
            {
                _id: req.params.id,
                reportedBy: req.user.id
            },
            {
                description: description.trim()
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!incident) {
            return res.status(404).json({
                message: "Incident not found"
            });
        }

        res.status(200).json({
            message: "Incident description updated successfully",
            incident
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = router;