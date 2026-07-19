import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import authRoutes from "./auth/auth.routes";
import propertyRoutes from "./property/property.routes";

import { sanitizeInput } from "./middlewares/sanitize.middleware";
import { errorHandler } from "./middlewares/error.middleware";

import path from "path";

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use(cookieParser());

app.use(sanitizeInput);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ZeroBroker API Running 🚀",
  });
});

app.use(
  "/api/v1/auth",
  authRoutes
);

app.use(
  "/api/v1/properties",
  propertyRoutes
);

app.use(
  "/uploads",
  express.static(
    path.join(
      process.cwd(),
      "src",
      "uploads"
    )
  )
);

app.use(errorHandler);

export default app;