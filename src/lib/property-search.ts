import { z } from "zod";
import type { Property, PropertySearch, PropertyType } from "@/domain/types";

const propertyTypes = [
  "Apartment",
  "House",
  "Penthouse",
  "Townhouse",
  "Villa",
  "Loft",
] as const;

const numberParam = z.coerce.number().positive().optional().catch(undefined);

export const searchSchema = z.object({
  intent: z.enum(["buy", "rent"]).optional().catch(undefined),
  location: z.string().trim().optional().catch(undefined),
  minPrice: numberParam,
  maxPrice: numberParam,
  bedrooms: numberParam,
  bathrooms: numberParam,
  propertyType: z.enum(propertyTypes).optional().catch(undefined),
  minArea: numberParam,
  furnished: z.enum(["yes", "no"]).optional().catch(undefined),
  amenities: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((value) =>
      value ? (Array.isArray(value) ? value : value.split(",")) : undefined,
    ),
  sort: z
    .enum(["recommended", "price-asc", "price-desc", "area-desc"])
    .optional()
    .catch("recommended"),
  page: z.coerce.number().int().positive().optional().catch(1),
});

export function parseSearch(
  params: Record<string, string | string[] | undefined>,
): PropertySearch {
  return searchSchema.parse(params);
}

export function filterProperties(source: Property[], search: PropertySearch) {
  const query = search.location?.toLowerCase();
  const matches = source.filter((property) => {
    if (search.intent && property.intent !== search.intent) return false;
    if (
      query &&
      !`${property.city} ${property.country} ${property.title}`
        .toLowerCase()
        .includes(query)
    )
      return false;
    if (search.minPrice && property.price < search.minPrice) return false;
    if (search.maxPrice && property.price > search.maxPrice) return false;
    if (search.bedrooms && property.bedrooms < search.bedrooms) return false;
    if (search.bathrooms && property.bathrooms < search.bathrooms) return false;
    if (search.propertyType && property.propertyType !== search.propertyType)
      return false;
    if (search.minArea && property.area < search.minArea) return false;
    if (search.furnished && property.furnished !== (search.furnished === "yes"))
      return false;
    if (
      search.amenities?.length &&
      !search.amenities.every((amenity) =>
        property.amenities.some(
          (item) => item.toLowerCase() === amenity.toLowerCase(),
        ),
      )
    )
      return false;
    return true;
  });

  return [...matches].sort((a, b) => {
    switch (search.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "area-desc":
        return b.area - a.area;
      default:
        return Number(b.featured) - Number(a.featured);
    }
  });
}

export const propertyTypeOptions: PropertyType[] = [...propertyTypes];

export const amenityOptions = [
  "Balcony",
  "Terrace",
  "Parking",
  "Garden",
  "Lift",
];
