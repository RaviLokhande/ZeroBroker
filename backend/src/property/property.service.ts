import { PropertyRepository } from "./property.repository";
import {
  CreatePropertyDto,
  UpdatePropertyDto,
} from "./property.types";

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

  async getAll() {
    return this.repository.findAll();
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
}