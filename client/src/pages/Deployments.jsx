import { useEffect, useState } from "react";
import { Plus, Rocket, CalendarDays } from "lucide-react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Deployments() {
  const navigate = useNavigate();
  const [deployments, setDeployments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    project: "",
    environment: "Development",
    version: "",
    logs: "",
  });

  const fetchData = async () => {
    try {
      const [deploymentResponse, projectResponse] = await Promise.all([
        API.get("/deployments"),
        API.get("/projects"),
      ]);

      setDeployments(deploymentResponse.data);
      setProjects(projectResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load deployment data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await API.post("/deployments", formData);

      setSuccess("Deployment created successfully!");

      setFormData({
        project: "",
        environment: "Development",
        version: "",
        logs: "",
      });

      setShowForm(false);
      setLoading(true);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create deployment."
      );
    }
  };

  return (
    <div className="deployments-page">
      <div className="page-header">
        <div>
          <h1>Deployments</h1>
          <p>Manage and monitor your project deployments.</p>
        </div>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          {showForm ? "Close Form" : "New Deployment"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {showForm && (
        <form className="project-form" onSubmit={handleSubmit}>
          <h2>Create Deployment</h2>

          <label>Select Project</label>
          <select
            name="project"
            value={formData.project}
            onChange={handleChange}
            required
          >
            <option value="">Choose a project</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>

          <label>Environment</label>
          <select
            name="environment"
            value={formData.environment}
            onChange={handleChange}
          >
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Production">Production</option>
          </select>

          <label>Version</label>
          <input
            type="text"
            name="version"
            placeholder="Example: v1.0.0"
            value={formData.version}
            onChange={handleChange}
            required
          />

          <label>Deployment Logs</label>
          <textarea
            name="logs"
            placeholder="Enter deployment details..."
            value={formData.logs}
            onChange={handleChange}
            rows="3"
          />

          <button type="submit">Create Deployment</button>
        </form>
      )}

      {loading ? (
        <p>Loading deployments...</p>
      ) : deployments.length === 0 ? (
        <div className="empty-projects">
          <Rocket size={45} />
          <h3>No deployments found</h3>
          <p>Create your first deployment to get started.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {deployments.map((deployment) => (
            <div
  className="project-card"
  key={deployment._id}
  onClick={() => navigate(`/deployments/${deployment._id}`)}
  style={{ cursor: "pointer" }}
>
              <div className="project-icon">
                <Rocket size={25} />
              </div>

              <h3>{deployment.project?.name || "Project"}</h3>

              <p>
                Environment: <strong>{deployment.environment}</strong>
              </p>

              <p>
                Version: <strong>{deployment.version}</strong>
              </p>

              <span
                className={`project-status ${deployment.status.toLowerCase()}`}
              >
                {deployment.status}
              </span>

              <p className="deployment-date">
                <CalendarDays size={15} />
                {new Date(deployment.createdAt).toLocaleDateString()}
              </p>

              {deployment.logs && <p>{deployment.logs}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Deployments;