import { NextFunction, Request, Response } from "express";

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(error);

  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
};