import { useEffect, useState } from "react";
import {
  BarChart3,
  Rocket,
  AlertTriangle,
  FolderKanban,
} from "lucide-react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { Label } from "recharts";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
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

  const successfulDeployments = deployments.filter(
    (d) => d.status === "Successful"
  ).length;

  const runningDeployments = deployments.filter(
    (d) => d.status === "Running"
  ).length;

  const failedDeployments = deployments.filter(
    (d) => d.status === "Failed"
  ).length;

  const pendingDeployments = deployments.filter(
    (d) => d.status === "Pending"
  ).length;

  const successRate =
    deployments.length > 0
      ? ((successfulDeployments / deployments.length) * 100).toFixed(1)
      : 0;

  const resolvedIncidents = incidents.filter(
    (i) => i.status === "Resolved"
  ).length;

  const deploymentChartData = [
    { name: "Successful", count: successfulDeployments },
    { name: "Running", count: runningDeployments },
    { name: "Failed", count: failedDeployments },
    { name: "Pending", count: pendingDeployments },
  ];

  const incidentChartData = [
    {
      name: "Open",
      count: incidents.filter((i) => i.status === "Open").length,
    },
    {
      name: "In Progress",
      count: incidents.filter((i) => i.status === "In Progress").length,
    },
    { name: "Resolved", count: resolvedIncidents },
  ];

  const deploymentColors = [
    "#22c55e",
    "#8b5cf6",
    "#ef4444",
    "#f59e0b",
  ];

  const tooltipStyle = {
    backgroundColor: "#151c30",
    border: "1px solid #374151",
    borderRadius: "12px",
    color: "#ffffff",
  };

  if (loading) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <p>Loading analytics...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="analytics-page">
          <h1>Analytics & Reports</h1>
          <p>Monitor deployment performance and project health.</p>

          {/* ANALYTICS SUMMARY CARDS */}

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
              <BarChart3 />
              <h3>Deployment Success Rate</h3>
              <h2>{successRate}%</h2>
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

          {/* DEPLOYMENT ANALYTICS */}

          <section className="data-section">
            <h2>Deployment Analytics</h2>
            <p className="chart-subtitle">
              Track deployment distribution and performance.
            </p>

            <div className="charts-container">

              {/* DEPLOYMENT DONUT CHART */}

              <div className="chart-card">
                <h3>Deployment Status Distribution</h3>

                {deployments.length === 0 ? (
                  <p>No deployment data available.</p>
                ) : (
                  <ResponsiveContainer width="100%" height={320}>
                    <PieChart>
                      <Pie
                        data={deploymentChartData}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={110}
                        paddingAngle={5}
                        stroke="none"
                      >
                        {deploymentChartData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={deploymentColors[index]}
                          />
                        ))}
                      </Pie>
                      <Label
  value={deployments.length}
  position="center"
  fill="#ffffff"
  fontSize={32}
  fontWeight="bold"
/>

                      <Tooltip contentStyle={tooltipStyle} />

                      <Legend
  verticalAlign="bottom"
  iconType="circle"
  wrapperStyle={{
    color: "#cbd5e1",
    fontSize: "13px",
    paddingTop: "12px",
  }}
/>

<Pie
  data={[]}
  dataKey="count"
/>
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* DEPLOYMENT BAR CHART */}

              <div className="chart-card">
                <h3>Deployment Status Overview</h3>

                <ResponsiveContainer width="100%" height={320}>
                  <BarChart
                    data={deploymentChartData}
                    margin={{ top: 20, right: 15, left: 0, bottom: 10 }}
                  >
                    <defs>
                      <linearGradient
                        id="analyticsDeploymentGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#6d28d9" />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#303a52"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      stroke="#aab4cc"
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      stroke="#aab4cc"
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip
                      cursor={{ fill: "rgba(139, 92, 246, 0.08)" }}
                      contentStyle={tooltipStyle}
                    />

                    <Bar
  dataKey="count"
  name="Incidents"
  radius={[10, 10, 0, 0]}
  barSize={55}
>
  <Cell fill="#f59e0b" />
  <Cell fill="#8b5cf6" />
  <Cell fill="#ec4899" />
</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

            </div>
          </section>

          {/* INCIDENT ANALYTICS */}

          <section className="data-section">
            <h2>Incident Analytics</h2>
            <p className="chart-subtitle">
              Monitor reported incidents and their resolution status.
            </p>

            <div className="chart-card">
              <h3>Incident Status Overview</h3>

              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={incidentChartData}
                  margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
                >
                  <defs>
                    <linearGradient
                      id="analyticsIncidentGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#f472b6" />
                      <stop offset="100%" stopColor="#be185d" />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#303a52"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#aab4cc"
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    stroke="#aab4cc"
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    cursor={{ fill: "rgba(236, 72, 153, 0.08)" }}
                    contentStyle={tooltipStyle}
                  />

                  <Bar
                    dataKey="count"
                    name="Incidents"
                    fill="url(#analyticsIncidentGradient)"
                    radius={[8, 8, 0, 0]}
                    barSize={55}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default Analytics;