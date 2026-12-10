# ZeroLoss — Digital Forensics & Cybersecurity

A terminal-themed marketing website for **ZeroLoss**, a digital forensics service for
startups and SMEs in Cambodia. Rebuilt in the same style/structure as the portfolio
project (React + Vite + Tailwind + Express + MongoDB).

## Services covered
1. Deleted File Recovery
2. File Corruption Repair
3. Malware Analysis
4. Cybersecurity Awareness Training
5. Digital Forensics & Incident Response (DFIR)

## Structure

```
Zeroloss/
├── frontend/          # React + Vite + Tailwind UI
│   ├── src/App.jsx    # all sections: home, services, pricing, about, contact
│   └── ...
├── backend/           # Express + MongoDB API (/api/contact)
│   ├── server.js
│   ├── routes/        # contact route
│   ├── controllers/   # contact controller
│   └── models/        # Message model
├── docker-compose.yml
└── _old_static/       # the previous plain HTML/CSS/JS version (kept for reference)
```

## Run locally (without Docker)

**1. Backend** (needs MongoDB running on `localhost:27017`):
```bash
cd backend
npm install
npm run dev          # http://localhost:5000
```

**2. Frontend** (new terminal):
```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

Open http://localhost:5173 — the contact form posts to the backend via the Vite proxy.

> No MongoDB? Comment out the `mongoose.connect(...)` line in `backend/server.js`
> to run the API without a database, or just run the frontend alone.

## Run with Docker
```bash
docker compose up --build
```
Then open http://localhost:5173
