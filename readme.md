# 🚀 Astra — Autonomous Incident Response AI System

Astra is a production-grade distributed AI system that detects, analyzes, and simulates incident resolution using AI, memory, and autopilot services.

---

## 🧱 Architecture

- ai-service (Port 5001)
- incident-service (Port 5002)
- autopilot-service (Port 5003)
- memory-service (Port 5004)
- audit-service (Port 5005)
- Kong API Gateway
- React Frontend (Vite + Tailwind)

---

## 🧠 Core Features

- AI-powered incident analysis
- Deterministic SOC reasoning engine
- PostgreSQL incident storage
- Autopilot remediation simulation
- Memory-based incident learning
- Full audit logging system
- Real-time incident timeline UI

---

## ⚙️ Tech Stack

- Node.js + TypeScript
- OpenAI / DashScope (Qwen models)
- PostgreSQL
- Express.js
- Kong Gateway
- React (Vite + TailwindCSS)

---

## 🚀 Running the AI Service

```bash
cd services/ai-service
npm install
npm run dev