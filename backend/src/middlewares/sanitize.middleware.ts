import { NextFunction, Request, Response } from "express";

export const sanitizeInput = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const sanitize = (value: unknown): unknown => {
    if (typeof value === "string") {
      return value.trim();
    }

    return value;
  };

  Object.keys(req.body).forEach((key) => {
    req.body[key] = sanitize(req.body[key]);
  });

  next();
};