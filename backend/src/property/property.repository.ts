import { prisma } from "../config/prisma";
import {
  CreatePropertyDto,
  UpdatePropertyDto,
} from "./property.types";

export class PropertyRepository {
  create(ownerId: string, data: CreatePropertyDto) {
    return prisma.property.create({
      data: {
        ...data,
        ownerId,
      },
      include: {
        owner: true,
        images: true,
      },
    });
  }

  findAll() {
    return prisma.property.findMany({
      include: {
        owner: true,
        images: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  findById(id: string) {
    return prisma.property.findUnique({
      where: {
        id,
      },
      include: {
        owner: true,
        images: true,
      },
    });
  }

  update(
    id: string,
    data: UpdatePropertyDto
  ) {
    return prisma.property.update({
      where: {
        id,
      },
      data,
    });
  }

  delete(id: string) {
    return prisma.property.delete({
      where: {
        id,
      },
    });
  }
}