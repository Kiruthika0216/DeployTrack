import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Pencil, Save, X } from "lucide-react";

import {
  ArrowLeft,
  AlertTriangle,
  CalendarDays,
  FolderKanban,
  ShieldAlert,
  CheckCircle,
  Clock,
  Activity,
  FileText,
} from "lucide-react";

import API from "../services/api";

function IncidentDetails() {
    const [isEditingDescription, setIsEditingDescription] = useState(false);
const [editedDescription, setEditedDescription] = useState("");
const [savingDescription, setSavingDescription] = useState(false);
  const handleDescriptionSave = async () => {
    if (!editedDescription.trim()) {
        setError("Incident description cannot be empty.");
        return;
    }

    setSavingDescription(true);
    setError("");
    setSuccess("");

    try {
        const response = await API.patch(`/incidents/${id}/description`, {
            description: editedDescription.trim(),
        });

        setIncident((prev) => ({
            ...prev,
            description: response.data.incident?.description ?? editedDescription.trim(),
        }));

        setIsEditingDescription(false);
        setSuccess("Incident description updated successfully!");
    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Unable to update incident description."
        );
    } finally {
        setSavingDescription(false);
    }
};
  const { id } = useParams();
  const navigate = useNavigate();

  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Fetch incident details
  const fetchIncident = async () => {
    try {
      setError("");

      const response = await API.get("/incidents");

      const selectedIncident = response.data.find(
        (item) => item._id === id
      );

      if (!selectedIncident) {
        setIncident(null);
        setError("Incident not found.");
        return;
      }

      setIncident(selectedIncident);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load incident details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncident();
  }, [id]);

  // Update incident status
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;

    setUpdating(true);
    setError("");
    setSuccess("");

    try {
      await API.patch(`/incidents/${id}/status`, {
        status: newStatus,
      });

      setIncident((previous) => ({
        ...previous,
        status: newStatus,
      }));

      setSuccess("Incident status updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update incident status."
      );
    } finally {
      setUpdating(false);
    }
  };

  const statusClass = incident?.status
    ?.toLowerCase()
    .replace(/\s+/g, "-");

  const severityClass = incident?.severity?.toLowerCase();

  const StatusIcon =
    incident?.status === "Resolved"
      ? CheckCircle
      : incident?.status === "In Progress"
      ? Activity
      : Clock;

  const SeverityIcon =
    incident?.severity === "Critical" ||
    incident?.severity === "High"
      ? AlertTriangle
      : ShieldAlert;

  if (loading) {
    return (
      <div className="incident-details-loading">
        <Activity size={35} />
        <p>Loading incident details...</p>
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="incident-details-loading">
        <AlertTriangle size={35} />
        <h2>Incident Not Found</h2>
        <button onClick={() => navigate("/incidents")}>
          Back to Incidents
        </button>
      </div>
    );
  }

  return (
    <div className="incident-details-page">

      {/* Back Button */}
      <button
        className="incident-back-button"
        onClick={() => navigate("/incidents")}
      >
        <ArrowLeft size={18} />
        Back to Incidents
      </button>

      {/* Incident Overview */}
      <div className="incident-details-hero">

        <div className="incident-hero-icon">
          <AlertTriangle size={34} />
        </div>

        <div className="incident-hero-content">
          <span className="incident-eyebrow">
            INCIDENT OVERVIEW
          </span>

          <h1>{incident.title}</h1>

          <p>
            Project:{" "}
            <strong>
              {incident.project?.name || "Unknown Project"}
            </strong>
          </p>
        </div>

        <span className={`incident-hero-status ${statusClass}`}>
          <StatusIcon size={17} />
          {incident.status}
        </span>

      </div>

      {/* Information Cards */}
      <div className="incident-details-grid">

        <div className="incident-detail-card">
          <div className="incident-detail-icon project">
            <FolderKanban size={23} />
          </div>

          <div>
            <span>PROJECT</span>
            <h3>
              {incident.project?.name || "Unknown Project"}
            </h3>
          </div>
        </div>

        <div className="incident-detail-card">
          <div className={`incident-detail-icon ${severityClass}`}>
            <SeverityIcon size={23} />
          </div>

          <div>
            <span>SEVERITY</span>
            <h3 className={`incident-severity-text ${severityClass}`}>
              {incident.severity}
            </h3>
          </div>
        </div>

        <div className="incident-detail-card">
          <div className="incident-detail-icon date">
            <CalendarDays size={23} />
          </div>

          <div>
            <span>REPORTED ON</span>
            <h3>
              {new Date(incident.createdAt).toLocaleDateString()}
            </h3>
          </div>
        </div>

      </div>

      {/* Description */}
      <div className="incident-description-card">

        <div className="incident-section-heading">
          <div className="incident-section-icon">
            <FileText size={22} />
          </div>

          <div>
            <h2>Incident Description</h2>
            <p>Details about the reported issue</p>
          </div>
        </div>

        <div className="incident-description-actions">
    {!isEditingDescription ? (
        <button
            type="button"
            className="incident-edit-button"
            onClick={() => {
                setEditedDescription(incident.description || "");
                setIsEditingDescription(true);
                setError("");
                setSuccess("");
            }}
        >
            <Pencil size={16} />
            Edit Description
        </button>
    ) : (
        <div className="incident-edit-actions">
            <button
                type="button"
                className="incident-save-button"
                onClick={handleDescriptionSave}
                disabled={savingDescription}
            >
                <Save size={16} />
                {savingDescription ? "Saving..." : "Save Changes"}
            </button>

            <button
                type="button"
                className="incident-cancel-button"
                onClick={() => {
                    setIsEditingDescription(false);
                    setEditedDescription(incident.description || "");
                }}
                disabled={savingDescription}
            >
                <X size={16} />
                Cancel
            </button>
        </div>
    )}
</div>

{isEditingDescription ? (
    <textarea
        className="incident-description-textarea"
        value={editedDescription}
        onChange={(e) => setEditedDescription(e.target.value)}
        rows={5}
    />
) : (
    <p className="incident-full-description">
        {incident.description}
    </p>
)}
      </div>

      {/* Update Status */}
      <div className="incident-update-card">

        <div>
          <h2>Update Incident Status</h2>
          <p>Change the current incident status.</p>
        </div>

        <select
          value={incident.status}
          onChange={handleStatusChange}
          disabled={updating}
        >
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        {updating && (
          <span className="incident-updating">
            Updating...
          </span>
        )}

      </div>

      {/* Messages */}
      {success && (
        <div className="incident-success-message">
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      {error && (
        <div className="incident-error-message">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

    </div>
  );
}

export default IncidentDetails;