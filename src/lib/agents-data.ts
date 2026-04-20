
export interface Expert {
  id: string;
  name: string;
  type: 'agent' | 'builder' | 'manager';
  role: string;
  experience: string;
  location: string;
  pin: string;
  image: string;
  rating: number;
  verified: boolean;
  topPerformer?: boolean;
  deals: number;
  customersHandled: number;
  specialties: string[];
  bio: string;
  email: string;
  languages: string[];
  escalated: boolean;
  attentionReason?: string;
  aiInsight?: string;
  performance: {
    sales12M: number;
    avgPrice: string;
    totalValue: string;
    successRate: number;
    timelineEfficiency: string;
  };
  stats: {
    casesHandled: number;
    dealsClosed: number;
    activeAssignments: number;
    successRate: number;
  };
  achievements: string[];
  criteriaRatings: {
    knowledge: number;
    communication: number;
    negotiation: number;
    responsiveness: number;
  };
  cases: { type: string; count: number; success: string }[];
  currentProperties: { 
    id: string; 
    title: string; 
    status: 'Active' | 'Sold' | 'In Progress'; 
    type: string;
    price: string;
    image: string;
    location: string;
  }[];
  salesInvolvement: {
    propertyId: string;
    title: string;
    image: string;
    location: string;
    role: 'Lead Handling' | 'Negotiation' | 'Closure';
    status: 'Closed' | 'In Progress';
    outcome: 'Sold' | 'Dropped' | 'Pending';
    year: string;
  }[];
  feedback: { user: string; rating: number; comment: string; sentiment: 'Positive' | 'Neutral' | 'Negative'; date: string }[];
  governance: {
    escalations: number;
    resolutionRate: string;
    avgResponseTime: string;
    status: string;
  };
}

export const AGENTS: Expert[] = [
  {
    id: "E-4421",
    name: "Siddharth Malhotra",
    type: "agent",
    role: "Individual Agent",
    experience: "12+ Years",
    location: "Bandra West, Mumbai",
    pin: "400050",
    image: "https://picsum.photos/seed/expert1/400/400",
    rating: 4.9,
    verified: true,
    topPerformer: true,
    deals: 48,
    customersHandled: 450,
    specialties: ["Luxury Resale", "Commercial Leasing"],
    aiInsight: "High success rate in luxury residential deals in South Mumbai.",
    performance: {
      sales12M: 278,
      avgPrice: "₹ 4.5 Cr",
      totalValue: "₹ 1,250 Cr",
      successRate: 96,
      timelineEfficiency: "45 Days"
    },
    criteriaRatings: {
      knowledge: 98,
      communication: 95,
      negotiation: 92,
      responsiveness: 90
    },
    bio: "Siddharth is a distinguished consultant specializing in high-ticket luxury assets in South Mumbai and Bandra. Known for zero-spam communication and a highly analytical approach.",
    email: "siddharth.m@propnavx.com",
    languages: ["English", "Hindi", "Marathi"],
    escalated: false,
    stats: { casesHandled: 480, dealsClosed: 312, activeAssignments: 24, successRate: 94 },
    achievements: ["Broker of the Year 2023 - MMR Region", "Closed deal worth ₹85Cr in Worli"],
    cases: [
      { type: "Residential", count: 210, success: "98%" },
      { type: "Commercial", count: 85, success: "92%" },
      { type: "Rental", count: 185, success: "100%" }
    ],
    currentProperties: [
      { id: "P-101", title: "Oberoi Sky City Penthouse", status: "Active", type: "Sale", price: "₹ 12.5 Cr", location: "Borivali East", image: "https://picsum.photos/seed/prop1/400/300" },
      { id: "P-102", title: "Lodha Park - World One", status: "In Progress", type: "Sale", price: "₹ 8.2 Cr", location: "Worli", image: "https://picsum.photos/seed/prop2/400/300" }
    ],
    salesInvolvement: [
      { propertyId: "P-882", title: "Piramal Aranya Unit A", location: "Byculla", image: "https://picsum.photos/seed/si1/400/300", role: "Negotiation", status: "Closed", outcome: "Sold", year: "2024" },
      { propertyId: "P-885", title: "Indiabulls Blu - Sea View", location: "Worli", image: "https://picsum.photos/seed/si2/400/300", role: "Closure", status: "Closed", outcome: "Sold", year: "2024" },
      { propertyId: "P-912", title: "Godrej Urban Park", location: "Chandivali", image: "https://picsum.photos/seed/si3/400/300", role: "Lead Handling", status: "In Progress", outcome: "Pending", year: "2024" },
      { propertyId: "P-915", title: "Lodha Belmondo Villa", location: "Pune", image: "https://picsum.photos/seed/si4/400/300", role: "Negotiation", status: "Closed", outcome: "Sold", year: "2023" },
      { propertyId: "P-918", title: "Kalpataru Radiance", location: "Goregaon", image: "https://picsum.photos/seed/si5/400/300", role: "Closure", status: "Closed", outcome: "Sold", year: "2023" }
    ],
    feedback: [
      { user: "Ananya S.", rating: 5, comment: "Extremely professional. Saved us 2 Cr.", sentiment: "Positive", date: "Oct 12, 2024" },
      { user: "Vikram K.", rating: 5, comment: "Deep market knowledge. Helped with documentation too.", sentiment: "Positive", date: "Sep 28, 2024" },
      { user: "Rahul M.", rating: 4, comment: "Good response time, very transparent deals.", sentiment: "Positive", date: "Aug 15, 2024" },
      { user: "Priya P.", rating: 5, comment: "The best in Bandra for luxury floors.", sentiment: "Positive", date: "Jul 22, 2024" }
    ],
    governance: { escalations: 2, resolutionRate: "100%", avgResponseTime: "Under 2 Hours", status: "Clean" }
  },
  {
    id: "E-4422",
    name: "Skyline Builders",
    type: "builder",
    role: "Elite Developer",
    experience: "25+ Years",
    location: "Greater Noida",
    pin: "201310",
    image: "https://picsum.photos/seed/builder1/400/400",
    rating: 4.8,
    verified: true,
    deals: 150,
    customersHandled: 2400,
    specialties: ["New Launches", "Commercial Hubs"],
    aiInsight: "Strong performance in mid-range residential townships.",
    performance: {
      sales12M: 450,
      avgPrice: "₹ 85 L",
      totalValue: "₹ 3,800 Cr",
      successRate: 88,
      timelineEfficiency: "18 Months"
    },
    criteriaRatings: {
      knowledge: 95,
      communication: 82,
      negotiation: 85,
      responsiveness: 80
    },
    bio: "Skyline Builders is a prominent developer in the MMR region, focused on sustainable urban living and smart infrastructure.",
    email: "sales@skylinebuilders.in",
    languages: ["English", "Hindi", "Gujarati"],
    escalated: true,
    attentionReason: "Pending Possession Grievance",
    stats: { casesHandled: 1200, dealsClosed: 950, activeAssignments: 45, successRate: 88 },
    achievements: ["Best Infrastructure Award 2022", "Pioneered Smart City Noida"],
    cases: [
      { type: "Residential", count: 800, success: "90%" },
      { type: "Commercial", count: 400, success: "85%" }
    ],
    currentProperties: [
      { id: "P-201", title: "Skyline Cyber City", status: "In Progress", type: "Sale", price: "₹ 1.2 Cr", location: "Noida Sector 62", image: "https://picsum.photos/seed/prop3/400/300" }
    ],
    salesInvolvement: [
      { propertyId: "P-771", title: "Grand Heritage Sector 1", location: "Greater Noida", image: "https://picsum.photos/seed/si4/400/300", role: "Closure", status: "Closed", outcome: "Sold", year: "2024" },
      { propertyId: "P-775", title: "Skyline Plaza", location: "Noida West", image: "https://picsum.photos/seed/si6/400/300", role: "Negotiation", status: "Closed", outcome: "Sold", year: "2023" }
    ],
    feedback: [
      { user: "Rahul K.", rating: 4, comment: "Great projects, delay in possession.", sentiment: "Neutral", date: "Nov 05, 2024" },
      { user: "Suresh G.", rating: 3, comment: "Build quality is good but follow-up is slow.", sentiment: "Neutral", date: "Oct 19, 2024" },
      { user: "Anita B.", rating: 5, comment: "Loved the smart city concept in Greater Noida.", sentiment: "Positive", date: "Sep 12, 2024" }
    ],
    governance: { escalations: 12, resolutionRate: "85%", avgResponseTime: "24 Hours", status: "Watchlist" }
  },
  {
    id: "E-4423",
    name: "Elite Property Mgmt",
    type: "manager",
    role: "Portfolio Manager",
    experience: "8+ Years",
    location: "Bengaluru",
    pin: "560001",
    image: "https://picsum.photos/seed/mgmt1/400/400",
    rating: 4.2,
    verified: false,
    deals: 210,
    customersHandled: 890,
    specialties: ["Rental Management", "NRIs"],
    aiInsight: "Excellent at high-yield rental portfolio management.",
    performance: {
      sales12M: 110,
      avgPrice: "₹ 65 K / mo",
      totalValue: "₹ 15 Cr / yr",
      successRate: 92,
      timelineEfficiency: "15 Days"
    },
    criteriaRatings: {
      knowledge: 85,
      communication: 90,
      negotiation: 78,
      responsiveness: 95
    },
    bio: "End-to-end management solutions for NRI landlords seeking high yield and zero-hassle operations.",
    email: "admin@elitepm.com",
    languages: ["English", "Hindi", "Punjabi"],
    escalated: false,
    stats: { casesHandled: 500, dealsClosed: 420, activeAssignments: 110, successRate: 92 },
    achievements: ["Top Startup PM 2021", "Managed 1000+ Keys"],
    cases: [
      { type: "Rental", count: 450, success: "95%" }
    ],
    currentProperties: [
      { id: "P-301", title: "Prestige Ferns Residency", status: "Active", type: "Lease", price: "₹ 45 K", location: "HSR Layout", image: "https://picsum.photos/seed/prop4/400/300" }
    ],
    salesInvolvement: [
      { propertyId: "P-661", title: "Sobha Dream Acres", location: "Panathur", image: "https://picsum.photos/seed/si5/400/300", role: "Lead Handling", status: "Closed", outcome: "Sold", year: "2024" }
    ],
    feedback: [
      { user: "Sunil V.", rating: 4, comment: "Efficient collection service.", sentiment: "Positive", date: "Dec 02, 2024" },
      { user: "Karthik R.", rating: 4, comment: "Handles maintenance well.", sentiment: "Positive", date: "Nov 20, 2024" },
      { user: "John D.", rating: 3, comment: "Slow in finding new tenants sometimes.", sentiment: "Neutral", date: "Oct 10, 2024" }
    ],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "4 Hours", status: "Clean" }
  }
];
