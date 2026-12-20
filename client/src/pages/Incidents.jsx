import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  AlertTriangle,
  Search,
  CheckCircle,
  Clock,
  Activity,
  ShieldAlert,
  FolderKanban,
  CalendarDays,
} from "lucide-react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Incidents() {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [projects, setProjects] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  const [formData, setFormData] = useState({
    project: "",
    title: "",
    description: "",
    severity: "Medium",
  });

  // Fetch incidents and projects
  const fetchData = async () => {
    try {
      setError("");

      const [incidentRes, projectRes] = await Promise.all([
        API.get("/incidents"),
        API.get("/projects"),
      ]);

      setIncidents(incidentRes.data);
      setProjects(projectRes.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load incidents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Report new incident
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

      setLoading(true);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to report incident."
      );
    }
  };

  // Update incident status
  const handleStatusChange = async (id, status) => {
    setError("");
    setSuccess("");

    try {
      await API.patch(`/incidents/${id}/status`, { status });

      setSuccess("Incident status updated successfully!");

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update incident status."
      );
    }
  };

  // Incident statistics
  const openCount = incidents.filter(
    (i) => i.status === "Open"
  ).length;

  const progressCount = incidents.filter(
    (i) => i.status === "In Progress"
  ).length;

  const resolvedCount = incidents.filter(
    (i) => i.status === "Resolved"
  ).length;

  const criticalCount = incidents.filter(
    (i) => i.severity === "Critical"
  ).length;

  // Search and filtering
  const filteredIncidents = incidents.filter((incident) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      incident.title?.toLowerCase().includes(search) ||
      incident.description?.toLowerCase().includes(search) ||
      incident.project?.name?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      incident.status === statusFilter;

    const matchesSeverity =
      severityFilter === "All" ||
      incident.severity === severityFilter;

    return matchesSearch && matchesStatus && matchesSeverity;
  });

  return (
    <div className="app-layout">
  <Sidebar />

  <main className="main-content">
    <div className="incidents-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Incident Management</h1>
          <p>Report, monitor and resolve project incidents.</p>
        </div>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          {showForm ? "Close Form" : "Report Incident"}
        </button>
      </div>

      {/* Messages */}
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {/* Summary Cards */}
      {!loading && (
        <div className="incident-stats-grid">

          <div className="incident-stat-card">
            <div className="incident-stat-icon">
              <AlertTriangle size={22} />
            </div>
            <p>Total Incidents</p>
            <h2>{incidents.length}</h2>
          </div>

          <div className="incident-stat-card">
            <div className="incident-stat-icon open-icon">
              <ShieldAlert size={22} />
            </div>
            <p>Open Incidents</p>
            <h2>{openCount}</h2>
          </div>

          <div className="incident-stat-card">
            <div className="incident-stat-icon progress-icon">
              <Activity size={22} />
            </div>
            <p>In Progress</p>
            <h2>{progressCount}</h2>
          </div>

          <div className="incident-stat-card">
            <div className="incident-stat-icon resolved-icon">
              <CheckCircle size={22} />
            </div>
            <p>Resolved</p>
            <h2>{resolvedCount}</h2>
          </div>

          <div className="incident-stat-card">
            <div className="incident-stat-icon critical-icon">
              <AlertTriangle size={22} />
            </div>
            <p>Critical Incidents</p>
            <h2>{criticalCount}</h2>
          </div>

        </div>
      )}

      {/* Report Incident Form */}
      {showForm && (
        <form className="project-form incident-form" onSubmit={handleSubmit}>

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
            rows="4"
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

          <button type="submit" className="add-project-btn">
            <Plus size={17} />
            Submit Incident
          </button>

        </form>
      )}

      {/* Search and Filters */}
      <div className="incident-toolbar">

        <div className="incident-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search incidents or projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
        >
          <option value="All">All Severities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

      </div>

      {/* Incident List */}
      <div className="incident-list-header">
        <h2>Reported Incidents</h2>

        <span>
          {filteredIncidents.length} incident(s)
        </span>
      </div>

      {loading ? (
        <div className="empty-projects">
          <Activity size={40} />
          <h3>Loading incidents...</h3>
        </div>
      ) : filteredIncidents.length === 0 ? (
        <div className="empty-projects">
          <AlertTriangle size={45} />

          <h3>
            {incidents.length === 0
              ? "No incidents reported"
              : "No matching incidents"}
          </h3>

          <p>
            {incidents.length === 0
              ? "Report your first incident to get started."
              : "Try changing your search or filter settings."}
          </p>
        </div>
      ) : (
        <div className="incident-grid">

          {filteredIncidents.map((incident) => (

            <div
  className="incident-card"
  key={incident._id}
  onClick={() => navigate(`/incidents/${incident._id}`)}
  style={{ cursor: "pointer" }}
>

              <div className="incident-card-header">
                <div className="incident-title-group">
                  <div className="incident-card-icon">
                    <AlertTriangle size={21} />
                  </div>

                  <h3>{incident.title}</h3>
                </div>

                <span
                  className={`incident-severity ${incident.severity?.toLowerCase()}`}
                >
                  {incident.severity}
                </span>
              </div>

              <p className="incident-description">
                {incident.description}
              </p>

              <div className="incident-info">

                <p>
                  <FolderKanban size={15} />
                  Project:
                  <strong>
                    {incident.project?.name || "Project"}
                  </strong>
                </p>

                <p>
                  <CalendarDays size={15} />
                  Reported:
                  <strong>
                    {new Date(
                      incident.createdAt
                    ).toLocaleDateString()}
                  </strong>
                </p>

              </div>

              <div className="incident-status-section">

                <label>Update Status</label>

                <select
  value={incident.status}
  onClick={(e) => e.stopPropagation()}
  onChange={(e) =>
    handleStatusChange(
      incident._id,
      e.target.value
    )
  }
>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

              </div>

              <div className="incident-card-footer">
                <span
                  className={`incident-status-badge ${incident.status
                    ?.toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {incident.status}
                </span>

                <button
  className="incident-view-details-btn"
  onClick={(e) => {
    e.stopPropagation();
    navigate(`/incidents/${incident._id}`);
  }}
>
  View Details →
</button>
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

export default Incidents;