import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/**
 * ROUTES
 */
app.use("/ai", routes);

/**
 * HEALTH CHECK
 */
app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    service: "ai-service",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

/**
 * READINESS CHECK (used by orchestration systems)
 */
app.get("/ready", (req, res) => {
  const isReady = !!process.env.OPENAI_API_KEY && !!process.env.OPENAI_MODEL;

  if (!isReady) {
    return res.status(503).json({
      status: "NOT_READY",
      service: "ai-service",
      reason: "Missing environment variables"
    });
  }

  res.json({
    status: "READY",
    service: "ai-service"
  });
});

const PORT = Number(process.env.PORT) || 5001;

app.listen(PORT, () => {
  console.log(`AI Service Running On Port ${PORT}`);
});