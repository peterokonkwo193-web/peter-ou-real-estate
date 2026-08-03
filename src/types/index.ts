export type PropertyCategory =
  | "Luxury Homes"
  | "Apartments"
  | "Lands"
  | "Commercial Buildings"
  | "Investment Properties"
  | "Short Lets";

export type PropertyStatus = "New Listing" | "Premium" | "Hot Deal" | "Sold" | "Available";

export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  city: "Lagos" | "Owerri";
  category: PropertyCategory;
  status: PropertyStatus;
  price: number;
  priceLabel: string;
  beds: number;
  baths: number;
  size: string;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
  rating: number;
  location: string;
}

export interface LocationHighlight {
  id: string;
  name: string;
  city: "Lagos" | "Owerri";
  icon: string;
  propertyCount: number;
  coordinates: { lat: number; lng: number };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  location: string;
  span?: "row-span-2" | "col-span-2" | "";
}

export interface CategoryItem {
  id: string;
  name: PropertyCategory;
  description: string;
  icon: string;
  count: number;
  image: string;
}

export interface SearchFilters {
  location: string;
  propertyType: string;
  budget: string;
  bedrooms: string;
}
