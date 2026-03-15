# 🔴 RED STRING

> **Financial Transaction Intelligence Platform**  
> A real-time graph-based fraud detection and account investigation dashboard powered by React, ReactFlow, and a Cyber-Noir UI.

![RED STRING Dashboard](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?style=flat-square&logo=vite)
![ReactFlow](https://img.shields.io/badge/ReactFlow-%40xyflow-cyan?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [How It Works](#how-it-works)
- [UI Guide](#ui-guide)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## Overview

**RED STRING** is a financial intelligence tool designed to detect money laundering, fraud rings, and suspicious transaction patterns within a banking dataset. It visualizes accounts and transactions as an interactive node-edge graph, applying algorithmic risk scoring in real time.

The interface follows a **Cyber-Noir** aesthetic — dark backgrounds, neon glows, and a living network that analysts can investigate, freeze, and audit.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Transaction Graph** | Interactive ReactFlow canvas with draggable nodes and curved edges |
| **Risk Scoring Engine** | Flags accounts for High Volume, Hub Activity, Large Transfers, Cycle Detection |
| **Execute Scan** | On-demand data ingestion that populates the graph with full transaction data |
| **Court Order Freeze** | Globally freeze all suspicious nodes with one click |
| **Edge Styling** | Cyan lines for normal flows, red dashed animated lines for high-value/suspicious transactions |
| **Threat Metrics Sidebar** | Live-updating counters: Circular Flows, Layering Suspects, Synthetic Identities, Total Entities |
| **MiniMap** | Navigable overview of the full network in the bottom-right corner |
| **Engine Status** | Shows AI model connection status |
| **Gemini Live Integration** | Placeholder for Gemini AI live session connection |

---

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Graph Engine**: [@xyflow/react (ReactFlow v12)](https://reactflow.dev/)
- **Styling**: Vanilla CSS with CSS Custom Properties (design tokens)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Fonts**: Inter + JetBrains Mono (Google Fonts)
- **Linting**: ESLint with React Hooks plugin

---

## 📁 Project Structure

```
RED_STRING/
├── public/                  # Static assets
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Top navbar — scan, freeze, Gemini buttons
│   │   ├── Sidebar.jsx      # Left panel — engine status + threat metrics
│   │   └── GraphView.jsx    # ReactFlow graph canvas with custom nodes/edges
│   ├── utils/
│   │   └── dataGenerator.js # Mock banking dataset + fraud detection logic
│   ├── App.jsx              # Root component — state management + layout
│   ├── index.css            # Global CSS design system (tokens, glass, buttons)
│   └── main.jsx             # React app entry point
├── .env                     # 🔒 Local secrets (NOT committed — see .gitignore)
├── .env.example             # ✅ Template showing required env vars (safe to commit)
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** ≥ 18.x — [Download](https://nodejs.org/)
- **npm** ≥ 9.x (comes with Node)
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/RED_STRING.git
cd RED_STRING
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example env file and fill in your secrets:

```bash
cp .env.example .env
```

Then open `.env` and add your values (see [Environment Variables](#environment-variables) section below).

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔐 Environment Variables

Create a `.env` file in the project root (this file is **gitignored** and should **never** be committed).

```env
# ── Gemini AI Integration ─────────────────────────────────────────────
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# ── Backend / Database (if applicable) ───────────────────────────────
VITE_API_BASE_URL=https://your-backend-api.example.com
VITE_DB_CONNECTION_STRING=your_db_connection_string

# ── Cloud Run / Deployment ────────────────────────────────────────────
VITE_CLOUD_RUN_URL=https://your-service.run.app

# ── Auth (if applicable) ─────────────────────────────────────────────
VITE_AUTH_SECRET=your_auth_secret
```

> **⚠️ Important:**  
> - All Vite env vars must be prefixed with `VITE_` to be exposed to the frontend.
> - Never commit your `.env` file. It is already listed in `.gitignore`.
> - Use `.env.example` (committed) as a reference for teammates.

A `.env.example` file is included in the repo showing all required variable names **without** real values.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server at `localhost:5173` |
| `npm run build` | Build optimized production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all source files |

---

## ⚙️ How It Works

### Data Flow

```
Execute Scan clicked
       │
       ▼
generateMockTransactions()          ← Seeded PRNG produces accounts + transactions
       │
       ▼
buildGraphData()                    ← Maps accounts → nodes, transactions → edges
       │
       ├─ Risk Scoring Engine ──────► Flags: High Volume, Hub Account, Large Transfer, Cycle Detected
       │                              riskScore accumulated per node (0–100+)
       │
       └─ Auto-Freeze Pipeline ─────► riskScore ≥ 80 + 2+ flags → Auto-Frozen (24h)
                                       riskScore ≥ 60 → Manual Review Queue
                                       else → Monitoring
       │
       ▼
GraphView renders ReactFlow canvas
       │
       ├─ Nodes: Golden-angle spiral layout, colored by risk
       └─ Edges: Cyan (standard) / Red dashed (high-value/suspicious)
```

### Fraud Detection Rules

| Rule | Trigger | Risk Score Added |
|---|---|---|
| **High Volume** | Total tx volume > ₹50,000 | +20 |
| **Hub Account** | Unique connections > 10 | +30 |
| **Large Transfers** | Any single outgoing tx > ₹15,000 | +15 |
| **Cycle Detected** | Participates in circular transaction chain | +40 |

### Court Order Freeze

Clicking **Court Order Freeze** applies a global temporary freeze to all nodes with `riskScore > 50` or flagged for **High Volume** / **Cycle Detected**. Frozen nodes glow cyan on the graph. Click again to unfreeze the chain.

---

## 🖥 UI Guide

```
┌─────────────────────────────────────────────────────────────────────────┐
│  🔴 RED STRING         [Court Order Freeze] [Connect Gemini Live] [Execute Scan] │
│     CORE BANKING PORTAL                                                 │
├──────────────────┬──────────────────────────────────────────────────────┤
│  Engine Status   │                                                      │
│  ✅ Gemini Pro   │                                                      │
│                  │           INTERACTIVE TRANSACTION GRAPH              │
│  THREAT METRICS  │                                                      │
│  ─────────────── │    Nodes = Accounts     Edges = Transactions         │
│  Circular Flows  │    Red glow = High Risk  Cyan glow = Frozen          │
│  Layering Sus.   │    Red dashed edge = Suspicious high-value tx        │
│  Synthetic ID    │    Cyan edge = Normal flow                           │
│  Total Entities  │                                                      │
│                  │                            [Controls] [MiniMap]      │
└──────────────────┴──────────────────────────────────────────────────────┘
                                         [Legend: Standard / Suspicious / Risk / Frozen]
```

---

## 🚢 Deployment

### Google Cloud Run

The live instance is deployed on Cloud Run:

```
https://red-string-42360537846.us-central1.run.app/
```

**To deploy your own instance:**

1. **Build the production bundle:**
   ```bash
   npm run build
   ```

2. **Create a `Dockerfile`** in the project root:
   ```dockerfile
   FROM node:20-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist /usr/share/nginx/html
   EXPOSE 8080
   CMD ["nginx", "-g", "daemon off;"]
   ```

3. **Build and push the Docker image:**
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/red-string
   ```

4. **Deploy to Cloud Run:**
   ```bash
   gcloud run deploy red-string \
     --image gcr.io/YOUR_PROJECT_ID/red-string \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated \
     --set-env-vars VITE_GEMINI_API_KEY=your_key
   ```

### Vercel / Netlify (Alternative)

```bash
npm run build
# Upload the dist/ folder to Vercel or Netlify via their CLI or dashboard
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

Please ensure your code passes linting (`npm run lint`) before submitting.

---

## 📄 License

MIT © RED STRING Team

---

<div align="center">
  <sub>Built with ❤️ using React, ReactFlow & Gemini AI</sub>
</div>
