const Deployment = require("../models/Deployment");
const Project = require("../models/Project");

// CREATE DEPLOYMENT
exports.createDeployment = async (req, res) => {
  try {
    const { project, environment, version, logs } = req.body;

    if (!project || !environment || !version) {
      return res.status(400).json({
        message: "Project, environment and version are required",
      });
    }

    const existingProject = await Project.findOne({
      _id: project,
      owner: req.user.id,
    });

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const deployment = await Deployment.create({
      project,
      environment,
      version,
      logs,
      deployedBy: req.user.id,
    });

    res.status(201).json({
      message: "Deployment created successfully",
      deployment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET DEPLOYMENTS
exports.getDeployments = async (req, res) => {
  try {
    const deployments = await Deployment.find({
      deployedBy: req.user.id,
    })
      .populate("project", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(deployments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE DEPLOYMENT STATUS
exports.updateDeploymentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Running",
      "Successful",
      "Failed",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid deployment status.",
      });
    }

    const deployment = await Deployment.findOneAndUpdate(
      {
        _id: req.params.id,
        deployedBy: req.user.id,
      },
      { status },
      { new: true, runValidators: true }
    );

    if (!deployment) {
      return res.status(404).json({
        message: "Deployment not found.",
      });
    }

    res.status(200).json({
      message: "Deployment status updated successfully!",
      deployment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// UPDATE DEPLOYMENT LOGS
exports.updateDeploymentLogs = async (req, res) => {
  try {
    const { logs } = req.body;

    if (typeof logs !== "string") {
      return res.status(400).json({
        message: "Deployment logs must be text.",
      });
    }

    const deployment = await Deployment.findOneAndUpdate(
      {
        _id: req.params.id,
        deployedBy: req.user.id,
      },
      { logs },
      { new: true, runValidators: true }
    );

    if (!deployment) {
      return res.status(404).json({
        message: "Deployment not found.",
      });
    }

    res.status(200).json({
      message: "Deployment logs updated successfully!",
      deployment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};