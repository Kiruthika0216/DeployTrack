const mongoose = require("mongoose");

const deploymentSchema = new mongoose.Schema(
    {
        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true
        },

        environment: {
            type: String,
            enum: ["Development", "Testing", "Production"],
            required: true
        },

        version: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Pending", "Running", "Successful", "Failed"],
            default: "Pending"
        },

        logs: {
            type: String,
            default: ""
        },

        deployedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Deployment", deploymentSchema);