# ToolboxBits — Local Setup & Run Guide

## Prerequisites
- **Node.js** 18 or newer (`node -v`)
- **npm** (`npm -v`)

## 1. Start the Backend API

```bash
cd backend
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm run dev            # Runs on http://localhost:3000
```

Run backend unit tests:
```bash
npm test
```

## 2. Start the Frontend App

Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env.local   # On Windows PowerShell: Copy-Item .env.example .env.local
npm run dev                  # Runs on http://localhost:5173
```

Then open **http://localhost:5173** in your browser.

## 3. Production Build (Frontend)

```bash
cd frontend
npm run build
npm run preview
```
