const Project = require("../models/Project");

// CREATE PROJECT
exports.createProject = async (req, res) => {
    try {
        const { name, description, repositoryUrl, status } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Project name is required"
            });
        }

        const project = await Project.create({
    name,
    description,
    repositoryUrl,
    status: status || "Planning",
    owner: req.user.id
});

        res.status(201).json({
            message: "Project created successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL PROJECTS
exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            owner: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(projects);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};