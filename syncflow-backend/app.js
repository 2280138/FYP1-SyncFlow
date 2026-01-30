const express = require("express");
const cors = require("cors");

const app = express();

/* CORS MUST COME BEFORE ROUTES */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"], // ✅ PATCH added
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);


/* -------------------- GLOBAL MIDDLEWARE -------------------- */
app.use(express.json());

/* -------------------- ROUTES -------------------- */
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const taskRoutes = require("./routes/task.routes");
const boardRoutes = require("./routes/board.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

const errorMiddleware = require("./middleware/error.middleware");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/boards", boardRoutes);
app.use("/api/dashboard", dashboardRoutes);

/* -------------------- BASE ROUTE -------------------- */
app.get("/", (req, res) => {
  res.status(200).send("🚀 SyncFlow Backend API is running");
});

/* -------------------- 404 HANDLER -------------------- */
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorMiddleware);
module.exports = app;
