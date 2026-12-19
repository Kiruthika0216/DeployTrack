import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Rocket,
  AlertTriangle,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Activity,
  Plus,
} from "lucide-react";
import API from "../services/api";

function Incidents() {
  const navigate = useNavigate();

  const [incidents, setIncidents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    project: "",
    title: "",
    description: "",
    severity: "Medium",
  });

  const fetchData = async () => {
    try {
      const [incidentRes, projectRes] = await Promise.all([
        API.get("/incidents"),
        API.get("/projects"),
      ]);

      setIncidents(incidentRes.data);
      setProjects(projectRes.data);
    } catch (err) {
      setError("Unable to load incidents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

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
      await API.post("/incidents", formData);

      setSuccess("Incident reported successfully!");
      setFormData({
        project: "",
        title: "",
        description: "",
        severity: "Medium",
      });

      setShowForm(false);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to report incident."
      );
    }
  };

  const handleStatusChange = async (id, status) => {
    setError("");
    setSuccess("");

    try {
      await API.patch(`/incidents/${id}/status`, { status });
      setSuccess("Incident status updated successfully!");
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update incident status."
      );
    }
  };

  const navigationItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Projects", icon: FolderKanban, path: "/projects" },
    { name: "Deployments", icon: Rocket, path: "/deployments" },
    { name: "Incidents", icon: AlertTriangle, path: "/incidents" },
    { name: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  if (loading) {
    return <h2>Loading incidents...</h2>;
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Activity size={27} />
          <h2>DeployTrack</h2>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  item.name === "Incidents" ? "active" : ""
                }`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </aside>

      <main className="main-content">
        <div className="page-container">
          <div className="page-header">
            <div>
              <h1>Incident Management</h1>
              <p>Report, monitor and resolve project incidents.</p>
            </div>

            <button
              className="primary-button"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus size={18} />
              Report Incident
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          {showForm && (
            <form className="incident-form" onSubmit={handleSubmit}>
              <h2>Report a New Incident</h2>

              <label>Project</label>
              <select
                name="project"
                value={formData.project}
                onChange={handleChange}
                required
              >
                <option value="">Select Project</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>

              <label>Incident Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter incident title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe what happened..."
                value={formData.description}
                onChange={handleChange}
                required
              />

              <label>Severity</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>

              <button type="submit" className="primary-button">
                Submit Incident
              </button>
            </form>
          )}

          <section className="incident-list">
            <h2>Reported Incidents ({incidents.length})</h2>

            {incidents.length === 0 ? (
              <p>No incidents reported yet.</p>
            ) : (
              incidents.map((incident) => (
                <div className="incident-card" key={incident._id}>
                  <div className="incident-card-header">
                    <AlertTriangle size={22} />
                    <h3>{incident.title}</h3>
                  </div>

                  <p>{incident.description}</p>
                  <p>Project: {incident.project?.name || "Project"}</p>
                  <p>Severity: <strong>{incident.severity}</strong></p>

                  <label>Update Status</label>
                  <select
                    value={incident.status}
                    onChange={(e) =>
                      handleStatusChange(incident._id, e.target.value)
                    }
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  <p className="incident-date">
                    Reported:{" "}
                    {new Date(incident.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default Incidents;