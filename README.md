# DeployTrack – DevOps Deployment & Incident Management System

DeployTrack is a MERN-stack web application designed to manage software projects, track deployment activities, monitor deployment statuses, and handle incidents through a centralized dashboard.

## 🚀 Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.

### 2. Project Management
- Create and manage software projects.
- Store project descriptions and GitHub repository URLs.
- Track project status.
- View individual project details.

### 3. Deployment Management
- Create and track deployment records.
- Organize deployments by environment:
  - Development
  - Testing
  - Production
- Track deployment statuses:
  - Pending
  - Running
  - Successful
  - Failed
- View deployment details and logs.
- Update deployment statuses.

**Note:** Deployment statuses are currently updated manually through the application.

### 4. Incident Management
- Report incidents associated with projects.
- Set incident severity:
  - Low
  - Medium
  - High
  - Critical
- Track incident status:
  - Open
  - In Progress
  - Resolved

### 5. Dashboard & Analytics
- View project, deployment, and incident statistics.
- Monitor deployment status distribution.
- Visualize deployment information using charts.
- Track resolved incidents.

## 🛠️ Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- Recharts
- CSS

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt.js

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- Code0 VS Code Extension

## 📁 Project Structure

```text
DeployTrack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── pages/
│       │   ├── Analytics.jsx
│       │   ├── Dashboard.jsx
│       │   ├── DeploymentDetails.jsx
│       │   ├── Deployments.jsx
│       │   ├── Incidents.jsx
│       │   ├── Login.jsx
│       │   ├── ProjectDetails.jsx
│       │   ├── Projects.jsx
│       │   └── Register.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Kiruthika0216/DeployTrack.git
cd DeployTrack
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own configuration. Never commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Security

- Passwords are hashed before being stored.
- JWT authentication protects private API routes.
- Environment variables are used for sensitive configuration.
- `.env` files and dependency folders are excluded from Git.

## 🎯 Project Objective

The objective of DeployTrack is to provide a centralized platform for managing software projects, tracking deployment activities, and handling incidents. It helps development teams organize deployment information and monitor project operations through a single dashboard.

## 👩‍💻 Developer

**Developed by:** Kiruthika0216

**GitHub Repository:**  
https://github.com/Kiruthika0216/DeployTrack
## 📸 Application Screenshots

### Dashboard Overview
![Dashboard](screenshots/dashboard-overview.png)

### Deployment Analytics
![Deployment Analytics](screenshots/deployment-charts.png)

### Recent Projects
![Recent Projects](screenshots/recent-projects.png)

### Incident Management
![Recent Incidents](screenshots/recent-incidents.png)