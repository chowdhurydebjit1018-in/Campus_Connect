# Quickstart

Run these commands from the project root.

## 1) Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on the Vite default URL (usually http://localhost:5173).

## 2) Start the backend

Open a second terminal at the project root, then run:

```bash
cd backend
npm install
npm run dev
```

Backend runs on http://localhost:4000.

## 3) Optional health check

```bash
curl http://localhost:4000/api/health
```
