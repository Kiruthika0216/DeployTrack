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
- Edit existing deployment logs.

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
- Update incident descriptions.
- Edit incident details after creation.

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

## 📸 Application Screenshots

### 1. Dashboard
![Dashboard](screenshots/dashboard.png)

### 2. Project Management
![Projects](screenshots/projects.png)

### 3. Deployment Management
![Deployments](screenshots/deployments.png)

### 4. Deployment Details & Logs
![Deployment Details](screenshots/deployment-details.png)

### 5. Incident Management
![Incidents](screenshots/incidents.png)

### 6. Incident Details
![Incident Details](screenshots/incident-details.png)

### 7. Analytics
![Analytics](screenshots/analytics.png)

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
│   └── server.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── projects.png
│   ├── deployments.png
│   ├── deployment-details.png
│   ├── incidents.png
│   ├── incident-details.png
│   └── analytics.png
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
## 🧪 Testing

The following major application workflows were manually tested:

- User registration and login.
- Project creation and project listing.
- Deployment creation and status updates.
- Editing and saving deployment logs.
- Incident creation and incident status updates.
- Editing and saving incident descriptions.
- Dashboard statistics and analytics display.
- Data persistence after refreshing the application.

## ⚠️ Known Limitations

- Deployment statuses are updated manually; automated CI/CD integration is not implemented.
- GitHub repository URLs are entered manually; automatic repository synchronization is not available.
- Security recommendations identified by CodeZero require further review and verification.
- The application currently focuses on core project, deployment, and incident management features.
## 👩‍💻 Developer

**Developed by:** Kiruthika0216

**GitHub Repository:**  
https://github.com/Kiruthika0216/DeployTrack
## CodeZero Development Activities

CodeZero AI IDE was used to analyze the DeployTrack MERN application and assist with reviewing its architecture and potential security concerns.

### Activity 1: Project Architecture Analysis

- **How CodeZero helped:** Examined the project structure, frontend, backend, dependencies, and database configuration.
- **Independent verification:** Reviewed the identified folders and files in the project repository.
- **Outcome:** Gained a clearer understanding of the application's architecture and organization.



### Activity 2: Security Analysis

- **How CodeZero helped:** Reviewed the application and identified potential security concerns involving resource ownership checks, repository URL validation, input sanitization, CSRF protection, MongoDB error handling, and JWT secret validation.
- **Independent verification:** Reviewed the suggested concerns as recommendations and distinguished potential issues from confirmed vulnerabilities.
- **Outcome:** Obtained a list of security areas requiring further review and improvement.



### Activity 3: Analysis Report Generation

- **How CodeZero helped:** Generated a detailed Markdown analysis report named `DeployTrack_analysis.md`.
- **Independent verification:** Reviewed the generated report and its project overview and architecture details.
- **Outcome:** Obtained a structured analysis report documenting the project architecture and review findings.



**Note:** CodeZero's security findings are potential concerns identified during analysis. They should not be interpreted as confirmed vulnerabilities or completed fixes.
![Architecture Analysis](codezero-screenshots/architecture-analysis.png)
![Security Analysis](codezero-screenshots/security-analysis.png)
![Report Generation](codezero-screenshots/report-generation.png)