import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FolderKanban,
  Plus,
  Search,
  ExternalLink,
  CalendarDays,
  Code2,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Projects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    repositoryUrl: "",
    status: "Planning",
  });

  const fetchProjects = async () => {
    try {
      const response = await API.get("/projects");
      setProjects(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load projects."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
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
      await API.post("/projects", formData);

      setSuccess("Project created successfully!");

      setFormData({
        name: "",
        description: "",
        repositoryUrl: "",
        status: "Planning",
      });

      setShowForm(false);
      setLoading(true);
      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create project."
      );
    }
  };

  const totalProjects = projects.length;

  const planningCount = projects.filter(
    (project) => project.status === "Planning"
  ).length;

  const progressCount = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedCount = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const failedCount = projects.filter(
    (project) => project.status === "Failed"
  ).length;

  const filteredProjects = projects.filter((project) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (project.name || "").toLowerCase().includes(searchText) ||
      (project.description || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All Statuses" ||
      project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app-layout">
  <Sidebar />
  <main className="main-content">
    <div className="page-container">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Project Management</h1>
          <p>
            Organize, track and manage all your software projects.
          </p>
        </div>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "New Project"}
        </button>
      </div>

      {/* Notifications */}
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {/* Project Summary Cards */}
      <div className="project-stats-grid">

        <div className="project-stat-card">
          <div className="project-stat-icon total-project-icon">
            <FolderKanban size={22} />
          </div>
          <p>Total Projects</p>
          <h2>{totalProjects}</h2>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon planning-project-icon">
            <Clock size={22} />
          </div>
          <p>Planning</p>
          <h2>{planningCount}</h2>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon progress-project-icon">
            <Code2 size={22} />
          </div>
          <p>In Progress</p>
          <h2>{progressCount}</h2>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon completed-project-icon">
            <CheckCircle2 size={22} />
          </div>
          <p>Completed</p>
          <h2>{completedCount}</h2>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon failed-project-icon">
            <AlertCircle size={22} />
          </div>
          <p>Failed</p>
          <h2>{failedCount}</h2>
        </div>

      </div>

      {/* Create Project Form */}
      {showForm && (
        <form className="project-form" onSubmit={handleSubmit}>

          <h2>Create New Project</h2>

          <label>Project Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter project name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your project"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />

          <label>Repository URL</label>
          <input
            type="url"
            name="repositoryUrl"
            placeholder="https://github.com/username/project"
            value={formData.repositoryUrl}
            onChange={handleChange}
          />

          <label>Project Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Failed">Failed</option>
          </select>

          <button type="submit" className="primary-button">
            Create Project
          </button>

        </form>
      )}

      {/* Search and Filter */}
      <div className="project-toolbar">

        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by project name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="project-status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All Statuses">All Statuses</option>
          <option value="Planning">Planning</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Failed">Failed</option>
        </select>

      </div>

      {/* Project List */}
      <section className="project-list-section">

        <div className="project-list-header">
          <h2>All Projects</h2>
          <span>{filteredProjects.length} project(s)</span>
        </div>

        {loading ? (
          <p>Loading projects...</p>
        ) : filteredProjects.length === 0 ? (

          <div className="empty-projects">
            <FolderKanban size={45} />
            <h3>No projects found</h3>
            <p>
              {search || statusFilter !== "All Statuses"
                ? "Try changing your search or filter."
                : "Create your first project to get started."}
            </p>
          </div>

        ) : (

          <div className="projects-grid">

            {filteredProjects.map((project) => (

              <div
                className="project-card"
                key={project._id}
                onClick={() =>
                  navigate(`/projects/${project._id}`)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    navigate(`/projects/${project._id}`);
                  }
                }}
                role="button"
                tabIndex={0}
              >

                <div className="project-card-top">

                  <div className="project-icon">
                    <FolderKanban size={25} />
                  </div>

                  <span
                    className={`project-status ${
                      (project.status || "Planning")
                        .toLowerCase()
                        .replace(" ", "-")
                    }`}
                  >
                    {project.status}
                  </span>

                </div>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description ||
                    "No description provided."}
                </p>

                <div className="project-card-details">

                  <p>
                    <CalendarDays size={16} />
                    Created:{" "}
                    {project.createdAt
                      ? new Date(
                          project.createdAt
                        ).toLocaleDateString()
                      : "Not available"}
                  </p>

                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="repository-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={16} />
                      View Repository
                    </a>
                  )}

                </div>

                <div className="project-card-footer">
                  <span>View Project Details</span>
                  <ExternalLink size={16} />
                </div>

              </div>

            ))}

          </div>

        )}

      </section>

        </div>
  </main>
</div>
  );
}

export default Projects;