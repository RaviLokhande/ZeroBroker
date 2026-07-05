import { z } from "zod";

export const createPropertySchema = z.object({
  title: z.string().trim().min(5).max(100),

  description: z.string().trim().optional(),

  listingType: z.enum([
    "RENT_PROPERTY",
    "PG",
    "SHARED_ROOM",
    "FLATMATE_REQUIRED",
    "REPLACEMENT_REQUIRED",
  ]),

  propertyType: z.enum([
    "APARTMENT",
    "HOUSE",
    "VILLA",
    "ROOM",
    "PG",
    "COMMERCIAL",
  ]),

  rentAmount: z.coerce.number().positive(),

  city: z.string().trim(),

  locality: z.string().trim(),

  latitude: z.number().optional(),

  longitude: z.number().optional(),
});

export const updatePropertySchema =
  createPropertySchema.partial();