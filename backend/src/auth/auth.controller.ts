import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import {
  successResponse,
  errorResponse,
} from "../utils/response";

const authService = new AuthService();

export class AuthController {
  async register(
    req: Request,
    res: Response
  ) {
    try {
      const user =
        await authService.register(req.body);

      return successResponse(
        res,
        "User registered successfully",
        user,
        201
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        400
      );
    }
  }

  async login(
    req: Request,
    res: Response
  ) {
    try {
      const result =
        await authService.login(
          req.body.email,
          req.body.password
        );

      return successResponse(
        res,
        "Login successful",
        result
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        401
      );
    }
  }

  async currentUser(
    req: Request,
    res: Response
  ) {
    return successResponse(
      res,
      "Current User",
      req.user
    );
  }
}