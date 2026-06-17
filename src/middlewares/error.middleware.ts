import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/appError";

interface PrismaError extends Error {
  code?: string;
}

export function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message
    });
  }

  if (error instanceof ZodError) {
    const errors = error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message
    }));

    return res.status(400).json({
      message: "Validation error",
      errors
    });
  }

  const prismaError = error as PrismaError;

  if (prismaError.code === "P2002") {
    return res.status(409).json({
      message: "Unique constraint violation"
    });
  }

  if (prismaError.code === "P2025") {
    return res.status(404).json({
      message: "Record not found"
    });
  }

  console.error(error);

  return res.status(500).json({
    message: "Internal server error"
  });
}