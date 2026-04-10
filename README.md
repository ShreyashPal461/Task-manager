# FocusList - Modern Task Management

A professional, full-stack task manager built with a modular architecture and premium aesthetics. Designed to demonstrate clean code principles and high-end UI/UX.

## ✨ Core Features
- **Smart Progress Tracking**: Real-time completion percentage with a custom progress bar.
- **Dynamic Filtering**: Quickly toggle between All, Active, and Completed views.
- **Persistent Storage**: Robust file-based JSON storage ensures your data stays safe.
- **Premium UX**: Custom "Outfit" typography, glassmorphism, and smooth micro-animations.
- **Modular Codebase**: Separation of concerns with dedicated Controllers, Routes, and Custom React Hooks.

## 🛠 Tech Stack
- **Frontend**: React (Vite), Custom Hooks, Axios, Lucide Icons, Vanilla CSS.
- **Backend**: Node.js, Express, File-based persistence (fs-extra), Modular Routing.

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v16+) installed.

### 2. Startup
Open two terminals:

**Terminal 1 (Backend)**:
```bash
cd backend
npm install
npm start
```

**Terminal 2 (Frontend)**:
```bash
cd frontend
npm install
npm run dev
```

## 🏗 Modular Architecture
Unlike monolithic apps, FocusList follows industry best practices:
- **Controllers**: Isolated business logic in `backend/controllers`.
- **Routes**: Clean, semantic API paths in `backend/routes`.
- **Custom Hooks**: Abstracted state logic in `frontend/src/hooks/useTasks.js`.
- **Utilities**: Centralized data handling in `backend/utils/storage.js`.

---
*Created as a technical demonstration of full-stack capabilities and attention to detail.*
