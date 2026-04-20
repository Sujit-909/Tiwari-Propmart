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
    avgPriceValue: number; // Numeric value in Crores for filtering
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
  // --- AGENTS ---
  {
    id: "E-4421",
    name: "Siddharth Malhotra",
    type: "agent",
    role: "Luxury Consultant",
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
      avgPriceValue: 4.5,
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
      { propertyId: "P-915", title: "Lodha Belmondo Villa", location: "Pune", image: "https://picsum.photos/seed/si4/400/300", role: "Negotiation", status: "Closed", outcome: "Sold", year: "2023" }
    ],
    feedback: [
      { user: "Ananya S.", rating: 5, comment: "Extremely professional. Saved us 2 Cr.", sentiment: "Positive", date: "Oct 12, 2024" },
      { user: "Vikram K.", rating: 5, comment: "Deep market knowledge.", sentiment: "Positive", date: "Sep 28, 2024" }
    ],
    governance: { escalations: 2, resolutionRate: "100%", avgResponseTime: "Under 2 Hours", status: "Clean" }
  },
  {
    id: "E-4424",
    name: "Vikram Singhania",
    type: "agent",
    role: "Commercial Expert",
    experience: "15+ Years",
    location: "Worli, Mumbai",
    pin: "400018",
    image: "https://picsum.photos/seed/expert2/400/400",
    rating: 4.7,
    verified: true,
    deals: 62,
    customersHandled: 800,
    specialties: ["Commercial Buy", "Industrial Plots"],
    aiInsight: "Unmatched expertise in BKC and Worli commercial yields.",
    performance: {
      sales12M: 142,
      avgPrice: "₹ 15 Cr",
      avgPriceValue: 15,
      totalValue: "₹ 2,100 Cr",
      successRate: 91,
      timelineEfficiency: "60 Days"
    },
    criteriaRatings: {
      knowledge: 95,
      communication: 88,
      negotiation: 98,
      responsiveness: 85
    },
    bio: "Vikram handles institutional real estate and high-yield commercial assets. He is the primary consultant for several family offices in Mumbai.",
    email: "vikram.s@propnavx.com",
    languages: ["English", "Hindi", "Gujarati"],
    escalated: false,
    stats: { casesHandled: 300, dealsClosed: 210, activeAssignments: 12, successRate: 91 },
    achievements: ["Top Yield Advisor 2022", "Handled BKC Tower acquisition"],
    cases: [
      { type: "Office", count: 120, success: "94%" },
      { type: "Retail", count: 80, success: "88%" }
    ],
    currentProperties: [
      { id: "P-301", title: "Grade A Office BKC", status: "Active", type: "Sale", price: "₹ 45 Cr", location: "BKC, Mumbai", image: "https://picsum.photos/seed/prop3/400/300" }
    ],
    salesInvolvement: [
      { propertyId: "P-771", title: "Commercial Plaza", location: "Andheri", image: "https://picsum.photos/seed/si6/400/300", role: "Closure", status: "Closed", outcome: "Sold", year: "2024" }
    ],
    feedback: [
      { user: "Mehta Group", rating: 5, comment: "Master of negotiation.", sentiment: "Positive", date: "Nov 02, 2024" }
    ],
    governance: { escalations: 0, resolutionRate: "100%", avgResponseTime: "4 Hours", status: "Clean" }
  },
  {
    id: "E-4425",
    name: "Priya Sharma",
    type: "agent",
    role: "Residential Specialist",
    experience: "8+ Years",
    location: "Indiranagar, Bangalore",
    pin: "560038",
    image: "https://picsum.photos/seed/expert3/400/400",
    rating: 4.8,
    verified: true,
    topPerformer: true,
    deals: 35,
    customersHandled: 320,
    specialties: ["Luxury Penthouses", "Gated Communities"],
    aiInsight: "Top results in East Bangalore residential corridor.",
    performance: {
      sales12M: 185,
      avgPrice: "₹ 2.8 Cr",
      avgPriceValue: 2.8,
      totalValue: "₹ 510 Cr",
      successRate: 94,
      timelineEfficiency: "30 Days"
    },
    criteriaRatings: {
      knowledge: 92,
      communication: 98,
      negotiation: 88,
      responsiveness: 96
    },
    bio: "Priya specializes in modern lifestyle homes and smart apartments in Bangalore's tech corridor. Her responsiveness is rated top 1% on the platform.",
    email: "priya.s@propnavx.com",
    languages: ["English", "Kannada", "Hindi"],
    escalated: false,
    stats: { casesHandled: 250, dealsClosed: 190, activeAssignments: 18, successRate: 94 },
    achievements: ["Fastest Closer 2023", "Verified 5-Star Service Streak"],
    cases: [
      { type: "Villa", count: 45, success: "100%" },
      { type: "Apartment", count: 145, success: "92%" }
    ],
    currentProperties: [
      { id: "P-401", title: "Prestige Lakeside Unit", status: "Active", type: "Sale", price: "₹ 3.1 Cr", location: "Whitefield", image: "https://picsum.photos/seed/prop4/400/300" }
    ],
    salesInvolvement: [
      { propertyId: "P-661", title: "Sobha Dream Acres", location: "Panathur", image: "https://picsum.photos/seed/si7/400/300", role: "Lead Handling", status: "Closed", outcome: "Sold", year: "2024" }
    ],
    feedback: [
      { user: "Karthik R.", rating: 5, comment: "Always available and very honest.", sentiment: "Positive", date: "Dec 01, 2024" }
    ],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "Under 1 Hour", status: "Clean" }
  },
  {
    id: "E-4426",
    name: "Arjun Mehta",
    type: "agent",
    role: "Resale Expert",
    experience: "10+ Years",
    location: "Vasant Vihar, Delhi",
    pin: "110057",
    image: "https://picsum.photos/seed/expert4/400/400",
    rating: 4.6,
    verified: true,
    deals: 42,
    customersHandled: 280,
    specialties: ["Independent Floors", "Lutyens Zone"],
    aiInsight: "Expert in high-value independent floor transactions.",
    performance: {
      sales12M: 95,
      avgPrice: "₹ 8.5 Cr",
      avgPriceValue: 8.5,
      totalValue: "₹ 800 Cr",
      successRate: 89,
      timelineEfficiency: "55 Days"
    },
    criteriaRatings: {
      knowledge: 96,
      communication: 85,
      negotiation: 94,
      responsiveness: 80
    },
    bio: "Arjun is a legacy consultant in New Delhi, focusing on Vasant Vihar and Shanti Niketan resale markets.",
    email: "arjun.m@propnavx.com",
    languages: ["English", "Hindi", "Punjabi"],
    escalated: false,
    stats: { casesHandled: 210, dealsClosed: 145, activeAssignments: 9, successRate: 89 },
    achievements: ["Delhi South Circle Leader", "Legacy Real Estate Award"],
    cases: [
      { type: "Bungalow", count: 35, success: "88%" },
      { type: "Floor", count: 110, success: "91%" }
    ],
    currentProperties: [],
    salesInvolvement: [
      { propertyId: "P-551", title: "Modern Vasant Floor", location: "Vasant Vihar", image: "https://picsum.photos/seed/si8/400/300", role: "Negotiation", status: "Closed", outcome: "Sold", year: "2023" }
    ],
    feedback: [
      { user: "Sunil G.", rating: 4, comment: "Trustworthy for large transactions.", sentiment: "Positive", date: "Nov 15, 2024" }
    ],
    governance: { escalations: 0, resolutionRate: "N/A", avgResponseTime: "6 Hours", status: "Clean" }
  },
  {
    id: "E-4427",
    name: "Sameer Kulkarni",
    type: "agent",
    role: "Project Consultant",
    experience: "6+ Years",
    location: "Kothrud, Pune",
    pin: "411038",
    image: "https://picsum.photos/seed/expert5/400/400",
    rating: 4.5,
    verified: true,
    deals: 28,
    customersHandled: 150,
    specialties: ["Mid-range Housing", "Under Construction"],
    aiInsight: "Excellent at navigating RERA paperwork for new buyers.",
    performance: {
      sales12M: 65,
      avgPrice: "₹ 1.2 Cr",
      avgPriceValue: 1.2,
      totalValue: "₹ 78 Cr",
      successRate: 92,
      timelineEfficiency: "25 Days"
    },
    criteriaRatings: {
      knowledge: 90,
      communication: 92,
      negotiation: 80,
      responsiveness: 94
    },
    bio: "Sameer helps first-time buyers in Pune find RERA-compliant projects with transparent pricing.",
    email: "sameer.k@propnavx.com",
    languages: ["English", "Marathi", "Hindi"],
    escalated: false,
    stats: { casesHandled: 120, dealsClosed: 95, activeAssignments: 15, successRate: 92 },
    achievements: ["Rising Star Pune 2022"],
    cases: [
      { type: "New Launch", count: 85, success: "95%" }
    ],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Amit P.", rating: 5, comment: "Simplified the entire home buying process.", sentiment: "Positive", date: "Oct 20, 2024" }
    ],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "2 Hours", status: "Clean" }
  },

  // --- BUILDERS ---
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
    specialties: ["New Launches", "Townships"],
    aiInsight: "Strong performance in mid-range residential townships.",
    performance: {
      sales12M: 450,
      avgPrice: "₹ 85 L",
      avgPriceValue: 0.85,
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
    bio: "Skyline Builders is a prominent developer in the NCR region, focused on sustainable urban living and smart infrastructure.",
    email: "sales@skylinebuilders.in",
    languages: ["English", "Hindi", "Gujarati"],
    escalated: true,
    attentionReason: "Pending Possession Grievance",
    stats: { casesHandled: 1200, dealsClosed: 950, activeAssignments: 45, successRate: 88 },
    achievements: ["Best Infrastructure Award 2022", "Pioneered Smart City Noida"],
    cases: [{ type: "Residential", count: 800, success: "90%" }],
    currentProperties: [
      { id: "P-201", title: "Skyline Cyber City", status: "In Progress", type: "Sale", price: "₹ 1.2 Cr", location: "Noida Sector 62", image: "https://picsum.photos/seed/prop3/400/300" }
    ],
    salesInvolvement: [],
    feedback: [
      { user: "Rahul K.", rating: 4, comment: "Great projects, delay in possession.", sentiment: "Neutral", date: "Nov 05, 2024" }
    ],
    governance: { escalations: 12, resolutionRate: "85%", avgResponseTime: "24 Hours", status: "Watchlist" }
  },
  {
    id: "E-4428",
    name: "Prestige Group",
    type: "builder",
    role: "Grade A Developer",
    experience: "35+ Years",
    location: "Bangalore",
    pin: "560001",
    image: "https://picsum.photos/seed/builder2/400/400",
    rating: 4.9,
    verified: true,
    topPerformer: true,
    deals: 800,
    customersHandled: 15000,
    specialties: ["Luxury Penthouses", "Office Parks"],
    aiInsight: "Leader in South India's premium residential market.",
    performance: {
      sales12M: 1200,
      avgPrice: "₹ 2.5 Cr",
      avgPriceValue: 2.5,
      totalValue: "₹ 30,000 Cr",
      successRate: 98,
      timelineEfficiency: "On Time"
    },
    criteriaRatings: {
      knowledge: 99,
      communication: 90,
      negotiation: 75,
      responsiveness: 88
    },
    bio: "Prestige Group is synonymous with innovation and quality in South India. Known for landmark projects like Prestige Shantiniketan.",
    email: "contact@prestige.com",
    languages: ["English", "Kannada", "Hindi"],
    escalated: false,
    stats: { casesHandled: 5000, dealsClosed: 4800, activeAssignments: 150, successRate: 98 },
    achievements: ["Developer of the Decade", "Zero Litigation Track Record"],
    cases: [{ type: "Luxury", count: 2000, success: "99%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Suresh R.", rating: 5, comment: "Consistent quality across all projects.", sentiment: "Positive", date: "Oct 22, 2024" }
    ],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "12 Hours", status: "Clean" }
  },
  {
    id: "E-4429",
    name: "Godrej Properties",
    type: "builder",
    role: "National Developer",
    experience: "30+ Years",
    location: "Mumbai",
    pin: "400013",
    image: "https://picsum.photos/seed/builder3/400/400",
    rating: 4.7,
    verified: true,
    deals: 600,
    customersHandled: 20000,
    specialties: ["Sustainable Homes", "Integrated Townships"],
    aiInsight: "Market leader in environment-friendly residential projects.",
    performance: {
      sales12M: 950,
      avgPrice: "₹ 1.8 Cr",
      avgPriceValue: 1.8,
      totalValue: "₹ 17,000 Cr",
      successRate: 95,
      timelineEfficiency: "Pre-delivery Expert"
    },
    criteriaRatings: {
      knowledge: 97,
      communication: 95,
      negotiation: 70,
      responsiveness: 90
    },
    bio: "Part of the Godrej Group, we bring 123 years of trust and innovation to the real estate sector.",
    email: "sales@godrejproperties.com",
    languages: ["English", "Hindi", "Marathi"],
    escalated: false,
    stats: { casesHandled: 4000, dealsClosed: 3800, activeAssignments: 120, successRate: 95 },
    achievements: ["Global Sustainability Award", "India's Most Trusted Brand"],
    cases: [{ type: "Residential", count: 3500, success: "96%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Anita L.", rating: 5, comment: "Love the green spaces in Godrej woods.", sentiment: "Positive", date: "Dec 05, 2024" }
    ],
    governance: { escalations: 4, resolutionRate: "98%", avgResponseTime: "8 Hours", status: "Clean" }
  },
  {
    id: "E-4430",
    name: "DLF Ltd",
    type: "builder",
    role: "Iconic Developer",
    experience: "70+ Years",
    location: "Gurgaon",
    pin: "122002",
    image: "https://picsum.photos/seed/builder4/400/400",
    rating: 4.8,
    verified: true,
    deals: 1200,
    customersHandled: 50000,
    specialties: ["Cyber City", "Luxury Condos"],
    aiInsight: "Dominates the Gurgaon luxury and commercial corridor.",
    performance: {
      sales12M: 2100,
      avgPrice: "₹ 5 Cr",
      avgPriceValue: 5.0,
      totalValue: "₹ 45,000 Cr",
      successRate: 97,
      timelineEfficiency: "Standard"
    },
    criteriaRatings: {
      knowledge: 99,
      communication: 85,
      negotiation: 88,
      responsiveness: 82
    },
    bio: "DLF has played a pivotal role in shaping Gurgaon into a world-class business and residential destination.",
    email: "homes@dlf.in",
    languages: ["English", "Hindi"],
    escalated: false,
    stats: { casesHandled: 10000, dealsClosed: 9700, activeAssignments: 200, successRate: 97 },
    achievements: ["Builders of New Gurgaon", "Commercial Asset Excellence"],
    cases: [{ type: "Luxury", count: 5000, success: "98%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Vikram P.", rating: 5, comment: "DLF Camellias is the gold standard.", sentiment: "Positive", date: "Nov 20, 2024" }
    ],
    governance: { escalations: 8, resolutionRate: "95%", avgResponseTime: "24 Hours", status: "Clean" }
  },
  {
    id: "E-4431",
    name: "Lodha Group",
    type: "builder",
    role: "High-Rise Specialist",
    experience: "40+ Years",
    location: "Mumbai",
    pin: "400011",
    image: "https://picsum.photos/seed/builder5/400/400",
    rating: 4.6,
    verified: true,
    deals: 900,
    customersHandled: 40000,
    specialties: ["Skyscrapers", "Smart Cities"],
    aiInsight: "Largest residential developer by sales value in India.",
    performance: {
      sales12M: 3500,
      avgPrice: "₹ 2.2 Cr",
      avgPriceValue: 2.2,
      totalValue: "₹ 55,000 Cr",
      successRate: 93,
      timelineEfficiency: "Aggressive"
    },
    criteriaRatings: {
      knowledge: 98,
      communication: 80,
      negotiation: 85,
      responsiveness: 85
    },
    bio: "Lodha Group is India's largest real estate developer, known for creating the world's tallest residential tower.",
    email: "sales@lodhagroup.com",
    languages: ["English", "Hindi", "Marathi"],
    escalated: true,
    attentionReason: "Multi-party boundary dispute",
    stats: { casesHandled: 8000, dealsClosed: 7500, activeAssignments: 300, successRate: 93 },
    achievements: ["Market Leader MMR", "Innovation in Smart Cities"],
    cases: [{ type: "Residential", count: 6000, success: "94%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "John D.", rating: 3, comment: "High maintenance costs but great quality.", sentiment: "Neutral", date: "Oct 10, 2024" }
    ],
    governance: { escalations: 45, resolutionRate: "92%", avgResponseTime: "18 Hours", status: "Clean" }
  },

  // --- MANAGERS ---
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
      avgPriceValue: 0.0065,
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
    cases: [{ type: "Rental", count: 450, success: "95%" }],
    currentProperties: [
      { id: "P-301", title: "Prestige Ferns Residency", status: "Active", type: "Lease", price: "₹ 45 K", location: "HSR Layout", image: "https://picsum.photos/seed/prop4/400/300" }
    ],
    salesInvolvement: [],
    feedback: [
      { user: "Sunil V.", rating: 4, comment: "Efficient collection service.", sentiment: "Positive", date: "Dec 02, 2024" }
    ],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "4 Hours", status: "Clean" }
  },
  {
    id: "E-4432",
    name: "Nest Management",
    type: "manager",
    role: "Asset Guardian",
    experience: "10+ Years",
    location: "Baner, Pune",
    pin: "411045",
    image: "https://picsum.photos/seed/mgmt2/400/400",
    rating: 4.6,
    verified: true,
    deals: 180,
    customersHandled: 600,
    specialties: ["Tenant Screening", "Property Maintenance"],
    aiInsight: "Specializes in high-density IT hub management.",
    performance: {
      sales12M: 85,
      avgPrice: "₹ 45 K / mo",
      avgPriceValue: 0.0045,
      totalValue: "₹ 8 Cr / yr",
      successRate: 96,
      timelineEfficiency: "10 Days"
    },
    criteriaRatings: {
      knowledge: 90,
      communication: 94,
      negotiation: 85,
      responsiveness: 92
    },
    bio: "Nest focuses on the Pune West market, providing verified tenant placements for corporate professionals.",
    email: "pune@nestmgmt.in",
    languages: ["English", "Marathi", "Hindi"],
    escalated: false,
    stats: { casesHandled: 400, dealsClosed: 350, activeAssignments: 85, successRate: 96 },
    achievements: ["Best Service Provider Pune 2023"],
    cases: [{ type: "Residential", count: 320, success: "98%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Deepak T.", rating: 5, comment: "Very fast tenant turnaround.", sentiment: "Positive", date: "Nov 12, 2024" }
    ],
    governance: { escalations: 0, resolutionRate: "N/A", avgResponseTime: "2 Hours", status: "Clean" }
  },
  {
    id: "E-4433",
    name: "PropCare Hyderabad",
    type: "manager",
    role: "Full-Stack Manager",
    experience: "5+ Years",
    location: "Gachibowli, Hyderabad",
    pin: "500032",
    image: "https://picsum.photos/seed/mgmt3/400/400",
    rating: 4.4,
    verified: true,
    deals: 120,
    customersHandled: 400,
    specialties: ["Renovation", "Tax Compliance"],
    aiInsight: "Top results in Cyberabad rental yield optimization.",
    performance: {
      sales12M: 60,
      avgPrice: "₹ 55 K / mo",
      avgPriceValue: 0.0055,
      totalValue: "₹ 6 Cr / yr",
      successRate: 90,
      timelineEfficiency: "20 Days"
    },
    criteriaRatings: {
      knowledge: 88,
      communication: 85,
      negotiation: 90,
      responsiveness: 85
    },
    bio: "PropCare provides an integrated app for owners to track repairs and rent real-time.",
    email: "hello@propcarehyd.com",
    languages: ["English", "Telugu", "Hindi"],
    escalated: false,
    stats: { casesHandled: 300, dealsClosed: 240, activeAssignments: 60, successRate: 90 },
    achievements: ["Tech Innovation in Property Mgmt"],
    cases: [{ type: "IT Sector Rental", count: 180, success: "92%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Rao S.", rating: 4, comment: "Good tech, easy tracking.", sentiment: "Positive", date: "Oct 28, 2024" }
    ],
    governance: { escalations: 2, resolutionRate: "100%", avgResponseTime: "6 Hours", status: "Clean" }
  },
  {
    id: "E-4434",
    name: "RentSafe Bangalore",
    type: "manager",
    role: "Legal & Rental Concierge",
    experience: "12+ Years",
    location: "Whitefield, Bangalore",
    pin: "560066",
    image: "https://picsum.photos/seed/mgmt4/400/400",
    rating: 4.7,
    verified: true,
    deals: 320,
    customersHandled: 1200,
    specialties: ["Rental Agreements", "Dispute Resolution"],
    aiInsight: "Legacy leader in Whitefield gated community management.",
    performance: {
      sales12M: 140,
      avgPrice: "₹ 80 K / mo",
      avgPriceValue: 0.008,
      totalValue: "₹ 22 Cr / yr",
      successRate: 95,
      timelineEfficiency: "12 Days"
    },
    criteriaRatings: {
      knowledge: 96,
      communication: 92,
      negotiation: 95,
      responsiveness: 88
    },
    bio: "RentSafe is the trusted partner for owners in EPIP zone and Whitefield. We handle complex legal renewals.",
    email: "whitefield@rentsafe.com",
    languages: ["English", "Hindi", "Kannada"],
    escalated: false,
    stats: { casesHandled: 800, dealsClosed: 710, activeAssignments: 140, successRate: 95 },
    achievements: ["1000+ Agreements Signed", "Whitefield Trusted Partner"],
    cases: [{ type: "Legal/Rental", count: 500, success: "98%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Malhotra K.", rating: 5, comment: "Helped resolve a messy deposit issue.", sentiment: "Positive", date: "Sep 30, 2024" }
    ],
    governance: { escalations: 0, resolutionRate: "N/A", avgResponseTime: "Under 1 Hour", status: "Clean" }
  },
  {
    id: "E-4435",
    name: "MyHome Delhi PM",
    type: "manager",
    role: "Civil Manager",
    experience: "15+ Years",
    location: "Noida",
    pin: "201301",
    image: "https://picsum.photos/seed/mgmt5/400/400",
    rating: 4.5,
    verified: true,
    deals: 240,
    customersHandled: 1100,
    specialties: ["Deep Repairs", "Society Liason"],
    aiInsight: "Unmatched network of civil and maintenance vendors in Noida.",
    performance: {
      sales12M: 95,
      avgPrice: "₹ 35 K / mo",
      avgPriceValue: 0.0035,
      totalValue: "₹ 4 Cr / yr",
      successRate: 94,
      timelineEfficiency: "Full Service"
    },
    criteriaRatings: {
      knowledge: 94,
      communication: 82,
      negotiation: 88,
      responsiveness: 90
    },
    bio: "We manage aging properties that require significant maintenance oversight while ensuring rent inflow.",
    email: "noida@myhomepm.com",
    languages: ["English", "Hindi"],
    escalated: false,
    stats: { casesHandled: 600, dealsClosed: 520, activeAssignments: 95, successRate: 94 },
    achievements: ["Maintenance Specialist Award 2021"],
    cases: [{ type: "Civil/Management", count: 400, success: "94%" }],
    currentProperties: [],
    salesInvolvement: [],
    feedback: [
      { user: "Grover P.", rating: 4, comment: "Solid on the ground work.", sentiment: "Positive", date: "Aug 12, 2024" }
    ],
    governance: { escalations: 3, resolutionRate: "100%", avgResponseTime: "12 Hours", status: "Clean" }
  }
];
