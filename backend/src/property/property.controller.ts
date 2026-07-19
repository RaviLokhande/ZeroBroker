import { Request, Response } from "express";
import { PropertyService } from "./property.service";
import {
  successResponse,
  errorResponse,
} from "../utils/response";

const propertyService = new PropertyService();

export class PropertyController {
  async create(req: Request, res: Response) {
    try {
      const property = await propertyService.create(
        req.user!.userId,
        req.body
      );

      return successResponse(
        res,
        "Property created successfully",
        property,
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

async getAll(req: Request, res: Response) {
  try {
    const properties =
      await propertyService.getAll(
        req.query
      );

    return successResponse(
      res,
      "Properties fetched successfully",
      properties
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message
    );
  }
}
  async getById(req: Request, res: Response) {
    try {
      const propertyId = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;

      const property =
        await propertyService.getById(
          propertyId
        );

      return successResponse(
        res,
        "Property fetched successfully",
        property
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        404
      );
    }
  }

  async update(req: Request, res: Response) {
    try {
      const propertyId = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;

      const property =
        await propertyService.update(
          propertyId,
          req.user!.userId,
          req.body
        );

      return successResponse(
        res,
        "Property updated successfully",
        property
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        400
      );
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const propertyId = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;

      await propertyService.delete(
        propertyId,
        req.user!.userId
      );

      return successResponse(
        res,
        "Property deleted successfully"
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        400
      );
    }
  }



  async uploadImages(
  req: Request,
  res: Response
) {
  try {
    console.log("FILES =", req.files);

const files = req.files as Express.Multer.File[];
    const imagePaths =
      files.map(
        (file) =>
          `/uploads/properties/${file.filename}`
      );

      console.log(req.files);
    const propertyId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const property =
      await propertyService.uploadImages(
        propertyId,
        req.user!.userId,
        imagePaths
      );

    return successResponse(
      res,
      "Images uploaded successfully",
      property
    );
  } catch (error: any) {
console.error("UPLOAD ERROR:", error);

return res.status(500).json({
  success: false,
  message: error.message,
  stack: error.stack,
});
  }
}


async nearby(
  req: Request,
  res: Response
) {
  try {
    const latitude = Number(
      req.query.latitude
    );

    const longitude = Number(
      req.query.longitude
    );

    const radius = Number(
      req.query.radius || 10
    );

    const properties =
      await propertyService.nearby(
        latitude,
        longitude,
        radius
      );

    return successResponse(
      res,
      "Nearby properties fetched successfully",
      properties
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message,
      400
    );
  }
}
}