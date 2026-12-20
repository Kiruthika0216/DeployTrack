const Incident = require("../models/Incident");
const Project = require("../models/Project");

// CREATE INCIDENT
exports.createIncident = async (req, res) => {
    try {
        const { project, title, description, severity } = req.body;

        if (!project || !title || !description) {
            return res.status(400).json({
                message: "Project, title and description are required"
            });
        }

        // Check project ownership
        const existingProject = await Project.findOne({
            _id: project,
            owner: req.user.id
        });

        if (!existingProject) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const incident = await Incident.create({
            project,
            title,
            description,
            severity,
            reportedBy: req.user.id
        });

        res.status(201).json({
            message: "Incident reported successfully",
            incident
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL INCIDENTS
exports.getIncidents = async (req, res) => {
    try {
        const incidents = await Incident.find({
            reportedBy: req.user.id
        })
        .populate("project", "name")
        .sort({ createdAt: -1 });

        res.status(200).json(incidents);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE INCIDENT STATUS
exports.updateIncidentStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = ["Open", "In Progress", "Resolved"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid incident status"
            });
        }

        const incident = await Incident.findOneAndUpdate(
            {
                _id: req.params.id,
                reportedBy: req.user.id
            },
            { status },
            { new: true, runValidators: true }
        );

        if (!incident) {
            return res.status(404).json({
                message: "Incident not found"
            });
        }

        res.status(200).json({
            message: "Incident status updated successfully",
            incident
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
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