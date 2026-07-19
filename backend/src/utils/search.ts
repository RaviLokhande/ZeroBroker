export const buildPropertySearch = (
  query: any
) => {
  const where: any = {};

  if (query.city) {
    where.city = {
      contains: query.city,
      mode: "insensitive",
    };
  }

  if (query.locality) {
    where.locality = {
      contains: query.locality,
      mode: "insensitive",
    };
  }

  if (query.propertyType) {
    where.propertyType = query.propertyType;
  }

  if (query.listingType) {
    where.listingType = query.listingType;
  }

  if (query.minRent || query.maxRent) {
    where.rentAmount = {};

    if (query.minRent) {
      where.rentAmount.gte = Number(query.minRent);
    }

    if (query.maxRent) {
      where.rentAmount.lte = Number(query.maxRent);
    }
  }

  return where;
};