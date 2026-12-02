import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import siteRoutes from "./routes/siteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientBuild = path.resolve(__dirname, "../../client/dist");
app.use(cors(process.env.CLIENT_ORIGIN ? { origin: process.env.CLIENT_ORIGIN } : undefined));
// Portfolio images are stored as data URLs. Keep this comfortably above the
// client-side upload limit while still protecting the API from oversized input.
app.use(express.json({ limit: "12mb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api", siteRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", notFound);
app.use(express.static(clientBuild));
app.get("/{*splat}", (_req, res) => res.sendFile(path.join(clientBuild, "index.html")));
app.use(errorHandler);
export default app;
