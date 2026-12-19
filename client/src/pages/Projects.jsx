import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FolderKanban, Plus, Search, ExternalLink } from "lucide-react";
import API from "../services/api";

function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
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
      setError(err.response?.data?.message || "Unable to load projects.");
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
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project.");
    }
  };

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="projects-page">
      <div className="page-header">
        <div>
          <h1>Projects</h1>
          <p>Manage and monitor your software projects.</p>
        </div>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          {showForm ? "Close Form" : "Add Project"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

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

          <button type="submit">Create Project</button>
        </form>
      )}

      <div className="project-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{filteredProjects.length} Projects</span>
      </div>

      {loading ? (
        <p>Loading projects...</p>
      ) : filteredProjects.length === 0 ? (
        <div className="empty-projects">
          <FolderKanban size={45} />
          <h3>No projects found</h3>
          <p>Create your first project to get started.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
  className="project-card"
  key={project._id}
  onClick={() => navigate(`/projects/${project._id}`)}
  style={{ cursor: "pointer" }}
>
              <div className="project-icon">
                <FolderKanban size={25} />
              </div>

              <h3>{project.name}</h3>
              <p>{project.description || "No description provided."}</p>

              <span
                className={`project-status ${project.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {project.status}
              </span>

              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="repository-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={15} />
                  View Repository
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;