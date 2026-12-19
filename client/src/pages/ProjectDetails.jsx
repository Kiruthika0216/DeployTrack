import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  FolderKanban,
  ExternalLink,
  CalendarDays,
} from "lucide-react";
import API from "../services/api";

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [deployments, setDeployments] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const [projectResponse, deploymentResponse, incidentResponse] =
          await Promise.all([
            API.get("/projects"),
            API.get("/deployments"),
            API.get("/incidents"),
          ]);

        // Find the selected project
        const selectedProject = projectResponse.data.find(
          (item) => item._id === id
        );

        if (!selectedProject) {
          setError("Project not found.");
          return;
        }

        setProject(selectedProject);

        // Get deployments belonging to this project
        const projectDeployments = deploymentResponse.data.filter(
          (item) => (item.project?._id || item.project) === id
        );

        setDeployments(projectDeployments);

        // Get incidents belonging to this project
        const projectIncidents = incidentResponse.data.filter(
          (item) => (item.project?._id || item.project) === id
        );

        setIncidents(projectIncidents);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load project details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) {
    return <p>Loading project details...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!project) {
    return null;
  }

  return (
    <div className="project-details-page">

      {/* Back Button */}
      <button
        className="back-button"
        onClick={() => navigate("/projects")}
      >
        <ArrowLeft size={18} />
        Back to Projects
      </button>

      {/* Project Overview */}
      <div className="details-banner">
        <div className="details-icon">
          <FolderKanban size={45} />
        </div>

        <div>
          <span className="details-label">PROJECT OVERVIEW</span>
          <h1>{project.name}</h1>
          <p>
            {project.description || "No description provided."}
          </p>
        </div>
      </div>

      {/* Project Information */}
      <div className="details-grid">

        <div className="detail-card">
          <h3>Project Status</h3>

          <span
            className={`project-status ${project.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {project.status}
          </span>
        </div>

        <div className="detail-card">
          <h3>Created On</h3>

          <p>
            <CalendarDays size={16} />
            {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="detail-card">
          <h3>Repository</h3>

          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} />
              Open Repository
            </a>
          ) : (
            <p>No repository added.</p>
          )}
        </div>

      </div>

      {/* Deployment and Incident Information */}
      <div className="project-activity-grid">

        {/* Deployment History */}
        <section className="activity-card">
          <h2>Deployment History</h2>

          {deployments.length === 0 ? (
            <p>No deployments yet.</p>
          ) : (
            deployments.map((deployment) => (
              <div
                className="activity-item"
                key={deployment._id}
              >
                <h3>{deployment.environment}</h3>

                <p>Version: {deployment.version}</p>

                <p>Status: {deployment.status}</p>

                <small>
                  {new Date(
                    deployment.createdAt
                  ).toLocaleDateString()}
                </small>
              </div>
            ))
          )}
        </section>

        {/* Incident Tracking */}
        <section className="activity-card">
          <h2>Incident Tracking</h2>

          {incidents.length === 0 ? (
            <p>No incidents reported.</p>
          ) : (
            incidents.map((incident) => (
              <div
                className="activity-item"
                key={incident._id}
              >
                <h3>{incident.title}</h3>

                <p>{incident.description}</p>

                <p>Severity: {incident.severity}</p>

                <p>Status: {incident.status}</p>
              </div>
            ))
          )}
        </section>

      </div>

    </div>
  );
}

export default ProjectDetails;