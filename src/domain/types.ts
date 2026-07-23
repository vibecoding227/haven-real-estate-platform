export type ListingIntent = "buy" | "rent";
export type PropertyType =
  "Apartment" | "House" | "Penthouse" | "Townhouse" | "Villa" | "Loft";

export type PropertyStatus = "Available" | "Reserved" | "New";

export interface PropertyImage {
  src: string;
  alt: string;
}

export interface Property {
  id: string;
  slug: string;
  intent: ListingIntent;
  status: PropertyStatus;
  title: string;
  address: string;
  city: string;
  country: string;
  price: number;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  furnished: boolean;
  energyRating: "A+" | "A" | "B" | "C" | "D";
  amenities: string[];
  description: string;
  agentId: string;
  neighbourhoodId: string;
  images: PropertyImage[];
  featured: boolean;
  yearBuilt: number;
  mapPosition: { x: number; y: number };
  floorPlan?: { label: string; rooms: { name: string; area: number }[] };
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  role: string;
  city: string;
  languages: string[];
  bio: string;
  initials: string;
  email: string;
  phone: string;
}

export interface Neighbourhood {
  id: string;
  slug: string;
  name: string;
  city: string;
  country: string;
  tagline: string;
  description: string;
  image: string;
  averagePrice: string;
  walkability: string;
}

export interface PropertySearch {
  intent?: ListingIntent;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType?: PropertyType;
  minArea?: number;
  furnished?: "yes" | "no";
  amenities?: string[];
  sort?: "recommended" | "price-asc" | "price-desc" | "area-desc";
  page?: number;
}
