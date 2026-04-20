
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
  stats: {
    casesHandled: number;
    dealsClosed: number;
    activeAssignments: number;
    successRate: number;
  };
  achievements: string[];
  cases: { type: string; count: number; success: string }[];
  currentProperties: { id: string; title: string; status: string; type: string }[];
  feedback: { user: string; rating: number; comment: string; sentiment: string }[];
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
    specialties: ["Luxury Resale", "Investment Strategy", "Commercial Leasing"],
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
      { id: "P-101", title: "Oberoi Sky City Penthouse", status: "Active", type: "Sale" },
      { id: "P-102", title: "Lodha Park - World One", status: "In Progress", type: "Sale" }
    ],
    feedback: [
      { user: "Ananya S.", rating: 5, comment: "Extremely professional. Saved us 2 Cr.", sentiment: "Positive" }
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
      { id: "P-201", title: "Skyline Cyber City", status: "In Progress", type: "Sale" }
    ],
    feedback: [
      { user: "Rahul K.", rating: 4, comment: "Great projects, delay in possession.", sentiment: "Neutral" }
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
      { id: "P-301", title: "Prestige Ferns Residency", status: "Active", type: "Lease" }
    ],
    feedback: [
      { user: "Sunil V.", rating: 4, comment: "Efficient collection service.", sentiment: "Positive" }
    ],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "4 Hours", status: "Clean" }
  },
  {
    id: "E-4424",
    name: "Vikram Singhania",
    type: "agent",
    role: "Commercial Specialist",
    experience: "15+ Years",
    location: "Delhi",
    pin: "110001",
    image: "https://picsum.photos/seed/agent4/400/400",
    rating: 4.7,
    verified: true,
    deals: 85,
    customersHandled: 620,
    specialties: ["Commercial Leasing", "Office Space"],
    bio: "Specialist in Grade-A office spaces in Delhi NCR with a focus on institutional investors.",
    email: "vikram@propnavx.com",
    languages: ["English", "Hindi"],
    escalated: false,
    stats: { casesHandled: 300, dealsClosed: 210, activeAssignments: 15, successRate: 96 },
    achievements: ["Top Lease Closer 2023", "Institutional Partner Axis Bank"],
    cases: [
      { type: "Commercial", count: 280, success: "97%" }
    ],
    currentProperties: [
      { id: "P-401", title: "Cyber Hub Wing A", status: "Active", type: "Sale" }
    ],
    feedback: [
      { user: "Priya M.", rating: 5, comment: "Deep market knowledge.", sentiment: "Positive" }
    ],
    governance: { escalations: 0, resolutionRate: "100%", avgResponseTime: "Under 1 Hour", status: "Excellent" }
  },
  {
    id: "E-4425",
    name: "Priya Sharma",
    type: "agent",
    role: "Residential Expert",
    experience: "10+ Years",
    location: "Pune",
    pin: "411001",
    image: "https://picsum.photos/seed/agent5/400/400",
    rating: 4.8,
    verified: true,
    deals: 65,
    customersHandled: 540,
    specialties: ["Gated Communities", "Townships"],
    bio: "Priya has helped over 500 families find their perfect home in Pune's most secure townships.",
    email: "priya.s@propnavx.com",
    languages: ["English", "Marathi", "Hindi"],
    escalated: false,
    stats: { casesHandled: 420, dealsClosed: 350, activeAssignments: 12, successRate: 95 },
    achievements: ["Pune Excellence Award 2022"],
    cases: [{ type: "Residential", count: 400, success: "98%" }],
    currentProperties: [{ id: "P-501", title: "Amanora Gateway", status: "Active", type: "Sale" }],
    feedback: [{ user: "Amit K.", rating: 5, comment: "Seamless experience.", sentiment: "Positive" }],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "2 Hours", status: "Clean" }
  },
  {
    id: "E-4426",
    name: "Meera Reddy",
    type: "agent",
    role: "Luxury Specialist",
    experience: "14+ Years",
    location: "Hyderabad",
    pin: "500001",
    image: "https://picsum.photos/seed/agent6/400/400",
    rating: 4.9,
    verified: true,
    deals: 92,
    customersHandled: 710,
    specialties: ["Bungalows", "Luxury Plots"],
    bio: "Leading expert in high-value plot sales and bungalows in Jubilee Hills.",
    email: "meera.r@propnavx.com",
    languages: ["English", "Telugu", "Hindi"],
    escalated: false,
    stats: { casesHandled: 280, dealsClosed: 240, activeAssignments: 8, successRate: 99 },
    achievements: ["Top Revenue Earner 2023"],
    cases: [{ type: "Residential", count: 200, success: "100%" }],
    currentProperties: [{ id: "P-601", title: "Jubilee Hills Estate", status: "Active", type: "Sale" }],
    feedback: [{ user: "Suresh P.", rating: 5, comment: "Truly elite service.", sentiment: "Positive" }],
    governance: { escalations: 0, resolutionRate: "100%", avgResponseTime: "Under 1 Hour", status: "Clean" }
  },
  {
    id: "E-4427",
    name: "Arjun Mehta",
    type: "agent",
    role: "Investment Consultant",
    experience: "11+ Years",
    location: "Ahmedabad",
    pin: "380001",
    image: "https://picsum.photos/seed/agent7/400/400",
    rating: 4.6,
    verified: true,
    deals: 55,
    customersHandled: 420,
    specialties: ["Plots", "Yield Management"],
    bio: "Helping investors identify high-growth corridors in Gujarat's industrial belt.",
    email: "arjun.m@propnavx.com",
    languages: ["English", "Gujarati", "Hindi"],
    escalated: false,
    stats: { casesHandled: 310, dealsClosed: 260, activeAssignments: 22, successRate: 91 },
    achievements: ["Investment Guru 2021"],
    cases: [{ type: "Investment", count: 250, success: "90%" }],
    currentProperties: [{ id: "P-701", title: "Dholera SIR Plot", status: "Active", type: "Sale" }],
    feedback: [{ user: "Bhavin G.", rating: 4, comment: "Honest advice.", sentiment: "Positive" }],
    governance: { escalations: 1, resolutionRate: "100%", avgResponseTime: "3 Hours", status: "Clean" }
  },
  {
    id: "E-4428",
    name: "Heritage Realty",
    type: "manager",
    role: "Agency Manager",
    experience: "20+ Years",
    location: "Kolkata",
    pin: "700001",
    image: "https://picsum.photos/seed/mgmt2/400/400",
    rating: 4.5,
    verified: true,
    deals: 320,
    customersHandled: 1500,
    specialties: ["Old Property Restoration", "Rentals"],
    bio: "Specialized in managing and restoring heritage properties across South Kolkata.",
    email: "care@heritagerealty.com",
    languages: ["English", "Bengali", "Hindi"],
    escalated: false,
    stats: { casesHandled: 850, dealsClosed: 680, activeAssignments: 95, successRate: 94 },
    achievements: ["Restoration Excellence 2022"],
    cases: [{ type: "Residential", count: 600, success: "95%" }],
    currentProperties: [{ id: "P-801", title: "Ballygunge Heritage Flat", status: "Active", type: "Lease" }],
    feedback: [{ user: "Debasish B.", rating: 5, comment: "Preserving values.", sentiment: "Positive" }],
    governance: { escalations: 3, resolutionRate: "100%", avgResponseTime: "6 Hours", status: "Clean" }
  },
  {
    id: "E-4429",
    name: "Anand Builders",
    type: "builder",
    role: "Mid-Range Developer",
    experience: "15+ Years",
    location: "Chennai",
    pin: "600001",
    image: "https://picsum.photos/seed/builder2/400/400",
    rating: 4.4,
    verified: true,
    deals: 210,
    customersHandled: 1800,
    specialties: ["Budget Housing", "Ready-to-move"],
    bio: "Focusing on affordable luxury for first-time buyers in Chennai suburbs.",
    email: "contact@anandbuilders.in",
    languages: ["English", "Tamil", "Hindi"],
    escalated: false,
    stats: { casesHandled: 600, dealsClosed: 520, activeAssignments: 30, successRate: 89 },
    achievements: ["Home for All Award 2021"],
    cases: [{ type: "Residential", count: 500, success: "90%" }],
    currentProperties: [{ id: "P-901", title: "Anand Gardenia", status: "Active", type: "Sale" }],
    feedback: [{ user: "Karthik R.", rating: 4, comment: "Good quality builds.", sentiment: "Positive" }],
    governance: { escalations: 5, resolutionRate: "90%", avgResponseTime: "12 Hours", status: "Clean" }
  },
  {
    id: "E-4430",
    name: "Zora Property Mgmt",
    type: "manager",
    role: "Portfolio Manager",
    experience: "7+ Years",
    location: "Gurgaon",
    pin: "122001",
    image: "https://picsum.photos/seed/mgmt3/400/400",
    rating: 4.1,
    verified: true,
    deals: 180,
    customersHandled: 620,
    specialties: ["Co-living", "Corporate Rentals"],
    bio: "Managing premium co-living spaces for tech professionals in Cyber City.",
    email: "zora@mgmt.com",
    languages: ["English", "Hindi"],
    escalated: true,
    attentionReason: "Security Deposit Delay",
    stats: { casesHandled: 340, dealsClosed: 290, activeAssignments: 65, successRate: 85 },
    achievements: ["Startup of the Year 2022"],
    cases: [{ type: "Rental", count: 300, success: "88%" }],
    currentProperties: [{ id: "P-1001", title: "Cyber Nest Co-living", status: "Active", type: "Lease" }],
    feedback: [{ user: "Manish T.", rating: 2, comment: "Refund took 3 months.", sentiment: "Negative" }],
    governance: { escalations: 8, resolutionRate: "70%", avgResponseTime: "48 Hours", status: "Watchlist" }
  }
];
