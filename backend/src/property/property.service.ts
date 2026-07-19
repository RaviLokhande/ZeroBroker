import { PropertyRepository } from "./property.repository";
import {
  CreatePropertyDto,
  UpdatePropertyDto,
} from "./property.types";

import { calculateDistance } from "../utils/haversine";

export class PropertyService {
  private repository =
    new PropertyRepository();

  async create(
    ownerId: string,
    data: CreatePropertyDto
  ) {
    return this.repository.create(
      ownerId,
      data
    );
  }

async getAll(query: any) {
    return this.repository.findAll(query);
}

  async getById(id: string) {
    const property =
      await this.repository.findById(id);

    if (!property) {
      throw new Error(
        "Property not found"
      );
    }

    return property;
  }

  async update(
    id: string,
    ownerId: string,
    data: UpdatePropertyDto
  ) {
    const property =
      await this.repository.findById(id);

    if (!property) {
      throw new Error(
        "Property not found"
      );
    }

    if (property.ownerId !== ownerId) {
      throw new Error(
        "You are not authorized"
      );
    }

    return this.repository.update(
      id,
      data
    );
  }

  async delete(
    id: string,
    ownerId: string
  ) {
    const property =
      await this.repository.findById(id);

    if (!property) {
      throw new Error(
        "Property not found"
      );
    }

    if (property.ownerId !== ownerId) {
      throw new Error(
        "You are not authorized"
      );
    }

    await this.repository.delete(id);

    return;
  }
  

  async uploadImages(
  propertyId: string,
  ownerId: string,
  imagePaths: string[]
) {
  const property =
    await this.repository.findById(propertyId);

  if (!property) {
    throw new Error("Property not found");
  }

  if (property.ownerId !== ownerId) {
    throw new Error("Unauthorized");
  }

  await this.repository.addImages(
    propertyId,
    imagePaths
  );

  return this.repository.findById(propertyId);
}

async nearby(
  latitude: number,
  longitude: number,
  radius = 10
) {
  const properties =
    await this.repository.getAllCoordinates();

  const nearbyProperties =
    properties
      .map((property) => ({
        ...property,
        distance: calculateDistance(
          latitude,
          longitude,
          property.latitude!,
          property.longitude!
        ),
      }))
      .filter(
        (property) =>
          property.distance <= radius
      )
      .sort(
        (a, b) =>
          a.distance - b.distance
      );

  return nearbyProperties;
}


}