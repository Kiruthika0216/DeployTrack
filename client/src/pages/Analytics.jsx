import { useEffect, useState } from "react";
import { BarChart3, Rocket, AlertTriangle, FolderKanban } from "lucide-react";
import API from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Analytics() {
  const [projects, setProjects] = useState([]);
  const [deployments, setDeployments] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [projectRes, deploymentRes, incidentRes] =
          await Promise.all([
            API.get("/projects"),
            API.get("/deployments"),
            API.get("/incidents"),
          ]);

        setProjects(projectRes.data);
        setDeployments(deploymentRes.data);
        setIncidents(incidentRes.data);
      } catch (error) {
        console.error("Analytics loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <p>Loading analytics...</p>;

  const chartData = [
    {
      name: "Successful",
      count: deployments.filter((d) => d.status === "Successful").length,
    },
    {
      name: "Running",
      count: deployments.filter((d) => d.status === "Running").length,
    },
    {
      name: "Failed",
      count: deployments.filter((d) => d.status === "Failed").length,
    },
    {
      name: "Pending",
      count: deployments.filter((d) => d.status === "Pending").length,
    },
  ];

  const resolvedIncidents = incidents.filter(
    (i) => i.status === "Resolved"
  ).length;

  return (
    <div className="analytics-page">
      <h1>Analytics & Reports</h1>
      <p>Monitor deployment performance and project health.</p>

      <div className="analytics-cards">
        <div className="detail-card">
          <FolderKanban />
          <h3>Total Projects</h3>
          <h2>{projects.length}</h2>
        </div>

        <div className="detail-card">
          <Rocket />
          <h3>Total Deployments</h3>
          <h2>{deployments.length}</h2>
        </div>

        <div className="detail-card">
          <AlertTriangle />
          <h3>Total Incidents</h3>
          <h2>{incidents.length}</h2>
        </div>

        <div className="detail-card">
          <BarChart3 />
          <h3>Resolved Incidents</h3>
          <h2>{resolvedIncidents}</h2>
        </div>
      </div>

      <div className="analytics-chart detail-card">
        <h2>Deployment Status Overview</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;