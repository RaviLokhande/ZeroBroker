import { Router } from "express";
import { AuthController } from "./auth.controller";
import {
  registerSchema,
  loginSchema,
} from "./auth.validation";
import { validate } from "../middlewares/validate.middleware";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

const controller =
  new AuthController();

router.post(
  "/register",
  validate(registerSchema),
  controller.register.bind(controller)
);

router.post(
  "/login",
  validate(loginSchema),
  controller.login.bind(controller)
);

router.get(
  "/me",
  authenticate,
  controller.currentUser.bind(controller)
);

export default router;