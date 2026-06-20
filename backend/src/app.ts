import express from "express";
import cors from "cors";
import helmet from "helmet";
import healthRoutes from "./routes/health.routes";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api", healthRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to ZeroBroker API",
  });
});

export default app;