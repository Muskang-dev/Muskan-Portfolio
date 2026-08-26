import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import projectRoutes from "./routes/projects.js";
import blogRoutes from "./routes/blog.js";
import contactRoutes from "./routes/contact.js";
import githubRoutes from "./routes/github.js";
import authRoutes from "./routes/auth.js";
import leetcodeRoutes from "./routes/leetcode.js";


dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// The frontend is built into ../frontend/dist and served by this same
// server, so the whole app is one deployment on one URL — no separate
// frontend host, no CORS to configure between them.
const FRONTEND_DIST = path.join(__dirname, "..", "frontend", "dist");

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/projects", projectRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/leetcode", leetcodeRoutes);

app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// Serve the built React app, and hand any non-API route to it so
// client-side routing (React Router) works on refresh/deep links.
app.use(express.static(FRONTEND_DIST));
app.get("*", (req, res) => {
  res.sendFile(path.join(FRONTEND_DIST, "index.html"));
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
});