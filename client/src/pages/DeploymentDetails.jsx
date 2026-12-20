
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Rocket,
  CalendarDays,
  Layers,
  Activity,
  CheckCircle,
  Clock,
  Terminal,
  AlertCircle,
  Pencil,
  Save,
  X,
} from "lucide-react";
import API from "../services/api";


function DeploymentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [deployment, setDeployment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updating, setUpdating] = useState(false);
  const [isEditingLogs, setIsEditingLogs] = useState(false);
const [editedLogs, setEditedLogs] = useState("");
const [savingLogs, setSavingLogs] = useState(false);

  useEffect(() => {
    const fetchDeployment = async () => {
      try {
        const response = await API.get("/deployments");

        const selectedDeployment = response.data.find(
          (item) => item._id === id
        );

        if (!selectedDeployment) {
          setError("Deployment not found.");
        } else {
          setDeployment(selectedDeployment);
        }
      } catch (err) {
        setError("Unable to load deployment details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDeployment();
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;

    setUpdating(true);
    setError("");
    setSuccess("");

    try {
      await API.patch(`/deployments/${id}/status`, {
        status: newStatus,
      });

      setDeployment((prev) => ({
        ...prev,
        status: newStatus,
      }));

      setSuccess("Deployment status updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update deployment status."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="deployment-details-loading">
        <Rocket size={32} />
        <p>Loading deployment details...</p>
      </div>
    );
  }

  if (error && !deployment) {
    return <p className="error-message">{error}</p>;
  }

  if (!deployment) return null;
  const handleLogsSave = async () => {
  setSavingLogs(true);
  setError("");
  setSuccess("");

  try {
    const response = await API.patch(`/deployments/${id}/logs`, {
      logs: editedLogs,
    });

    setDeployment((prev) => ({
      ...prev,
      logs: response.data.deployment.logs,
    }));

    setIsEditingLogs(false);
    setSuccess("Deployment logs updated successfully!");
  } catch (err) {
    setError(
      err.response?.data?.message ||
        "Unable to update deployment logs."
    );
  } finally {
    setSavingLogs(false);
  }
};

  const statusClass = deployment.status
    ?.toLowerCase()
    .replace(/\s+/g, "-");

  const statusIcon = {
    Successful: <CheckCircle size={18} />,
    Failed: <AlertCircle size={18} />,
    Running: <Activity size={18} />,
    Pending: <Clock size={18} />,
  };

  return (
    <div className="deployment-details-page">

      <button
        className="deployment-back-button"
        onClick={() => navigate("/deployments")}
      >
        <ArrowLeft size={18} />
        Back to Deployments
      </button>

      {/* Deployment Header */}
      <div className="deployment-hero">
        <div className="deployment-hero-icon">
          <Rocket size={34} />
        </div>

        <div className="deployment-hero-content">
          <span className="deployment-eyebrow">
            DEPLOYMENT OVERVIEW
          </span>

          <h1>{deployment.project?.name || "Project"}</h1>

          <p>
            Deployment version <strong>{deployment.version}</strong>
          </p>
        </div>

        <div className={`deployment-hero-status ${statusClass}`}>
          {statusIcon[deployment.status]}
          {deployment.status}
        </div>
      </div>

      {/* Deployment Information */}
      <div className="deployment-detail-grid">

        <div className="deployment-detail-card">
          <div className="deployment-detail-icon environment">
            <Layers size={22} />
          </div>

          <div>
            <span>ENVIRONMENT</span>
            <h3>{deployment.environment}</h3>
          </div>
        </div>

        <div className="deployment-detail-card">
          <div className={`deployment-detail-icon ${statusClass}`}>
            {statusIcon[deployment.status]}
          </div>

          <div>
            <span>DEPLOYMENT STATUS</span>
            <h3 className={`deployment-status-text ${statusClass}`}>
              {deployment.status}
            </h3>
          </div>
        </div>

        <div className="deployment-detail-card">
          <div className="deployment-detail-icon date">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>CREATED ON</span>
            <h3>
              {new Date(deployment.createdAt).toLocaleDateString()}
            </h3>
          </div>
        </div>

      </div>

      {/* Status Update */}
      <section className="deployment-update-card">
        <div>
          <h2>Update Deployment Status</h2>
          <p>Change the current deployment status.</p>
        </div>

        <select
          value={deployment.status}
          onChange={handleStatusChange}
          disabled={updating}
        >
          <option value="Pending">Pending</option>
          <option value="Running">Running</option>
          <option value="Successful">Successful</option>
          <option value="Failed">Failed</option>
        </select>

        {updating && <span className="deployment-updating">Updating...</span>}
      </section>

      {success && (
        <div className="deployment-success-message">
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      {error && (
        <div className="deployment-error-message">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Deployment Logs */}
      {/* Deployment Logs */}
<section className="deployment-logs-card">
  <div className="deployment-logs-header">
    <div className="deployment-logs-icon">
      <Terminal size={21} />
    </div>

    <div>
      <h2>Deployment Logs</h2>
      <p>Deployment execution details and activity</p>
    </div>

    {!isEditingLogs && (
      <button
        className="deployment-edit-logs-btn"
        onClick={() => {
          setEditedLogs(deployment.logs || "");
          setIsEditingLogs(true);
        }}
      >
        <Pencil size={16} />
        Edit Logs
      </button>
    )}
  </div>

  {isEditingLogs ? (
    <div className="deployment-edit-logs">
      <textarea
        className="deployment-logs-textarea"
        value={editedLogs}
        onChange={(e) => setEditedLogs(e.target.value)}
        placeholder="Enter deployment logs..."
        rows={8}
      />

      <div className="deployment-logs-actions">
        <button
          className="deployment-save-logs-btn"
          onClick={handleLogsSave}
          disabled={savingLogs}
        >
          <Save size={16} />
          {savingLogs ? "Saving..." : "Save Changes"}
        </button>

        <button
          className="deployment-cancel-logs-btn"
          onClick={() => setIsEditingLogs(false)}
          disabled={savingLogs}
        >
          <X size={16} />
          Cancel
        </button>
      </div>
    </div>
  ) : (
    <div className="deployment-logs-content">
      <span className="log-indicator">●</span>

      <p>
        {deployment.logs || "No deployment logs available."}
      </p>
    </div>
  )}
</section>

    </div>
  );
}

export default DeploymentDetails;