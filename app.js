import express from "express";
import debugRoutes from "./routes/debugRoutes.js";
import askRoutes from "./routes/askRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());

// register route
app.use("/api/debug", debugRoutes);
app.use("/api/ask", askRoutes);
app.use("/api/auth", authRoutes);

export default app;
