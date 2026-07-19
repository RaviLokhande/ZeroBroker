import { Prisma } from "@prisma/client";

export const getSort = (
  sort?: string
) => {
  const sortOrder: Prisma.PropertyOrderByWithRelationInput | undefined =
    (() => {
      switch (sort) {
        case "rentLow":
          return {
            rentAmount: "asc",
          };

        case "rentHigh":
          return {
            rentAmount: "desc",
          };

        case "oldest":
          return {
            createdAt: "asc",
          };

        default:
          return {
            createdAt: "desc",
          };
      }
    })();

  return sortOrder;
};