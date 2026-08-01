# 🛠️ StreetFix — Hyper-Local Governance Bridge

A public, map-based transparency portal where citizens can report local infrastructure issues and authorities are held accountable through transparent resolution tracking.

---

## 🌐 Live Demo

🚀 **Try StreetFix Live:**  
https://streetfix-mainumang.vercel.app

---

## 📌 Overview

StreetFix bridges the gap between citizens and local governance by providing a transparent platform for reporting, tracking, and resolving civic issues such as potholes, broken streetlights, overflowing trash bins, water leakage, and more.

Every issue is visible to the public, creating accountability and encouraging faster resolution by authorities.

---

## ✨ Features

### 🗺️ Map-Based Reporting
- Report issues directly on an interactive map using Leaflet.
- Pin exact locations of civic problems.

### 📸 Photo Evidence
- Upload images while reporting issues.
- Authorities must provide a photo of the completed fix before closing a report.

### 📊 Public Accountability Timeline
- Every report includes a complete history of actions and status updates.
- Citizens can track progress in real time.

### 🏆 Ward Response Score
- Each ward receives a score between 0–100.
- Calculated based on issue resolution rate and response speed.

### 🚨 Auto-Escalation System
- Reports unresolved for more than 7 days are automatically escalated.
- Escalated reports are highlighted and trigger notification emails.

### 👍 Community Upvoting
- Citizens can upvote issues.
- High-priority community concerns gain more visibility.

### 🔐 Authentication & Authorization
- JWT-based authentication.
- Separate roles for Citizens, Authorities, and Administrators.

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router
- Leaflet
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Geospatial Indexing

### Automation & Notifications
- Nodemailer
- node-cron

### Authentication
- JSON Web Tokens (JWT)

---

## 🚀 Quick Start

### Prerequisites

Make sure you have installed:

- Node.js 18+
- MongoDB (Local or Atlas)

---

### Installation

Clone the repository:

```bash
git clone https://github.com/umangsinghal7/streetfix.git
cd streetfix
