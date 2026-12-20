import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Rocket,
  AlertTriangle,
  ChartNoAxesCombined,
  
  LogOut,
  Activity,
} from "lucide-react";
import API from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [deployments, setDeployments] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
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
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);
  // DEPLOYMENT ANALYTICS

const totalDeployments = deployments.length;

const successfulDeployments = deployments.filter(
  (d) => d.status === "Successful"
).length;

const failedDeployments = deployments.filter(
  (d) => d.status === "Failed"
).length;

const runningDeployments = deployments.filter(
  (d) => d.status === "Running"
).length;

const pendingDeployments = deployments.filter(
  (d) => d.status === "Pending"
).length;

const successRate =
  totalDeployments === 0
    ? 0
    : ((successfulDeployments / totalDeployments) * 100).toFixed(1);

// PIE CHART DATA
const deploymentChartData = [
  { name: "Successful", value: successfulDeployments },
  { name: "Failed", value: failedDeployments },
  { name: "Running", value: runningDeployments },
  { name: "Pending", value: pendingDeployments },
];

// BAR CHART DATA
const deploymentBarData = [
  { name: "Successful", count: successfulDeployments },
  { name: "Failed", count: failedDeployments },
  { name: "Running", count: runningDeployments },
  { name: "Pending", count: pendingDeployments },
];

// CHART COLORS
const chartColors = ["#22c55e", "#ef4444", "#8b5cf6", "#f59e0b"];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };
  

  const navigationItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Projects", icon: FolderKanban, path: "/projects" },
    { name: "Deployments", icon: Rocket, path: "/deployments" },
    { name: "Incidents", icon: AlertTriangle, path: "/incidents" },
    { name: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
   
  ];

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome to your DevOps workspace.</p>
          </div>
          <span className="live-status">● System Online</span>
        </header>

        {error && <p className="error-message">{error}</p>}

        <section className="stats-container">
          <div className="stat-card">
            <FolderKanban size={25} />
            <h3>Total Projects</h3>
            <h2>{projects.length}</h2>
          </div>

          <div className="stat-card">
            <Rocket size={25} />
            <h3>Total Deployments</h3>
            <h2>{deployments.length}</h2>
          </div>

          <div className="stat-card">
            <AlertTriangle size={25} />
            <h3>Total Incidents</h3>
            <h2>{incidents.length}</h2>
          </div>
        </section>
        <section className="stats-container">

  <div className="stat-card">
    <Rocket size={25} />
    <h3>Successful Deployments</h3>
    <h2>{successfulDeployments}</h2>
  </div>

  <div className="stat-card">
    <AlertTriangle size={25} />
    <h3>Failed Deployments</h3>
    <h2>{failedDeployments}</h2>
  </div>

  <div className="stat-card">
    <Activity size={25} />
    <h3>Running Deployments</h3>
    <h2>{runningDeployments}</h2>
  </div>

  <div className="stat-card">
    <FolderKanban size={25} />
    <h3>Pending Deployments</h3>
    <h2>{pendingDeployments}</h2>
  </div>

  <div className="stat-card">
    <ChartNoAxesCombined size={25} />
    <h3>Deployment Success Rate</h3>
    <h2>{successRate}%</h2>
  </div>

</section>
        {/* DEPLOYMENT ANALYTICS */}

<section className="data-section">
  <h2>Deployment Analytics</h2>
  <p className="chart-subtitle">
    Monitor deployment performance and status distribution.
  </p>

  <div className="charts-container">

    {/* DEPLOYMENT DONUT CHART */}
    <div className="chart-card">
      <h3>Deployment Status Distribution</h3>

      {totalDeployments === 0 ? (
        <p>No deployment data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={deploymentChartData}
              dataKey="value"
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
                  fill={chartColors[index]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#151c30",
                border: "1px solid #374151",
                borderRadius: "12px",
                color: "#ffffff",
              }}
            />

            <Legend
              verticalAlign="bottom"
              iconType="circle"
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
          data={deploymentBarData}
          margin={{ top: 20, right: 15, left: 0, bottom: 10 }}
        >
          <defs>
            <linearGradient id="deploymentGradient" x1="0" y1="0" x2="0" y2="1">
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
            contentStyle={{
              backgroundColor: "#151c30",
              border: "1px solid #374151",
              borderRadius: "12px",
              color: "#ffffff",
            }}
          />

          <Bar
            dataKey="count"
            name="Deployments"
            fill="url(#deploymentGradient)"
            radius={[8, 8, 0, 0]}
            barSize={45}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>

  </div>
</section>
        <section className="data-section">
          <h2>Recent Projects</h2>
          {projects.length === 0 ? (
            <p>No projects found.</p>
          ) : (
            projects.map((project) => (
              <div
  className="data-card"
  key={project._id}
  onClick={() => navigate(`/projects/${project._id}`)}
  style={{ cursor: "pointer" }}
>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span>Status: {project.status}</span>
              </div>
            ))
          )}
        </section>

        <section className="data-section">
          <h2>Recent Deployments</h2>
          {deployments.length === 0 ? (
            <p>No deployments found.</p>
          ) : (
            deployments.map((deployment) => (
              <div
  className="data-card"
  key={deployment._id}
  onClick={() => navigate(`/deployments/${deployment._id}`)}
  style={{ cursor: "pointer" }}
>
                <h3>{deployment.project?.name || "Project"}</h3>
                <p>Version: {deployment.version}</p>
                <p>Environment: {deployment.environment}</p>
                <span>Status: {deployment.status}</span>
              </div>
            ))
          )}
        </section>

        <section className="data-section">
          <h2>Recent Incidents</h2>
          {incidents.length === 0 ? (
            <p>No incidents found.</p>
          ) : (
            incidents.map((incident) => (
              <div
  className="data-card"
  key={incident._id}
  onClick={() => navigate(`/incidents/${incident._id}`)}
  style={{ cursor: "pointer" }}
>
                <h3>{incident.title}</h3>
                <p>{incident.description}</p>
                <p>Severity: {incident.severity}</p>
                <span>Status: {incident.status}</span>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;