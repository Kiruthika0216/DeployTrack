import { useEffect, useState } from "react";
import {
  Plus,
  Rocket,
  CalendarDays,
  Search,
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  Layers,
} from "lucide-react";

import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";


function Deployments() {
  const navigate = useNavigate();

  const [deployments, setDeployments] = useState([]);
  const [projects, setProjects] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [environmentFilter, setEnvironmentFilter] = useState("All");

  const [formData, setFormData] = useState({
    project: "",
    environment: "Development",
    version: "",
    logs: "",
  });

  // Fetch deployments and projects
  const fetchData = async () => {
    try {
      setError("");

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

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create deployment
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

  // Deployment statistics
  const successfulCount = deployments.filter(
    (d) => d.status === "Successful"
  ).length;

  const failedCount = deployments.filter(
    (d) => d.status === "Failed"
  ).length;

  const runningCount = deployments.filter(
    (d) => d.status === "Running"
  ).length;

  const pendingCount = deployments.filter(
    (d) => d.status === "Pending"
  ).length;

  // Search and filter deployments
  const filteredDeployments = deployments.filter((deployment) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      deployment.project?.name?.toLowerCase().includes(search) ||
      deployment.version?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || deployment.status === statusFilter;

    const matchesEnvironment =
      environmentFilter === "All" ||
      deployment.environment === environmentFilter;

    return matchesSearch && matchesStatus && matchesEnvironment;
  });

  return (
    <div className="app-layout">
  <Sidebar />

  <main className="main-content">
    <div className="deployments-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Deployment Management</h1>
          <p>Manage, track and monitor your project deployments.</p>
        </div>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          {showForm ? "Close Form" : "New Deployment"}
        </button>
      </div>

      {/* Messages */}
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {/* Deployment Summary Cards */}
      {!loading && (
        <div className="deployment-stats-grid">

          <div className="deployment-stat-card">
            <div className="deployment-stat-icon">
              <Layers size={22} />
            </div>
            <p>Total Deployments</p>
            <h2>{deployments.length}</h2>
          </div>

          <div className="deployment-stat-card">
            <div className="deployment-stat-icon successful-icon">
              <CheckCircle size={22} />
            </div>
            <p>Successful</p>
            <h2>{successfulCount}</h2>
          </div>

          <div className="deployment-stat-card">
            <div className="deployment-stat-icon failed-icon">
              <XCircle size={22} />
            </div>
            <p>Failed</p>
            <h2>{failedCount}</h2>
          </div>

          <div className="deployment-stat-card">
            <div className="deployment-stat-icon running-icon">
              <Activity size={22} />
            </div>
            <p>Running</p>
            <h2>{runningCount}</h2>
          </div>

          <div className="deployment-stat-card">
            <div className="deployment-stat-icon pending-icon">
              <Clock size={22} />
            </div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>

        </div>
      )}

      {/* Create Deployment Form */}
      {showForm && (
        <form className="project-form" onSubmit={handleSubmit}>
          <h2>Create New Deployment</h2>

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
            rows="4"
          />

          <button type="submit">
            <Rocket size={17} />
            Create Deployment
          </button>
        </form>
      )}

      {/* Search and Filters */}
      <div className="deployment-toolbar">

        <div className="deployment-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by project or version..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Successful">Successful</option>
          <option value="Failed">Failed</option>
          <option value="Running">Running</option>
          <option value="Pending">Pending</option>
        </select>

        <select
          value={environmentFilter}
          onChange={(e) => setEnvironmentFilter(e.target.value)}
        >
          <option value="All">All Environments</option>
          <option value="Development">Development</option>
          <option value="Testing">Testing</option>
          <option value="Production">Production</option>
        </select>

      </div>

      {/* Deployment List */}
      <div className="deployment-list-header">
        <h2>All Deployments</h2>

        <span>
          {filteredDeployments.length} deployment(s)
        </span>
      </div>

      {loading ? (
        <div className="empty-projects">
          <Rocket size={40} />
          <h3>Loading deployments...</h3>
        </div>
      ) : filteredDeployments.length === 0 ? (
        <div className="empty-projects">
          <Rocket size={45} />

          <h3>
            {deployments.length === 0
              ? "No deployments found"
              : "No matching deployments"}
          </h3>

          <p>
            {deployments.length === 0
              ? "Create your first deployment to get started."
              : "Try changing your search or filter settings."}
          </p>
        </div>
      ) : (
        <div className="projects-grid">

          {filteredDeployments.map((deployment) => (

            <div
              className="project-card deployment-card"
              key={deployment._id}
              onClick={() =>
                navigate(`/deployments/${deployment._id}`)
              }
              style={{ cursor: "pointer" }}
            >

              <div className="project-icon">
                <Rocket size={25} />
              </div>

              <div className="deployment-card-heading">
                <h3>
                  {deployment.project?.name || "Project"}
                </h3>

                <span
                  className={`project-status ${deployment.status
                    ?.toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {deployment.status}
                </span>
              </div>

              <div className="deployment-info">

                <p>
                  <Layers size={15} />
                  Environment:
                  <strong>{deployment.environment}</strong>
                </p>

                <p>
                  <Rocket size={15} />
                  Version:
                  <strong>{deployment.version}</strong>
                </p>

                <p>
                  <CalendarDays size={15} />
                  Created:
                  <strong>
                    {new Date(
                      deployment.createdAt
                    ).toLocaleDateString()}
                  </strong>
                </p>

              </div>

              {deployment.logs && (
                <div className="deployment-logs">
                  <p>{deployment.logs}</p>
                </div>
              )}

              <div className="deployment-card-footer">
                <span>View Deployment Details</span>
                <span>→</span>
              </div>

            </div>

          ))}

        </div>
      )}

        </div>
  </main>
</div>
  );
}

export default Deployments;