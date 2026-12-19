import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Rocket, CalendarDays } from "lucide-react";
import API from "../services/api";

function DeploymentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [deployment, setDeployment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updating, setUpdating] = useState(false);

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

  // UPDATE DEPLOYMENT STATUS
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

  if (loading) return <p>Loading deployment details...</p>;
  if (error && !deployment) {
    return <p className="error-message">{error}</p>;
  }
  if (!deployment) return null;

  return (
    <div className="project-details-page">

      <button
        className="back-button"
        onClick={() => navigate("/deployments")}
      >
        <ArrowLeft size={18} /> Back to Deployments
      </button>

      <div className="details-banner">
        <div className="details-icon">
          <Rocket size={45} />
        </div>

        <div>
          <span className="details-label">
            DEPLOYMENT OVERVIEW
          </span>

          <h1>{deployment.project?.name || "Project"}</h1>

          <p>Deployment version: {deployment.version}</p>
        </div>
      </div>

      <div className="details-grid">

        <div className="detail-card">
          <h3>Environment</h3>
          <p>{deployment.environment}</p>
        </div>

        <div className="detail-card">
          <h3>Deployment Status</h3>

          <span
            className={`project-status ${deployment.status.toLowerCase()}`}
          >
            {deployment.status}
          </span>

          <br />
          <br />

          <label>Update Status:</label>

          <select
            value={deployment.status}
            onChange={handleStatusChange}
            disabled={updating}
            style={{
              display: "block",
              marginTop: "10px",
              padding: "10px",
              borderRadius: "8px",
              width: "100%",
            }}
          >
            <option value="Pending">Pending</option>
            <option value="Running">Running</option>
            <option value="Successful">Successful</option>
            <option value="Failed">Failed</option>
          </select>

          {updating && <p>Updating status...</p>}
        </div>

        <div className="detail-card">
          <h3>Created On</h3>

          <p>
            <CalendarDays size={16} />
            {new Date(deployment.createdAt).toLocaleDateString()}
          </p>
        </div>

      </div>

      {success && (
        <p style={{ color: "green", marginTop: "15px" }}>
          {success}
        </p>
      )}

      {error && (
        <p className="error-message" style={{ marginTop: "15px" }}>
          {error}
        </p>
      )}

      <section className="activity-card">
        <h2>Deployment Logs</h2>

        <p>
          {deployment.logs || "No deployment logs available."}
        </p>
      </section>

    </div>
  );
}

export default DeploymentDetails;