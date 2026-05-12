# 🎓 Online Learning Platform

Welcome to the **Future of Digital Education**. This platform is a comprehensive, full-stack solution designed for tutors and students to interact seamlessly. It features a robust course management system, a state-of-the-art student learning portal, and automated certificate generation.

---

## ✨ Key Features

### 👨‍🏫 For Tutors (Instructors)
- **Instant Course Publication**: No more thumbnail errors! Create courses instantly with just a Title, Description, and Price.
- **YouTube Integration**: Embed your existing YouTube lessons directly into course sections.
- **Material Management**: Upload PPTX, PDF, and DOCX study materials for each section.
- **Local Storage Architecture**: Reliable, high-speed local file management for all your course documents.
- **Comprehensive Dashboard**: Track your courses and manage content with ease.

### 🎓 For Students
- **Dynamic Learning Player**: A premium video player that supports both embedded YouTube content and direct video files.
- **Study Resource Hub**: Download section-specific materials directly from the player.
- **Progress Tracking**: Real-time tracking of your learning journey with section completion markers.
- **Automated Certification**: Receive a professionally generated PDF certificate immediately upon course completion.

---

## 🛠️ Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React.js (Vite), Bootstrap, Axios |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose) |
| **Storage** | Local Filesystem (Multer) |
| **Styling** | Modern Vanilla CSS & Bootstrap |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** installed on your machine.
- **MongoDB** running (Local or Atlas).

### 2. Backend Setup
```bash
cd server
npm install
# Create a .env file with:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# EMAIL_USER=your_email
# EMAIL_PASS=your_email_password
npm run dev
```

### 3. Frontend Setup
```bash
cd Client
npm install
# The app uses http://127.0.0.1:5000 for maximum stability
npm run dev
```

---

## 📂 Project Structure

```text
├── Client/                 # React Frontend
│   ├── src/
│   │   ├── Pages/          # Instructor & Student Pages
│   │   └── Components/     # Reusable UI Elements
├── server/                 # Node.js Backend
│   ├── models/             # Mongoose Schemas
│   ├── routes/             # API Endpoints
│   ├── uploads/            # Local Document Storage
│   └── certificates/       # Generated PDF Storage
```

---

## 🛡️ Security & Stability
- **IPv4 Reliability**: Optimized for `127.0.0.1` to prevent network timeouts and "Server not responding" errors.
- **JWT Authentication**: Secure token-based access for both tutors and students.
- **Error Diagnostics**: Deep validation logging to help you troubleshoot data issues instantly.

---



