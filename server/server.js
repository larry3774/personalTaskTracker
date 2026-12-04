import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

import connectDB from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://personal-task-tracker-swart.vercel.app"
  ]
}));

app.use(express.json({ limit: "10kb" }));

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed."
    });
  }
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Personal Task Tracker API is running!"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found."
  });
});

export default app;
