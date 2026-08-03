import type {
  CategoryItem,
  FaqItem,
  GalleryImage,
  LocationHighlight,
  Property,
  StatItem,
  Testimonial,
} from "@/types";

export const IMAGES = {
  heroMansion: "/images/hero-lekki-mansion.png",
  lekkiDuplex: "/images/property-lekki-duplex.png",
  ikoyiPenthouse: "/images/property-ikoyi-penthouse.png",
  owerriDuplex: "/images/property-owerri-duplex.png",
  logo: "/images/logo-mark.svg",
} as const;

export const properties: Property[] = [
  {
    id: "p1",
    slug: "lekki-phase-1-luxury-duplex",
    title: "4 Bed Luxury Duplex",
    location: "Lekki Phase 1, Lagos",
    city: "Lagos",
    category: "Luxury Homes",
    status: "New Listing",
    price: 450_000_000,
    priceLabel: "₦450M",
    beds: 4,
    baths: 5,
    size: "450 sqm",
    image: IMAGES.lekkiDuplex,
    gallery: [IMAGES.lekkiDuplex, IMAGES.heroMansion],
    description:
      "A meticulously finished 4-bedroom detached duplex in the heart of Lekki Phase 1, featuring a modern white facade, smart-home wiring, and a private two-car garage.",
    amenities: ["24/7 Security", "Smart Home", "BQ", "2 Car Garage", "Solar Backup"],
    featured: true,
  },
  {
    id: "p2",
    slug: "ikoyi-crown-penthouse",
    title: "The Crown Penthouse",
    location: "Ikoyi, Lagos",
    city: "Lagos",
    category: "Apartments",
    status: "Premium",
    price: 1_800_000_000,
    priceLabel: "₦1.8B",
    beds: 5,
    baths: 6,
    size: "620 sqm",
    image: IMAGES.ikoyiPenthouse,
    gallery: [IMAGES.ikoyiPenthouse],
    description:
      "A skyline-defining penthouse with panoramic views of Lagos Lagoon, an infinity pool terrace, and hotel-grade concierge services.",
    amenities: ["Infinity Pool", "Concierge", "Private Elevator", "Panoramic Views", "Wine Cellar"],
    featured: true,
  },
  {
    id: "p3",
    slug: "owerri-new-layout-residence",
    title: "Modern Family Residence",
    location: "Owerri New Layout, Imo",
    city: "Owerri",
    category: "Luxury Homes",
    status: "Hot Deal",
    price: 120_000_000,
    priceLabel: "₦120M",
    beds: 4,
    baths: 4,
    size: "380 sqm",
    image: IMAGES.owerriDuplex,
    gallery: [IMAGES.owerriDuplex],
    description:
      "A gated, contemporary duplex in Owerri's fast-growing New Layout corridor, built for families who want space, security, and clean architectural lines.",
    amenities: ["Gated Estate", "3 Car Parking", "Generator House", "Landscaped Garden"],
    featured: true,
  },
  {
    id: "p4",
    slug: "victoria-island-waterfront-apartment",
    title: "Executive Waterfront Apartment",
    location: "Victoria Island, Lagos",
    city: "Lagos",
    category: "Apartments",
    status: "Available",
    price: 620_000_000,
    priceLabel: "₦620M",
    beds: 3,
    baths: 4,
    size: "310 sqm",
    image: IMAGES.ikoyiPenthouse,
    gallery: [IMAGES.ikoyiPenthouse],
    description:
      "Full-floor waterfront apartment with wraparound balconies overlooking the Atlantic, walking distance to Eko Atlantic.",
    amenities: ["Waterfront View", "Gym & Spa", "Backup Power", "Serviced"],
  },
  {
    id: "p5",
    slug: "chevron-lekki-mansion",
    title: "Chevron Drive 5 Bed Mansion",
    location: "Chevron, Lekki, Lagos",
    city: "Lagos",
    category: "Luxury Homes",
    status: "Available",
    price: 980_000_000,
    priceLabel: "₦980M",
    beds: 5,
    baths: 6,
    size: "710 sqm",
    image: IMAGES.heroMansion,
    gallery: [IMAGES.heroMansion],
    description:
      "An editorial-grade mansion set behind private gates on Chevron Drive, with cinema room, staff quarters, and resort-style landscaping.",
    amenities: ["Private Pool", "Cinema Room", "Staff Quarters", "EV Charging"],
  },
  {
    id: "p6",
    slug: "new-owerri-commercial-plaza",
    title: "New Owerri Commercial Plaza",
    location: "New Owerri, Imo",
    city: "Owerri",
    category: "Commercial Buildings",
    status: "Available",
    price: 340_000_000,
    priceLabel: "₦340M",
    beds: 0,
    baths: 4,
    size: "900 sqm",
    image: IMAGES.owerriDuplex,
    gallery: [IMAGES.owerriDuplex],
    description:
      "A multi-unit commercial plaza on a high-traffic New Owerri corridor, zoned for retail and office use with dedicated parking.",
    amenities: ["High Traffic Frontage", "Ample Parking", "Titled Land", "Flexible Units"],
  },
];

export const categories: CategoryItem[] = [
  {
    id: "c1",
    name: "Luxury Homes",
    description: "Architect-designed duplexes and mansions in gated estates.",
    icon: "Home",
    count: 42,
    image: IMAGES.heroMansion,
  },
  {
    id: "c2",
    name: "Apartments",
    description: "Skyline penthouses and serviced waterfront apartments.",
    icon: "Building2",
    count: 65,
    image: IMAGES.ikoyiPenthouse,
  },
  {
    id: "c3",
    name: "Lands",
    description: "Titled, verified land for development or investment.",
    icon: "Map",
    count: 38,
    image: IMAGES.owerriDuplex,
  },
  {
    id: "c4",
    name: "Commercial Buildings",
    description: "Office plazas and retail spaces in high-traffic corridors.",
    icon: "Building",
    count: 21,
    image: IMAGES.owerriDuplex,
  },
  {
    id: "c5",
    name: "Investment Properties",
    description: "High-yield assets curated for portfolio diversification.",
    icon: "TrendingUp",
    count: 29,
    image: IMAGES.lekkiDuplex,
  },
  {
    id: "c6",
    name: "Short Lets",
    description: "Fully furnished short-stay homes for business and leisure.",
    icon: "KeyRound",
    count: 17,
    image: IMAGES.ikoyiPenthouse,
  },
];

export const locations: LocationHighlight[] = [
  { id: "l1", name: "Lekki", city: "Lagos", icon: "Building2", propertyCount: 58, coordinates: { lat: 6.4698, lng: 3.5852 } },
  { id: "l2", name: "Ikoyi", city: "Lagos", icon: "Landmark", propertyCount: 24, coordinates: { lat: 6.4541, lng: 3.4316 } },
  { id: "l3", name: "Victoria Island", city: "Lagos", icon: "Building", propertyCount: 19, coordinates: { lat: 6.4281, lng: 3.4219 } },
  { id: "l4", name: "Ajah", city: "Lagos", icon: "MapPinned", propertyCount: 33, coordinates: { lat: 6.4698, lng: 3.6018 } },
  { id: "l5", name: "Chevron", city: "Lagos", icon: "Trees", propertyCount: 15, coordinates: { lat: 6.4433, lng: 3.5586 } },
  { id: "l6", name: "Epe", city: "Lagos", icon: "Waves", propertyCount: 11, coordinates: { lat: 6.5832, lng: 3.9847 } },
  { id: "l7", name: "Owerri", city: "Owerri", icon: "Landmark", propertyCount: 27, coordinates: { lat: 5.4836, lng: 7.0333 } },
  { id: "l8", name: "New Owerri", city: "Owerri", icon: "Building2", propertyCount: 22, coordinates: { lat: 5.4527, lng: 7.0114 } },
];

export const stats: StatItem[] = [
  { id: "s1", label: "Happy Clients", value: 250, suffix: "+" },
  { id: "s2", label: "Properties Sold", value: 300, suffix: "+" },
  { id: "s3", label: "Completed Projects", value: 40, suffix: "+" },
  { id: "s4", label: "Years of Experience", value: 5, suffix: "+" },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Chief Nwosu",
    role: "Real Estate Investor",
    initials: "CN",
    quote:
      "Peter didn't just sell us a house; he secured our family's future. His transparency throughout the Ikoyi penthouse acquisition was truly exceptional.",
    rating: 5,
    location: "Ikoyi, Lagos",
  },
  {
    id: "t2",
    name: "Sarah Okon",
    role: "Business Owner",
    initials: "SO",
    quote:
      "Finding verified land in Owerri used to be a nightmare until we met Peter. His team handled all verification services with professional precision.",
    rating: 5,
    location: "Owerri, Imo",
  },
  {
    id: "t3",
    name: "Engr. Uche Bassey",
    role: "Diaspora Investor",
    initials: "UB",
    quote:
      "Managing a purchase from London felt risky, but the video walkthroughs, legal diligence, and weekly updates made it seamless from start to close.",
    rating: 5,
    location: "Lekki, Lagos",
  },
  {
    id: "t4",
    name: "Amaka Chukwu",
    role: "First-time Homeowner",
    initials: "AC",
    quote:
      "As a first-time buyer I had a hundred questions. Peter's team answered every one and negotiated a price I never expected in Victoria Island.",
    rating: 5,
    location: "Victoria Island, Lagos",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "f1",
    question: "How do you verify property titles and ownership?",
    answer:
      "Every listing goes through a documented due-diligence process — Certificate of Occupancy or Governor's Consent verification at the land registry, survey plan authentication, and physical site inspection — before it appears on our platform.",
  },
  {
    id: "f2",
    question: "Can I buy a property remotely if I live outside Nigeria?",
    answer:
      "Yes. We run a diaspora-friendly process with live video inspections, digital documentation review, and a vetted local legal team to represent you through closing, so you never need to be on-site to complete a purchase.",
  },
  {
    id: "f3",
    question: "Do you offer payment plans or only outright purchase?",
    answer:
      "Most off-plan and select existing properties support flexible installment plans (typically 6–24 months). Outright purchases also qualify for a negotiated discount — our consultants will walk you through what applies to a specific listing.",
  },
  {
    id: "f4",
    question: "What areas in Lagos and Owerri do you cover?",
    answer:
      "In Lagos we focus on Lekki, Ikoyi, Victoria Island, Ajah, Chevron, and Epe. In Imo State we cover Owerri Municipal and the New Owerri development corridor.",
  },
  {
    id: "f5",
    question: "How long does a typical property inspection or closing take?",
    answer:
      "Inspections can usually be scheduled within 48 hours of your request. Closing timelines vary — outright cash purchases can complete in 2–3 weeks once documentation is verified; land and off-plan units typically take longer.",
  },
  {
    id: "f6",
    question: "Are your legal and transaction fees transparent upfront?",
    answer:
      "Yes. Before you commit to any property, we provide a full cost breakdown covering agency fees, legal fees, and applicable government charges — no hidden costs at closing.",
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: IMAGES.heroMansion, alt: "Cinematic view of a luxury mansion in Lekki Phase 1", location: "Lekki Phase 1", span: "row-span-2" },
  { id: "g2", src: IMAGES.ikoyiPenthouse, alt: "Ikoyi penthouse balcony overlooking the Lagos skyline", location: "Ikoyi" },
  { id: "g3", src: IMAGES.lekkiDuplex, alt: "Modern white 4-bedroom duplex exterior in Lekki", location: "Lekki Phase 1" },
  { id: "g4", src: IMAGES.owerriDuplex, alt: "Gated modern duplex entrance in New Owerri", location: "New Owerri" },
  { id: "g5", src: IMAGES.ikoyiPenthouse, alt: "Skyline view from a luxury Ikoyi apartment", location: "Ikoyi", span: "col-span-2" },
  { id: "g6", src: IMAGES.lekkiDuplex, alt: "Driveway and facade of a Lekki luxury duplex", location: "Lekki Phase 1" },
  { id: "g7", src: IMAGES.heroMansion, alt: "Architectural detail of a Lekki estate mansion", location: "Chevron, Lekki" },
  { id: "g8", src: IMAGES.owerriDuplex, alt: "Premium gated estate in Owerri", location: "Owerri Municipal" },
];
