import { prisma } from "../config/prisma";
import {
  CreatePropertyDto,
  UpdatePropertyDto,
} from "./property.types";

import { buildPropertySearch } from "../utils/search";
import { getPagination } from "../utils/pagination";
import { getSort } from "../utils/sort";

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


async findAll(query: any) {
  const {
    skip,
    take,
    currentPage,
    currentLimit,
  } = getPagination(
    query.page,
    query.limit
  );

  const where = buildPropertySearch(query);

//   where.status = "ACTIVE";
//   where.isVerified = true;

  const [properties, total] =
    await Promise.all([
      prisma.property.findMany({
        where,
        skip,
        take,
        orderBy: getSort(query.sort),
        include: {
          owner: {
            select: {
              id: true,
              name: true,
              phone: true,
            },
          },
          images: true,
        },
      }),

      prisma.property.count({
        where,
      }),
    ]);

  return {
    properties,
    pagination: {
      total,
      page: currentPage,
      limit: currentLimit,
      totalPages: Math.ceil(
        total / currentLimit
      ),
    },
  };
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

  async addImages(
  propertyId: string,
  imagePaths: string[]
) {
  return prisma.propertyImage.createMany({
    data: imagePaths.map((image, index) => ({
      propertyId,
      imageUrl: image,
      isPrimary: index === 0,
    })),
  });
}

async getAllCoordinates() {
  return prisma.property.findMany({
    where: {
      latitude: {
        not: null,
      },
      longitude: {
        not: null,
      },
    },
    include: {
      images: true,
      owner: {
        select: {
          id: true,
          name: true,
          phone: true,
        },
      },
    },
  });
}


}