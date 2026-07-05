import { Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "ZeroBroker API Running",
  });
});

router.get("/db-health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      success: true,
      database: "connected",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      database: "disconnected",
    });
  }
});

export default router;