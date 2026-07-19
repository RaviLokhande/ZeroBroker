import { Router } from "express";
import { PropertyController } from "./property.controller";
import {
  createPropertySchema,
  updatePropertySchema,
} from "./property.validation";

import { validate } from "../middlewares/validate.middleware";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { upload } from "../config/multer";

const router = Router();

const controller = new PropertyController();

/*
==========================
Public Routes
==========================
*/

router.get(
  "/",
  controller.getAll.bind(controller)
);

// IMPORTANT:
// Always place specific routes BEFORE dynamic routes

router.get(
  "/nearby",
  controller.nearby.bind(controller)
);

router.get(
  "/:id",
  controller.getById.bind(controller)
);

/*
==========================
Protected Routes
==========================
*/

router.post(
  "/",
  authenticate,
  authorize("OWNER", "ADMIN"),
  validate(createPropertySchema),
  controller.create.bind(controller)
);

router.put(
  "/:id",
  authenticate,
  authorize("OWNER", "ADMIN"),
  validate(updatePropertySchema),
  controller.update.bind(controller)
);

router.delete(
  "/:id",
  authenticate,
  authorize("OWNER", "ADMIN"),
  controller.delete.bind(controller)
);

router.post(
  "/:id/images",
  authenticate,
  authorize("OWNER", "ADMIN"),
  upload.array("images", 10),
  controller.uploadImages.bind(controller)
);

export default router;  