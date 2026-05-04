Campus Notification & Priority Management System 🚀
A high-performance web application designed to manage and prioritize campus notifications using a weighted logic system. Built for the technical evaluation of the Frontend Development role.

📋 Project Overview
This project implements a sophisticated notification system that fetches data from a campus API, sorts them based on priority and recency, and displays them through a responsive Material UI (MUI) dashboard.

Key Features
Smart Sorting Logic: Categorical weighting (Placement: 3, Result: 2, Event: 1) ensures critical updates stay at the top.

Temporal Ordering: Notifications within the same priority level are sorted by timestamp (newest first).

Professional UI: A mobile-first, responsive dashboard built with Next.js and MUI.

System Logging: Integrated custom logging for API health monitoring and error tracking.

🛠️ Tech Stack
Frontend: Next.js, React.js, Tailwind CSS

UI Library: Material UI (MUI)

API Client: Axios

Language: JavaScript

📂 Project Structure
Plaintext
.
├── frontend/                # Next.js Application (MUI Dashboard)
├── index.js                 # Stage 1: Core Priority Logic
├── logger.js                # Custom Logging Middleware
├── ss.png                   # Execution Evidence
└── Notification_System_Design.md  # Technical Design Documentation
⚙️ Installation & Setup
Setup Frontend:

Bash
cd frontend
npm install
npm run dev
Run Priority Logic:

Bash
node index.js
👤 Author
Rhythm Mishra

B.Tech Computer Science Engineering student



Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
