
export interface ProjectBHK {
  type: string;
  total: number;
  sold: number;
  available: number;
  reserved: number;
  price: string;
  area: string;
}

export interface ConstructionMilestone {
  stage: string;
  progress: number;
  status: 'Completed' | 'Ongoing' | 'Scheduled';
  date: string;
}

export interface Project {
  id: string;
  name: string;
  builder: string;
  builderLogo: string;
  location: string;
  city: string;
  pincode: string;
  reraId: string;
  status: 'New Launch' | 'Ongoing' | 'Ready to Move';
  type: 'Residential' | 'Commercial' | 'Mixed Use';
  segment: 'Luxury' | 'Affordable' | 'Premium';
  startingPrice: string;
  priceValue: number; // in Crores
  possessionDate: string;
  constructionProgress: number;
  totalTowers: number;
  totalFloors: number;
  totalUnits: number;
  projectArea: string; // in Acres
  appreciation: string;
  lastPriceUpdate: string;
  demandLevel: 'Very High' | 'High' | 'Moderate';
  mostDemandedBHK: string;
  image: string;
  images: string[];
  videoUrl?: string;
  inventory: ProjectBHK[];
  milestones: ConstructionMilestone[];
  amenities: string[];
  description: string;
  highlights: string[];
}

export const NEW_PROJECTS: Project[] = [
  {
    id: "NP-101",
    name: "Lodha World View",
    builder: "Lodha Group",
    builderLogo: "https://picsum.photos/seed/lodha/100/100",
    location: "Lower Parel",
    city: "Mumbai",
    pincode: "400011",
    reraId: "P51900008291",
    status: "Ready to Move",
    type: "Residential",
    segment: "Luxury",
    startingPrice: "₹ 12.5 Cr",
    priceValue: 12.5,
    possessionDate: "Immediate",
    constructionProgress: 100,
    totalTowers: 3,
    totalFloors: 78,
    totalUnits: 450,
    projectArea: "17 Acres",
    appreciation: "+18.2%",
    lastPriceUpdate: "2 days ago",
    demandLevel: "Very High",
    mostDemandedBHK: "4 BHK",
    image: "https://picsum.photos/seed/lodha1/1200/800",
    images: [
      "https://picsum.photos/seed/lodha1/1200/800",
      "https://picsum.photos/seed/lodha2/1200/800",
      "https://picsum.photos/seed/lodha3/1200/800"
    ],
    inventory: [
      { type: "3 BHK", total: 120, sold: 115, available: 5, reserved: 0, price: "₹ 9.5 Cr", area: "2150 sq.ft" },
      { type: "4 BHK", total: 200, sold: 185, available: 12, reserved: 3, price: "₹ 12.5 Cr", area: "2800 sq.ft" },
      { type: "5 BHK", total: 50, sold: 48, available: 2, reserved: 0, price: "₹ 18.2 Cr", area: "4200 sq.ft" }
    ],
    milestones: [
      { stage: "Excavation", progress: 100, status: "Completed", date: "Jan 2020" },
      { stage: "Plinth & Foundation", progress: 100, status: "Completed", date: "June 2020" },
      { stage: "Structure Completion", progress: 100, status: "Completed", date: "Dec 2022" },
      { stage: "Interior & Finishing", progress: 100, status: "Completed", date: "Oct 2023" }
    ],
    amenities: ["Private Pool", "Sky Lounge", "Concierge", "EV Charging", "Smart Automation"],
    description: "Lodha World View is an iconic landmark in the heart of Mumbai, offering unmatched sea views and a lifetime of luxury. Designed by international architects, it stands as a testament to engineering excellence.",
    highlights: ["Highest Residential Floor in India", "Leed Gold Certified", "Zero Traffic Ground Level"]
  },
  {
    id: "NP-102",
    name: "Ishtika Anahata",
    builder: "Ishtika Group",
    builderLogo: "https://picsum.photos/seed/ishtika/100/100",
    location: "Borivali East",
    city: "Mumbai",
    pincode: "400066",
    reraId: "P51800003582",
    status: "Ongoing",
    type: "Residential",
    segment: "Premium",
    startingPrice: "₹ 1.25 Cr",
    priceValue: 1.25,
    possessionDate: "Dec 2027",
    constructionProgress: 35,
    totalTowers: 2,
    totalFloors: 42,
    totalUnits: 280,
    projectArea: "4.5 Acres",
    appreciation: "+12.4%",
    lastPriceUpdate: "Today",
    demandLevel: "High",
    mostDemandedBHK: "3 BHK",
    image: "https://picsum.photos/seed/anahata1/1200/800",
    images: [
      "https://picsum.photos/seed/anahata1/1200/800",
      "https://picsum.photos/seed/anahata2/1200/800"
    ],
    inventory: [
      { type: "1 BHK", total: 40, sold: 32, available: 8, reserved: 0, price: "₹ 1.25 Cr", area: "450 sq.ft" },
      { type: "2 BHK", total: 140, sold: 85, available: 45, reserved: 10, price: "₹ 1.85 Cr", area: "750 sq.ft" },
      { type: "3 BHK", total: 100, sold: 45, available: 40, reserved: 15, price: "₹ 2.65 Cr", area: "1150 sq.ft" }
    ],
    milestones: [
      { stage: "Foundation", progress: 100, status: "Completed", date: "Jan 2024" },
      { stage: "Basement 2", progress: 100, status: "Completed", date: "May 2024" },
      { stage: "Tower A Slab", progress: 65, status: "Ongoing", date: "Est. Mar 2025" },
      { stage: "Finishing", progress: 0, status: "Scheduled", date: "Est. 2027" }
    ],
    amenities: ["Rooftop Garden", "Olympic Pool", "Business Center", "Day Care", "Jogging Track"],
    description: "Anahata brings the harmony of nature and urban design to Borivali. Experience large decks, automated homes, and over 40+ lifestyle amenities.",
    highlights: ["40+ Amenities", "Adjacent to National Park", "High-floor Deck Units"]
  },
  {
    id: "NP-103",
    name: "Godrej Woods",
    builder: "Godrej Properties",
    builderLogo: "https://picsum.photos/seed/godrej/100/100",
    location: "Sector 43",
    city: "Noida",
    pincode: "201301",
    reraId: "UPRERAPRJ7047",
    status: "New Launch",
    type: "Residential",
    segment: "Premium",
    startingPrice: "₹ 2.1 Cr",
    priceValue: 2.1,
    possessionDate: "June 2026",
    constructionProgress: 15,
    totalTowers: 5,
    totalFloors: 32,
    totalUnits: 650,
    projectArea: "11 Acres",
    appreciation: "+15.5%",
    lastPriceUpdate: "Yesterday",
    demandLevel: "High",
    mostDemandedBHK: "3 BHK",
    image: "https://picsum.photos/seed/woods1/1200/800",
    images: [
      "https://picsum.photos/seed/woods1/1200/800",
      "https://picsum.photos/seed/woods2/1200/800"
    ],
    inventory: [
      { type: "2 BHK", total: 150, sold: 45, available: 100, reserved: 5, price: "₹ 2.1 Cr", area: "1250 sq.ft" },
      { type: "3 BHK", total: 350, sold: 280, available: 50, reserved: 20, price: "₹ 3.4 Cr", area: "1850 sq.ft" },
      { type: "4 BHK", total: 150, sold: 140, available: 5, reserved: 5, price: "₹ 5.2 Cr", area: "2800 sq.ft" }
    ],
    milestones: [
      { stage: "Excavation", progress: 100, status: "Completed", date: "Sept 2023" },
      { stage: "Foundation", progress: 45, status: "Ongoing", date: "Est. Jan 2025" }
    ],
    amenities: ["Dense Forest Themed Park", "Clubhouse", "Sports Court", "Health Cafe"],
    description: "A unique residential project where you live in a forest-themed environment in the middle of Noida. Experience nature in every breath.",
    highlights: ["1500+ Trees", "IGBC Platinum Rated", "Gold Standard Security"]
  }
];
