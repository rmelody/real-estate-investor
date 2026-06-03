export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  yearBuilt: number;
  propertyType: "single-family" | "multi-family" | "condo" | "townhouse";
  status: "active" | "pending" | "sold";
  images: string[];
  description: string;
  features: string[];
  mlsNumber: string;
  daysOnMarket: number;
  lotSize: number;
  hoa: number | null;
  pricePerSqft: number;
  estimatedRent: number;
  estimatedCashOnCash: number;
  estimatedCapRate: number;
}

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "Charming Bungalow in Historic District",
    price: 385000,
    address: "142 Maple Avenue",
    city: "Austin",
    state: "TX",
    zip: "78701",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1850,
    yearBuilt: 1948,
    propertyType: "single-family",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    ],
    description:
      "Step into nostalgia with this beautifully maintained craftsman bungalow. Features original hardwood floors, updated kitchen with quartz countertops, and a cozy backyard perfect for entertaining. Located within walking distance to downtown dining and parks.",
    features: [
      "Hardwood Floors",
      "Updated Kitchen",
      "Detached Garage",
      "Large Backyard",
      "Historic Charm",
      "Energy Efficient Windows",
    ],
    mlsNumber: "TX-2024-88431",
    daysOnMarket: 5,
    lotSize: 5800,
    hoa: null,
    pricePerSqft: 208,
    estimatedRent: 2800,
    estimatedCashOnCash: 8.2,
    estimatedCapRate: 6.4,
  },
  {
    id: "2",
    title: "Modern Multi-Family Investment",
    price: 750000,
    address: "890 Commerce Blvd",
    city: "San Antonio",
    state: "TX",
    zip: "78205",
    bedrooms: 6,
    bathrooms: 4,
    sqft: 4200,
    yearBuilt: 2016,
    propertyType: "multi-family",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18f6b0050?w=1200&q=80",
    ],
    description:
      "Cash-flowing duplex with excellent tenant history. Both units recently renovated with modern finishes. Separate utility meters and coin-op laundry on-site. Strong rental comps in the area with potential for rent growth.",
    features: [
      "Tenant in Place",
      "Separate Meters",
      "Laundry on Site",
      "Corner Lot",
      "New Roof (2023)",
      "Security System",
    ],
    mlsNumber: "TX-2024-91204",
    daysOnMarket: 12,
    lotSize: 8500,
    hoa: null,
    pricePerSqft: 179,
    estimatedRent: 4200,
    estimatedCashOnCash: 7.8,
    estimatedCapRate: 5.9,
  },
  {
    id: "3",
    title: "Luxury Condo with Skyline Views",
    price: 520000,
    address: "2200 River Walk #PH2",
    city: "San Antonio",
    state: "TX",
    zip: "78205",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1650,
    yearBuilt: 2021,
    propertyType: "condo",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
    ],
    description:
      "Premium penthouse-level condo with floor-to-ceiling windows offering panoramic river and skyline views. Gourmet kitchen, private balcony, and exclusive access to rooftop pool and fitness center.",
    features: [
      "Floor-to-Ceiling Windows",
      "Private Balcony",
      "Rooftop Pool Access",
      "Concierge",
      "2 Car Garage",
      "Smart Home Tech",
    ],
    mlsNumber: "TX-2024-77102",
    daysOnMarket: 3,
    lotSize: 0,
    hoa: 450,
    pricePerSqft: 315,
    estimatedRent: 3200,
    estimatedCashOnCash: 5.1,
    estimatedCapRate: 4.8,
  },
  {
    id: "4",
    title: "Fixer-Upper with Great Bones",
    price: 225000,
    address: "456 Oak Street",
    city: "Dallas",
    state: "TX",
    zip: "75201",
    bedrooms: 3,
    bathrooms: 1,
    sqft: 1400,
    yearBuilt: 1965,
    propertyType: "single-family",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80",
    ],
    description:
      "Brutalist diamond in the rough. This classic Dallas bungalow needs TLC but offers incredible upside in an up-and-coming neighborhood. Original cypress siding, large lot, and detached workshop included.",
    features: [
      "Large Corner Lot",
      "Detached Workshop",
      "Original Hardwood",
      "High Ceilings",
      "Near DART Station",
      "Seller Financing Available",
    ],
    mlsNumber: "TX-2024-66389",
    daysOnMarket: 28,
    lotSize: 7500,
    hoa: null,
    pricePerSqft: 161,
    estimatedRent: 2400,
    estimatedCashOnCash: 12.4,
    estimatedCapRate: 9.1,
  },
  {
    id: "5",
    title: "New Construction Townhome",
    price: 410000,
    address: "1550 Legacy Dr #B",
    city: "Houston",
    state: "TX",
    zip: "77002",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    yearBuilt: 2024,
    propertyType: "townhouse",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18f6b0050?w=1200&q=80",
    ],
    description:
      "Brand-new townhome in the heart of Houston's vibrant Midtown. Open floor plan, chef's kitchen, and private rooftop terrace. 10-year structural warranty and HOA covers exterior maintenance.",
    features: [
      "New Construction",
      "Rooftop Terrace",
      "10-Year Warranty",
      "Open Floor Plan",
      "Chef's Kitchen",
      "Pet Friendly",
    ],
    mlsNumber: "TX-2024-99812",
    daysOnMarket: 1,
    lotSize: 2100,
    hoa: 150,
    pricePerSqft: 186,
    estimatedRent: 3000,
    estimatedCashOnCash: 6.9,
    estimatedCapRate: 5.5,
  },
  {
    id: "6",
    title: "Texas Hill Country Retreat",
    price: 695000,
    address: "Ranch Road 12 near Wimberley",
    city: "Wimberley",
    state: "TX",
    zip: "78676",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3100,
    yearBuilt: 2012,
    propertyType: "single-family",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
    ],
    description:
      "Escape to this stunning Hill Country home on 5 acres with breathtaking views. Features stone accents, wraparound porch, saltwater pool, and detached guest casita. Perfect for STR or family living.",
    features: [
      "5 Acres",
      "Saltwater Pool",
      "Guest Casita",
      "Hill Country Views",
      "Wraparound Porch",
      "Wine Cellar",
    ],
    mlsNumber: "TX-2024-77345",
    daysOnMarket: 17,
    lotSize: 217800,
    hoa: null,
    pricePerSqft: 224,
    estimatedRent: 3500,
    estimatedCashOnCash: 5.5,
    estimatedCapRate: 4.9,
  },
  {
    id: "7",
    title: "Fort Worth Historic Victorian",
    price: 475000,
    address: "112 Penn Street",
    city: "Fort Worth",
    state: "TX",
    zip: "76102",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    yearBuilt: 1898,
    propertyType: "single-family",
    status: "pending",
    images: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80",
    ],
    description:
      "Stunning Victorian masterpiece in the heart of the Near Southside. Fully restored with modern amenities while preserving original character. Stained glass, turret, and formal dining included.",
    features: [
      "Original Stained Glass",
      "Turret",
      "Formal Dining",
      "Library",
      "Wine Cellar",
      "3-Car Garage",
    ],
    mlsNumber: "TX-2024-55021",
    daysOnMarket: 45,
    lotSize: 6200,
    hoa: 75,
    pricePerSqft: 170,
    estimatedRent: 3200,
    estimatedCashOnCash: 6.7,
    estimatedCapRate: 5.5,
  },
  {
    id: "8",
    title: "Downtown Student Housing",
    price: 920000,
    address: "321 College Ave",
    city: "College Station",
    state: "TX",
    zip: "77840",
    bedrooms: 8,
    bathrooms: 5,
    sqft: 5200,
    yearBuilt: 2018,
    propertyType: "multi-family",
    status: "active",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    ],
    description:
      "High-performing student housing investment near Texas A&M. 5-bedroom units across two floors, each with private bathrooms. Property management in place with 96% occupancy rate.",
    features: [
      "96% Occupancy",
      "Individual Leases",
      "Near Campus",
      "Laundry on Site",
      "Parking for 8",
      "Property Manager",
    ],
    mlsNumber: "TX-2024-66981",
    daysOnMarket: 8,
    lotSize: 9500,
    hoa: null,
    pricePerSqft: 177,
    estimatedRent: 7500,
    estimatedCashOnCash: 7.1,
    estimatedCapRate: 5.7,
  },
];

export const mockFavorites = new Set<string>(["1", "5"]);

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
