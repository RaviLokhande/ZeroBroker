import {
  ListingType,
  PropertyType,
} from "@prisma/client";

export interface CreatePropertyDto {
  title: string;
  description?: string;

  listingType: ListingType;
  propertyType: PropertyType;

  rentAmount: number;

  city: string;
  locality: string;

  latitude?: number;
  longitude?: number;

  availableFrom?: Date;
}

export interface UpdatePropertyDto
  extends Partial<CreatePropertyDto> {}