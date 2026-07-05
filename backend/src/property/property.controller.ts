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
        await propertyService.getAll();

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
}