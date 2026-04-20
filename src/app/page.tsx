
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Search, 
  ShieldCheck, 
  MapPin, 
  CircleDollarSign,
  Sparkles,
  Building2,
  CheckCircle,
  BadgeCheck,
  TrendingUp,
  ArrowRight,
  Zap,
  Globe,
  Brain,
  Target,
  Mic,
  Headphones,
  Map as MapIcon,
  Home,
  User,
  Users,
  Check,
  Mail, 
  Phone, 
  Clock, 
  FileText, 
  LineChart, 
  CheckCircle2, 
  Facebook, 
  Instagram, 
  Youtube, 
  MessageCircle, 
  Maximize, 
  Star, 
  Eye, 
  Video, 
  Timer, 
  Heart, 
  Calculator, 
  LayoutGrid, 
  StretchHorizontal, 
  DownloadCloud, 
  Trees, 
  Layers, 
  Award, 
  ShieldAlert, 
  Flame, 
  Activity, 
  History, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  Unlock, 
  AlertTriangle 
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';
import HeroCarousel from '@/components/layout/HeroCarousel';
import { cn } from '@/lib/utils';

const QUICK_FILTERS = [
  { label: "Under ₹50L", icon: CircleDollarSign },
  { label: "Ready to Move", icon: CheckCircle },
  { label: "RERA Approved", icon: ShieldCheck },
  { label: "Verified Only", icon: BadgeCheck },
  { label: "No Brokerage", icon: Sparkles }
];

const NEARBY_OPTIONS = [
  { id: 'station', label: 'Near by Station' },
  { id: 'airport', label: 'Near by Airport' },
  { id: 'mall', label: 'Near by Mall' },
  { id: 'hospital', label: 'Nearby Hospital' },
  { id: 'school', label: 'Near by School' }
];

const RECOMMENDED_PROPERTIES = [
  {
    id: "p1",
    name: "Lodha World View",
    type: "Apartment",
    config: "3 BHK + Study",
    status: "Ready to Move",
    address: "Lower Parel, Mumbai",
    landmarks: "2 mins from Metro, 5 mins from E-Express",
    demand: "High",
    price: "₹ 12.5 Cr onwards",
    priceSqFt: "₹ 48k/sq.ft",
    emi: "₹ 8.5L/mo",
    deal: "Best Price",
    verified: true,
    rera: "Registered",
    rating: 4.9,
    amenities: ["Pool", "Gym", "Elevator"],
    usp: "Sea View, Ultra-Luxury",
    image: "https://picsum.photos/seed/rec1/800/600",
    video: true,
    aiReason: "Matches your preference for high-floor sea views.",
    viewsToday: 142,
    unitsLeft: 3,
    premium: true,
    addedBy: "Developer",
    addedDaysAgo: 2
  },
  {
    id: "p2",
    name: "Godrej Urban Park",
    type: "Apartment",
    config: "2 BHK",
    status: "Under Construction",
    address: "Chandivali, Mumbai",
    landmarks: "10 mins from Airport, 2 mins from Metro",
    demand: "Emerging",
    price: "₹ 1.85 Cr onwards",
    priceSqFt: "₹ 18k/sq.ft",
    emi: "₹ 1.2L/mo",
    deal: "Price Drop",
    verified: true,
    rera: "Registered",
    rating: 4.7,
    amenities: ["Park", "Kids Play Area", "Security"],
    usp: "Gated Community, Smart Homes",
    image: "https://picsum.photos/seed/rec2/800/600",
    video: false,
    aiReason: "Matches your search for smart-homes in Mumbai.",
    viewsToday: 85,
    unitsLeft: 12,
    premium: false,
    addedBy: "Agent Siddharth",
    addedDaysAgo: 5
  }
];

const RECOMMENDED_PROJECTS = [
  {
    id: "proj1",
    name: "Oberoi Sky City",
    builder: "Oberoi Realty",
    exp: "40+ Years",
    type: "Residential",
    configs: "2, 3, 4 BHK",
    status: "Under Construction",
    locality: "Borivali East, Mumbai",
    connectivity: "Direct WEH Access, Metro Station",
    growthTag: "Investment Hotspot",
    priceStart: "₹ 3.1 Cr",
    priceRange: "₹ 3.1 - 7.5 Cr",
    trend: "Rising",
    roi: "8.2%",
    riskScore: 2,
    rera: "Registered",
    landArea: "25 Acres",
    towers: "10 Towers",
    possession: "Dec 2026",
    amenities: ["Clubhouse", "Olympics-size Pool", "Smart Security"],
    aiReason: "Highest builder reputation in micro-market with consistent delivery record.",
    shortlistedBy: 850,
    bookedThisWeek: 14,
    image: "https://picsum.photos/seed/proj1/800/600",
    premium: true,
    addedBy: "Developer Sales",
    addedDaysAgo: 1,
    contact: { phone: "+91 98XXX X8421", email: "sales@oberoirealty.com" },
    units: [
      { bhk: "2 BHK", area: "1050 sq.ft", price: "₹ 3.1 Cr", status: "Available" },
      { bhk: "3 BHK", area: "1450 sq.ft", price: "₹ 4.5 Cr", status: "Limited" },
      { bhk: "4 BHK", area: "2100 sq.ft", price: "₹ 6.8 Cr", status: "Available" }
    ]
  },
  {
    id: "proj2",
    name: "Prestige City",
    builder: "Prestige Group",
    exp: "35+ Years",
    type: "Mixed-use",
    configs: "Apartments, Villas, Retail",
    status: "New Launch",
    locality: "Mulund West, Mumbai",
    connectivity: "Close to LBS Marg, Upcoming Metro",
    growthTag: "High Growth",
    priceStart: "₹ 1.6 Cr",
    priceRange: "₹ 1.6 - 4.2 Cr",
    trend: "Opportunity Buy",
    roi: "7.5%",
    riskScore: 4,
    rera: "Registered",
    landArea: "32 Acres",
    towers: "6 Phases",
    possession: "June 2028",
    amenities: ["Shopping Mall", "Hospital", "School"],
    aiReason: "Trending township concept in your searched area with high future appreciation.",
    shortlistedBy: 1200,
    bookedThisWeek: 25,
    image: "https://picsum.photos/seed/proj2/800/600",
    premium: false,
    addedBy: "Channel Partner",
    addedDaysAgo: 4,
    contact: { phone: "+91 88XXX X1245", email: "mulund.sales@prestige.com" },
    units: [
      { bhk: "1 BHK", area: "650 sq.ft", price: "₹ 1.6 Cr", status: "Fast Selling" },
      { bhk: "2 BHK", area: "950 sq.ft", price: "₹ 2.4 Cr", status: "Available" },
      { bhk: "3 BHK", area: "1350 sq.ft", price: "₹ 3.8 Cr", status: "Available" }
    ]
  }
];

const GOVERNMENT_PROJECTS = [
  {
    id: "gov1",
    name: "Yeida Smart City Phase II",
    authority: "Yamuna Expressway Authority",
    type: "Smart City / Township",
    scheme: "MIG / HIG Housing 2024",
    location: "Sector 18, Yamuna Expressway",
    impact: "Urban Expansion Zone",
    connectivity: "Adj. Jewar Airport & Film City",
    price: "₹ 35L - 85L (Govt Rates)",
    eligibility: "General / MIG",
    possession: "Dec 2027",
    rera: "Registered",
    compliance: "100% Govt Backed",
    transparencyScore: "9.8/10",
    aiReason: "Strategic entry point near India's largest upcoming airport hub.",
    image: "https://picsum.photos/seed/gov1/800/600",
    addedBy: "Authority Portal",
    addedDaysAgo: 10
  },
  {
    id: "gov2",
    name: "MHADA Parel Redevelopment",
    authority: "MHADA",
    type: "Residential Redevelopment",
    scheme: "Affordable Luxury Scheme",
    location: "Parel, South Mumbai",
    impact: "Core Urban Renewal",
    connectivity: "Central & Harbor Rail Connectivity",
    price: "₹ 1.2 Cr - 2.5 Cr",
    eligibility: "General Public Lottery",
    possession: "Ready to Move (Limited)",
    rera: "Completed",
    compliance: "Authority Approved",
    transparencyScore: "9.5/10",
    aiReason: "Rare opportunity to own government-assured title in South Mumbai.",
    image: "https://picsum.photos/seed/gov2/800/600",
    addedBy: "Housing Board",
    addedDaysAgo: 15
  }
];

const HIGH_DEMAND_PROJECTS = [
  {
    id: "hd1",
    name: "Piramal Aranya",
    developer: "Piramal Realty",
    type: "Ultra-Luxury Residential",
    locality: "Byculla, South Mumbai",
    configs: "2, 3, 4 BHK",
    viewsThisWeek: "4,250+",
    bookedThisWeek: 28,
    popularity: "Very High",
    startingPrice: "₹ 4.5 Cr",
    trend: "Fast Selling",
    aiReason: "High demand driven by unique botanical garden views and price stability.",
    image: "https://picsum.photos/seed/hd1/800/600",
    addedBy: "Lead Manager",
    addedDaysAgo: 3
  },
  {
    id: "hd2",
    name: "Kalpataru Vivant",
    developer: "Kalpataru Group",
    type: "Modern Residential",
    locality: "JVLR, Andheri East",
    configs: "1, 2, 3 BHK",
    viewsThisWeek: "3,100+",
    bookedThisWeek: 42,
    popularity: "Trending Now",
    startingPrice: "₹ 1.45 Cr",
    trend: "Rising",
    aiReason: "JVLR connectivity and lifestyle amenities attracting corporate professionals.",
    image: "https://picsum.photos/seed/hd2/800/600",
    addedBy: "Exclusive Agent",
    addedDaysAgo: 2
  }
];

const READY_TO_MOVE = [
  {
    id: "rtm1",
    name: "Rustomjee Elements",
    type: "Luxury Gated Community",
    locality: "Upper Juhu, Mumbai",
    config: "3 BHK Premium",
    price: "₹ 8.2 Cr (All-in)",
    priceSqFt: "₹ 38,500",
    status: "OC Received",
    possession: "Immediate",
    furnishing: "Semi-furnished",
    liveability: "9.4/10",
    unitsLeft: 4,
    aiReason: "No construction risk. Ready for immediate rental yield of ₹2.5L/mo.",
    image: "https://picsum.photos/seed/rtm1/800/600",
    addedBy: "Owner",
    addedDaysAgo: 6
  },
  {
    id: "rtm2",
    name: "Lodha Belmondo",
    type: "Resort Living",
    locality: "Mumbai-Pune Expressway",
    config: "4 BHK Villa",
    price: "₹ 4.8 Cr",
    priceSqFt: "₹ 12,000",
    status: "Full Occupancy",
    possession: "Immediate",
    furnishing: "Fully-furnished",
    liveability: "9.8/10",
    unitsLeft: 2,
    aiReason: "Recently viewed by 15 buyers. High holiday home demand.",
    image: "https://picsum.photos/seed/rtm2/800/600",
    addedBy: "Developer Direct",
    addedDaysAgo: 3
  }
];

const LOCALITY_INTELLIGENCE = {
  name: "Bandra West",
  demandLevel: "Very High",
  trend: "Buyer's Market Shift",
  avgPrice: "₹ 55,400 / sq.ft",
  movement: "+8.2% (Last 12m)",
  yield: "3.5% - 4.2%",
  popularType: "3 BHK Apartments",
  searches: "45,000+ in last 7 days",
  shortlisted: "1,240 nearby",
  infrastructure: ["Metro Line 2B", "Coastal Road Phase 1", "E-Express Upgrade"],
  stage: "Developed / Premium",
  aiInsight: "Strategic hold for long-term appreciation; rental demand remains highest in MMR."
};

const RECOMMENDED_PLOTS = [
  {
    id: "plot1",
    name: "Yeida Express City",
    type: "Residential Plot",
    size: "1000 - 3000 sq.ft",
    status: "Ready for Registration",
    area: "Yamuna Expressway, NCR",
    nearby: "Jewar Airport, Film City",
    connectivity: "9.2/10",
    growthTag: "Early Investment Zone",
    priceSqFt: "₹ 4,500",
    totalPrice: "₹ 45L onwards",
    trend: "Appreciating",
    loan: "Yes",
    legal: "Local Authority Approved",
    title: "Clear Title",
    encumbrance: "Clear",
    highlights: "Gated Community, 30ft Internal Roads",
    infra: "Electricity, Drainage, Water",
    aiReason: "High appreciation corridor near upcoming international infrastructure.",
    urgency: "Only 8 plots left",
    demand: "High Demand",
    image: "https://picsum.photos/seed/plot1/800/600",
    addedBy: "Gated Hub",
    addedDaysAgo: 8
  },
  {
    id: "plot2",
    name: "Godrej Woods Plots",
    type: "NA Land",
    size: "1500 - 5000 sq.ft",
    status: "Gated Layout",
    area: "Khalapur, Mumbai Outskirts",
    nearby: "Trans-Harbour Link, SEZ",
    connectivity: "8.5/10",
    growthTag: "Emerging Corridor",
    priceSqFt: "₹ 2,800",
    totalPrice: "₹ 42L onwards",
    trend: "Hot Deal",
    loan: "Yes",
    legal: "RERA Registered",
    title: "Clear Title",
    encumbrance: "Clear",
    highlights: "Forest Theme, Resort Style",
    infra: "Full Infrastructure Ready",
    aiReason: "Fits your investment pattern of gated community plots with branded trust.",
    urgency: "New Phase Launched",
    demand: "Trending",
    image: "https://picsum.photos/seed/plot2/800/600",
    addedBy: "Land Expert",
    addedDaysAgo: 4
  }
];

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([20, 500]);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isAdvisorDialogOpen, setIsAdvisorDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'compact' | 'detailed'>('compact');
  const [expandedProjects, setExpandedProjects] = useState<string[]>([]);
  const [revealedContacts, setRevealedContacts] = useState<string[]>([]);

  const formatPrice = (val: number) => {
    if (val >= 100) return `${(val / 100).toFixed(1)} Cr`;
    return `${val} L`;
  };

  const handleMicClick = () => {
    toast({ title: "Voice Search", description: "Listening for your property requirements..." });
  };

  const handleLocateClick = () => {
    toast({ title: "Hyperlocal Search", description: "Detecting your current location..." });
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A PropNavX expert will contact you shortly.",
    });
    setIsAdvisorDialogOpen(false);
  };

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleProjectExpansion = (id: string) => {
    setExpandedProjects(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const revealContact = (id: string) => {
    setRevealedContacts(prev => [...prev, id]);
    toast({ title: "Contact Unlocked", description: "Verified contact details are now visible." });
  };

  const getRiskColor = (score: number) => {
    if (score <= 3) return 'bg-emerald-500';
    if (score <= 6) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO & SEARCH SECTION */}
        <section className="relative w-full bg-background">
          <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative">
            <HeroCarousel />
          </div>

          {/* FLOATING SEARCH CONSOLE */}
          <div className="container relative z-40 mt-2 md:mt-4 px-4 pb-12">
            <div className="max-w-5xl mx-auto">
              <Card className="bg-white/95 backdrop-blur-xl rounded-[1.25rem] md:rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden">
                <div className="bg-white/50 border-b px-4 flex items-center justify-between">
                  <Tabs defaultValue="buy" className="w-auto" onValueChange={setActiveIntent}>
                    <TabsList className="bg-transparent p-0 h-8 md:h-9 gap-3 md:gap-6 justify-start overflow-x-auto no-scrollbar">
                      {['buy', 'rent', 'commercial', 'new-projects', 'yeida'].map((tab) => (
                        <TabsTrigger 
                          key={tab}
                          value={tab} 
                          className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 font-black capitalize text-[9px] md:text-[10px] tracking-widest transition-all text-slate-400 data-[state=active]:text-slate-900 shrink-0 uppercase"
                        >
                          {tab === 'yeida' ? (
                            <div className="flex items-center gap-1">
                              YEIDA <Badge className="bg-accent text-white h-3.5 px-1 text-[7px] border-none font-black tracking-tighter">HOT</Badge>
                            </div>
                          ) : tab.replace('-', ' ')}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>

                  <div className="hidden md:flex items-center gap-3">
                    <Link href="/post" className="flex items-center">
                      <Badge className="bg-emerald-50 text-emerald-700 border-none px-2 py-0.5 text-[8px] font-black uppercase tracking-tighter hover:bg-emerald-100 transition-colors shadow-sm">
                        Free Property Post
                      </Badge>
                    </Link>
                    <div className="h-3 w-[1px] bg-slate-200" />
                    <Link href="/services">
                      <span className="text-[8px] font-black uppercase text-slate-400 hover:text-primary tracking-widest transition-colors cursor-pointer">
                        Choose Service Plan
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="p-3 md:p-4 space-y-2.5">
                  <div className="flex flex-col lg:flex-row items-stretch lg:items-end lg:justify-between gap-2">
                    <div className="lg:w-64 space-y-1">
                      <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Primary Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-3.5 h-3.5" />
                        <Input 
                          placeholder="Location..." 
                          className="h-10 md:h-11 pl-9 pr-14 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-[11px] md:text-xs shadow-none focus:bg-white focus:ring-1 transition-all" 
                        />
                        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center">
                          <button onClick={handleMicClick} className="text-slate-400 hover:text-primary transition-colors p-1">
                            <Mic className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={handleLocateClick} className="text-slate-400 hover:text-primary transition-colors p-1">
                            <Target className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 lg:w-28">
                      <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Type</Label>
                      <Select defaultValue="apartment">
                        <SelectTrigger className="h-10 md:h-11 rounded-xl border-slate-100 bg-slate-50/50 font-black text-[9px] px-2.5 uppercase">
                          <div className="flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-primary" />
                            <SelectValue placeholder="Type" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="apartment" className="text-xs font-bold">Apartment</SelectItem>
                          <SelectItem value="villa" className="text-xs font-bold">Luxury Villa</SelectItem>
                          <SelectItem value="independent_house" className="text-xs font-bold">House</SelectItem>
                          <SelectItem value="plot" className="text-xs font-bold">Plot</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1 lg:w-48">
                      <div className="flex justify-between items-center px-1">
                        <Label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Budget</Label>
                        <span className="text-[9px] font-black text-primary bg-primary/5 px-1 rounded-sm">
                          {formatPrice(budgetRange[0])}-{formatPrice(budgetRange[1])}
                        </span>
                      </div>
                      <div className="h-10 md:h-11 flex items-center px-2">
                        <Slider value={budgetRange} min={0} max={1000} step={5} onValueChange={setBudgetRange} className="cursor-pointer" />
                      </div>
                    </div>

                    <div className="space-y-1 lg:w-28">
                      <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Bedrooms</Label>
                      <Select defaultValue="any">
                        <SelectTrigger className="h-10 md:h-11 rounded-xl border-slate-100 bg-slate-50/50 font-black text-[9px] px-2.5 uppercase">
                          <div className="flex items-center gap-1.5">
                            <Home className="w-3.5 h-3.5 text-primary" />
                            <SelectValue placeholder="BHK" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="any" className="text-xs font-bold">Any BHK</SelectItem>
                          <SelectItem value="1" className="text-xs font-bold">1 BHK</SelectItem>
                          <SelectItem value="2" className="text-xs font-bold">2 BHK</SelectItem>
                          <SelectItem value="3" className="text-xs font-bold">3 BHK</SelectItem>
                          <SelectItem value="4" className="text-xs font-bold">4 BHK</SelectItem>
                          <SelectItem value="5" className="text-xs font-bold">5+ BHK</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="h-10 md:h-11 w-full lg:w-28 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] shadow-lg shadow-primary/10 flex gap-1.5 group shrink-0">
                      <Search className="w-3 h-3" /> Search
                    </Button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1.5 pt-2 border-t border-slate-50 justify-between">
                    <div className="flex items-center gap-1.5 overflow-hidden flex-1">
                      <span className="text-[9px] font-black uppercase text-slate-300 tracking-[0.15em] shrink-0">QUICK:</span>
                      <div className="flex items-center gap-1 overflow-x-auto pb-0.5 no-scrollbar px-1">
                        {QUICK_FILTERS.map((filter) => (
                          <button key={filter.label} className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-50 bg-white hover:border-primary/20 hover:bg-primary/5 transition-all group shrink-0 shadow-sm">
                            <filter.icon className="w-2.5 h-2.5 text-slate-400 group-hover:text-primary transition-colors" />
                            <span className="text-[8px] font-black text-slate-500 group-hover:text-slate-900 tracking-tighter whitespace-nowrap uppercase">{filter.label}</span>
                          </button>
                        ))}

                        <Popover>
                          <PopoverTrigger asChild>
                            <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-50 bg-white hover:border-primary/20 hover:bg-primary/5 transition-all group shrink-0 shadow-sm">
                              <MapIcon className="w-2.5 h-2.5 text-slate-400 group-hover:text-primary transition-colors" />
                              <span className="text-[8px] font-black text-slate-500 group-hover:text-slate-900 tracking-tighter whitespace-nowrap uppercase">
                                {selectedNearby.length > 0 ? `Nearby (${selectedNearby.length})` : 'Nearby Landmarks'}
                              </span>
                            </button>
                          </PopoverTrigger>
                          <PopoverContent className="w-56 p-3 rounded-xl border-slate-100 shadow-2xl" align="start">
                            <div className="space-y-2.5">
                              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1"> Landmark Proximity</p>
                              {NEARBY_OPTIONS.map((option) => (
                                <div key={option.id} className="flex items-center space-x-2.5">
                                  <Checkbox 
                                    id={option.id} 
                                    checked={selectedNearby.includes(option.id)}
                                    onCheckedChange={() => toggleNearby(option.id)}
                                    className="h-3.5 w-3.5 rounded-sm border-slate-200"
                                  />
                                  <label 
                                    htmlFor={option.id}
                                    className="text-[10px] font-bold text-slate-600 cursor-pointer select-none uppercase tracking-tight"
                                  >
                                    {option.label}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-auto pt-2 sm:pt-0">
                      <button 
                        onClick={() => setIsAdvisorDialogOpen(true)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-primary/10 bg-primary/5 hover:border-primary/20 hover:bg-primary/10 transition-all group shrink-0 shadow-sm"
                      >
                        <Headphones className="w-2.5 h-2.5 text-primary" />
                        <span className="text-[8px] font-black text-primary tracking-tighter whitespace-nowrap uppercase">Talk to Advisor</span>
                      </button>
                      
                      <Link href="/services">
                        <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-accent/10 bg-accent/5 hover:border-accent/20 hover:bg-accent/10 transition-all group shrink-0 shadow-sm">
                          <Globe className="w-2.5 h-2.5 text-accent" />
                          <span className="text-[8px] font-black text-accent tracking-tighter whitespace-nowrap uppercase">Explore Ecosystem</span>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* DISCOVERY HUB */}
        <section className="py-16 bg-slate-50/50 space-y-24">
          {/* VIEW MODE TOGGLE */}
          <div className="container px-4 flex justify-end">
            <div className="bg-white p-1.5 rounded-2xl flex border border-slate-200 shadow-sm">
              <Button 
                variant={viewMode === 'compact' ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setViewMode('compact')}
                className={`h-9 px-4 rounded-xl font-bold gap-2 text-[10px] uppercase tracking-widest ${viewMode === 'compact' ? 'bg-slate-100 shadow-sm' : 'text-slate-500'}`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> Compact
              </Button>
              <Button 
                variant={viewMode === 'detailed' ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setViewMode('detailed')}
                className={`h-9 px-4 rounded-xl font-bold gap-2 text-[10px] uppercase tracking-widest ${viewMode === 'detailed' ? 'bg-slate-100 shadow-sm' : 'text-slate-500'}`}
              >
                <StretchHorizontal className="w-3.5 h-3.5" /> Detailed
              </Button>
            </div>
          </div>

          {/* 1. RECOMMENDED PROPERTIES */}
          <div className="container px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
                  Personalized Units
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                  Recommended <span className="text-primary">Properties</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl">Curated units tailored to your behavior and recent searches.</p>
              </div>
              <Link href="/search">
                <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12">
                   Explore Units <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-8">
              <div className="flex w-max gap-8 px-1">
                {RECOMMENDED_PROPERTIES.map((prop) => (
                  <Card 
                    key={prop.id} 
                    className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white group/card ${
                      viewMode === 'compact' ? 'w-[310px]' : 'w-[420px]'
                    } ${prop.premium ? 'ring-2 ring-primary/20' : ''}`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'h-48' : 'h-64'}`}>
                      <Image src={prop.image} fill alt={prop.name} className="object-cover group-hover/card:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                         <Badge className="bg-white/95 backdrop-blur-md text-primary border-none px-3 py-1 rounded-full font-black shadow-lg text-[9px] uppercase tracking-wider">
                            <Sparkles className="w-2.5 h-2.5 mr-1" /> AI Match
                         </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                         <Badge className="bg-emerald-500 text-white border-none px-3 py-1 rounded-lg font-black text-[9px] uppercase shadow-lg">
                            {prop.deal}
                         </Badge>
                      </div>
                    </div>

                    <CardContent className={`p-6 space-y-4 ${viewMode === 'compact' ? 'space-y-3' : 'space-y-6'}`}>
                      <div>
                        <div className="flex items-center gap-1.5 text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                          <User className="w-2.5 h-2.5" /> Added by {prop.addedBy} • <Clock className="w-2.5 h-2.5" /> {prop.addedDaysAgo} days ago
                        </div>
                        <div className="flex justify-between items-start mb-1.5">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5 text-[8px] font-black text-emerald-600 uppercase tracking-widest">
                              <ShieldCheck className="w-3 h-3" /> Verified • RERA {prop.rera}
                            </div>
                            <h4 className={`font-black text-slate-900 group-hover/card:text-primary transition-colors leading-tight truncate ${viewMode === 'compact' ? 'text-base w-48' : 'text-2xl'}`}>
                              {prop.name}
                            </h4>
                          </div>
                          <div className="flex items-center gap-0.5 text-yellow-500">
                             <Star className="w-3 h-3 fill-yellow-500" />
                             <span className="font-black text-xs">{prop.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-medium truncate">
                          <MapPin className="w-3 h-3 text-primary" /> {prop.address}
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl space-y-3 border border-slate-100">
                        <div className="flex justify-between items-center">
                          <div className="space-y-0.5">
                             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Price</span>
                             <p className={`${viewMode === 'compact' ? 'text-base' : 'text-xl'} font-black text-primary`}>{prop.price}</p>
                          </div>
                          <div className="text-right">
                             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Config</span>
                             <p className="font-bold text-[10px]">{prop.config}</p>
                          </div>
                        </div>
                      </div>

                      {viewMode === 'detailed' && (
                        <div className="p-4 bg-primary/5 rounded-xl border border-dashed border-primary/20">
                           <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-1">AI Recommendation</p>
                           <p className="text-[10px] text-slate-600 leading-relaxed font-medium italic">"{prop.aiReason}"</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                         <Button variant="outline" className="rounded-lg h-10 font-bold text-[10px] uppercase">Details</Button>
                         <Button className="rounded-lg h-10 font-bold text-[10px] uppercase shadow-lg">Visit</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>

          {/* 2. RECOMMENDED PROJECTS (Sleek Investment Dashboard Style) */}
          <div className="container px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-accent/5 text-accent border-accent/20 font-black uppercase tracking-widest text-[10px]">
                  Branded Scale
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                  Recommended <span className="text-accent">Projects</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl">Elite residential & commercial developments from top builders.</p>
              </div>
              <Link href="/new-projects">
                <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12">
                   Explore Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-8">
              <div className="flex w-max gap-8 px-1">
                {RECOMMENDED_PROJECTS.map((proj) => (
                  <Card 
                    key={proj.id} 
                    className={`overflow-hidden border-none shadow-sm ring-1 ring-slate-100 hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white group/card ${
                      viewMode === 'compact' ? 'w-[340px]' : 'w-[480px]'
                    }`}
                  >
                    {/* Minimalist Trust Header */}
                    <div className="p-4 border-b flex justify-between items-center bg-slate-50/40">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg relative overflow-hidden shrink-0 border bg-white p-1">
                            <Image src={proj.logo || `https://picsum.photos/seed/${proj.id}logo/40/40`} fill alt="Logo" className="object-contain" />
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-slate-900 leading-none uppercase tracking-tight">{proj.builder}</p>
                             <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5">{proj.exp} Experience</p>
                          </div>
                       </div>
                       <Badge className="bg-emerald-50 text-emerald-700 border-none px-2 py-0.5 text-[8px] font-black uppercase tracking-widest">
                          <ShieldCheck className="w-3 h-3 mr-1" /> Verified
                       </Badge>
                    </div>

                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'h-40' : 'h-52'}`}>
                      <Image src={proj.image} fill alt={proj.name} className="object-cover group-hover/card:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      
                      {/* Lucrative Floating Tags */}
                      <div className="absolute top-4 left-4">
                         <Badge className="bg-white/10 backdrop-blur-md text-white border-white/20 px-3 py-1 rounded-lg font-black text-[8px] uppercase tracking-widest">
                            <Sparkles className="w-3 h-3 mr-1.5 text-accent" /> {proj.growthTag}
                         </Badge>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 text-white">
                         <div className="flex justify-between items-end">
                            <div className="space-y-0.5">
                               <h4 className="text-xl font-black font-headline tracking-tight">{proj.name}</h4>
                               <p className="text-[9px] font-bold text-white/80 flex items-center gap-1">
                                  <MapPin className="w-2.5 h-2.5 text-accent" /> {proj.locality}
                                </p>
                            </div>
                            <div className="text-right">
                               <p className="text-[8px] font-black uppercase text-white/60">Starts from</p>
                               <p className="text-lg font-black text-accent leading-none">{proj.priceStart}</p>
                            </div>
                         </div>
                      </div>
                    </div>

                    <CardContent className="p-5 space-y-5">
                      {/* Metric Strip */}
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                         <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/5 rounded-xl border border-accent/10 shrink-0">
                            <TrendingUp className="w-3 h-3 text-accent" />
                            <span className="text-[10px] font-black text-accent uppercase">{proj.roi} ROI</span>
                         </div>
                         <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 shrink-0">
                            <Building2 className="w-3 h-3 text-slate-400" />
                            <span className="text-[10px] font-black text-slate-600 uppercase">{proj.status}</span>
                         </div>
                         <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 shrink-0 ml-auto">
                            <Users className="w-3 h-3 text-slate-400" />
                            <span className="text-[10px] font-bold text-slate-600 uppercase">{proj.shortlistedBy}</span>
                         </div>
                      </div>

                      {/* Professional Risk Score */}
                      <div className="space-y-2.5 px-1">
                         <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Trust Score & Risk</span>
                            <Tooltip>
                               <TooltipTrigger asChild>
                                  <div className="flex items-center gap-1.5 cursor-help">
                                     <div className={cn("w-2 h-2 rounded-full", getRiskColor(proj.riskScore))} />
                                     <span className="text-[9px] font-black text-slate-900 uppercase">
                                        {proj.riskScore <= 3 ? 'Safe' : 'Watch'} ({proj.riskScore}/10)
                                     </span>
                                     <Info className="w-2.5 h-2.5 text-slate-300" />
                                  </div>
                               </TooltipTrigger>
                               <TooltipContent className="max-w-[200px] text-[10px] leading-relaxed">
                                  Evaluation based on 15+ years of developer behavior and regulatory compliance.
                               </TooltipContent>
                            </Tooltip>
                         </div>
                         <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                               className={cn("h-full transition-all duration-1000", getRiskColor(proj.riskScore))} 
                               style={{ width: `${(proj.riskScore / 10) * 100}%` }} 
                            />
                         </div>
                      </div>

                      {/* Expert Insight Box */}
                      <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-2xl border border-dashed border-primary/20">
                         <Brain className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                         <p className="text-[10px] text-slate-600 leading-relaxed font-medium italic whitespace-normal">
                            "{proj.aiReason}"
                         </p>
                      </div>

                      {/* Expandable Unit Table */}
                      {expandedProjects.includes(proj.id) && (
                        <div className="pt-2 space-y-3 animate-in slide-in-from-top-2 duration-300">
                           <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest px-1">Unit Availability</p>
                           <div className="space-y-1.5">
                              {proj.units.map((unit, uIdx) => (
                                <div key={uIdx} className="flex items-center justify-between p-2.5 bg-slate-50/50 rounded-xl border border-slate-100 text-[10px] font-bold hover:bg-white hover:border-primary/20 transition-all cursor-pointer">
                                   <div className="flex gap-4">
                                      <span className="text-slate-900 w-12">{unit.bhk}</span>
                                      <span className="text-slate-400">{unit.area}</span>
                                   </div>
                                   <div className="flex items-center gap-3">
                                      <span className="text-primary">₹ {unit.price}</span>
                                      <Badge className="bg-white text-[8px] px-1.5 py-0.5 border-slate-200 text-slate-500 font-bold uppercase">{unit.status}</Badge>
                                   </div>
                                </div>
                              ))}
                           </div>
                        </div>
                      )}

                      {/* Secure Action Strip */}
                      <div className="pt-2 border-t flex flex-col gap-4">
                         <div className="flex justify-between items-center px-1">
                            <div className="flex items-center gap-2">
                               <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                                  <Clock className="w-3.5 h-3.5" />
                               </div>
                               <div>
                                  <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest leading-none">Possession</p>
                                  <p className="text-[10px] font-bold text-slate-900 mt-0.5">{proj.possession}</p>
                               </div>
                            </div>
                            <div className="flex items-center gap-2 text-right">
                               <div>
                                  <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest leading-none">Verified By</p>
                                  <p className="text-[10px] font-bold text-emerald-600 mt-0.5 flex items-center gap-1 justify-end">
                                     PropNavX <Check className="w-3 h-3" />
                                  </p>
                               </div>
                            </div>
                         </div>

                         <div className="flex gap-2">
                            <Button 
                              onClick={() => toggleProjectExpansion(proj.id)}
                              className="flex-[3] h-11 rounded-xl font-black text-[10px] uppercase tracking-[0.1em] shadow-lg shadow-primary/10 bg-primary hover:bg-primary/90 transition-all active:scale-95"
                            >
                               {expandedProjects.includes(proj.id) ? <ChevronUp className="w-3.5 h-3.5 mr-2" /> : <ChevronDown className="w-3.5 h-3.5 mr-2" />}
                               Available Units
                            </Button>
                            <Button variant="outline" className="flex-1 h-11 rounded-xl font-bold text-[9px] uppercase border-2 hover:bg-slate-50">
                               Brochure
                            </Button>
                            <Button variant="outline" className="flex-1 h-11 rounded-xl font-bold text-[9px] uppercase border-2 hover:bg-slate-50">
                               Visit
                            </Button>
                         </div>
                      </div>

                      {/* Contact Unlock Area */}
                      <div className="pt-3 border-t">
                         {revealedContacts.includes(proj.id) ? (
                            <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-dashed border-slate-200 animate-in fade-in">
                               <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-lg bg-white border flex items-center justify-center text-primary shadow-sm">
                                     <Phone className="w-3.5 h-3.5" />
                                  </div>
                                  <span className="text-xs font-black text-slate-900">{proj.contact.phone}</span>
                               </div>
                               <div className="flex gap-1.5">
                                  <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg text-emerald-600 hover:bg-emerald-50"><MessageCircle className="w-4 h-4 fill-emerald-600/10" /></Button>
                                  <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg text-primary hover:bg-primary/5"><Mail className="w-4 h-4" /></Button>
                               </div>
                            </div>
                         ) : (
                            <button 
                              onClick={() => revealContact(proj.id)}
                              className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border-2 border-slate-100 hover:border-primary/30 transition-all group"
                            >
                               <Lock className="w-3.5 h-3.5 text-slate-300 group-hover:text-primary" />
                               <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-primary tracking-widest">Reveal Verified Contact</span>
                            </button>
                         )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>

          {/* 3. GOVERNMENT PROJECTS ONGOING */}
          <div className="container px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-orange-50 text-orange-700 border-orange-200 font-black uppercase tracking-widest text-[10px]">
                  Authority Approved
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                  Government <span className="text-orange-600">Projects</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl">Authority-backed housing schemes and infrastructure-linked developments.</p>
              </div>
              <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12">
                 View All Schemes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-8">
              <div className="flex w-max gap-8 px-1">
                {GOVERNMENT_PROJECTS.map((gov) => (
                  <Card 
                    key={gov.id} 
                    className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white group/card ${
                      viewMode === 'compact' ? 'w-[310px]' : 'w-[420px]'
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'h-48' : 'h-64'}`}>
                      <Image src={gov.image} fill alt={gov.name} className="object-cover group-hover/card:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4">
                         <Badge className="bg-orange-600 text-white border-none px-3 py-1 rounded-full font-black shadow-lg text-[9px] uppercase tracking-wider">
                            <ShieldCheck className="w-2.5 h-2.5 mr-1" /> 100% Govt Backed
                         </Badge>
                      </div>
                    </div>

                    <CardContent className={`p-6 space-y-4 ${viewMode === 'compact' ? 'space-y-3' : 'space-y-6'}`}>
                      <div>
                        <div className="flex items-center gap-1.5 text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                          <User className="w-2.5 h-2.5" /> Added by {gov.addedBy} • <Clock className="w-2.5 h-2.5" /> {gov.addedDaysAgo} days ago
                        </div>
                        <p className="text-[8px] font-black text-orange-600 uppercase tracking-widest mb-1">{gov.authority}</p>
                        <h4 className={`font-black text-slate-900 group-hover/card:text-orange-600 transition-colors leading-tight truncate ${viewMode === 'compact' ? 'text-base w-48' : 'text-2xl'}`}>
                          {gov.name}
                        </h4>
                        <p className="text-muted-foreground text-[10px] font-bold flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-orange-500" /> {gov.location}
                        </p>
                      </div>

                      <div className="bg-orange-50/50 p-4 rounded-2xl space-y-2 border border-orange-100">
                         <div className="flex justify-between items-center">
                           <span className="text-[9px] font-black text-orange-700 uppercase tracking-widest">Govt Pricing</span>
                           <span className="text-[9px] font-black text-orange-700 uppercase tracking-widest">Eligibility</span>
                         </div>
                         <div className="flex justify-between items-end">
                           <p className="text-lg font-black text-slate-900">{gov.price}</p>
                           <p className="font-bold text-[10px] text-orange-700">{gov.eligibility}</p>
                         </div>
                      </div>

                      {viewMode === 'detailed' && (
                        <div className="space-y-4">
                           <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
                              <TrendingUp className="w-3.5 h-3.5 text-orange-600" /> {gov.impact}
                           </div>
                           <div className="p-3 bg-orange-50 rounded-xl border border-dashed border-orange-200">
                              <p className="text-[9px] font-black text-orange-700 uppercase tracking-widest mb-1">AI Why It Matters</p>
                              <p className="text-[10px] text-slate-600 leading-relaxed font-medium italic whitespace-normal">"{gov.aiReason}"</p>
                           </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-2 pt-2">
                         <Button className="rounded-xl h-11 font-black text-[10px] uppercase shadow-lg bg-orange-600 text-white hover:bg-orange-700">
                           Apply / Register Interest
                         </Button>
                         <div className="grid grid-cols-2 gap-2">
                           <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                             Scheme PDF
                           </Button>
                           <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                             Eligibility Check
                           </Button>
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>

          {/* 4. PROJECTS IN HIGH DEMAND */}
          <div className="container px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-red-50 text-red-700 border-red-200 font-black uppercase tracking-widest text-[10px]">
                  🔥 Market Favorites
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                  High Demand <span className="text-red-600">Projects</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl">Trending developments based on real-time activity and booking momentum.</p>
              </div>
              <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12">
                 Trending Hub <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-8">
              <div className="flex w-max gap-8 px-1">
                {HIGH_DEMAND_PROJECTS.map((hd) => (
                  <Card 
                    key={hd.id} 
                    className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white group/card ${
                      viewMode === 'compact' ? 'w-[310px]' : 'w-[420px]'
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'h-48' : 'h-64'}`}>
                      <Image src={hd.image} fill alt={hd.name} className="object-cover group-hover/card:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 right-4">
                         <Badge className="bg-red-600 text-white border-none px-3 py-1.5 rounded-full font-black shadow-lg text-[10px] uppercase tracking-widest flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 fill-white" /> Trending Now
                         </Badge>
                      </div>
                    </div>

                    <CardContent className={`p-6 space-y-4 ${viewMode === 'compact' ? 'space-y-3' : 'space-y-6'}`}>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                          <User className="w-2.5 h-2.5" /> Added by {hd.addedBy} • <Clock className="w-2.5 h-2.5" /> {hd.addedDaysAgo} days ago
                        </div>
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{hd.developer}</p>
                        <h4 className={`font-black text-slate-900 group-hover/card:text-red-600 transition-colors leading-tight truncate ${viewMode === 'compact' ? 'text-base w-48' : 'text-2xl'}`}>
                          {hd.name}
                        </h4>
                        <p className="text-muted-foreground text-[10px] font-bold flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-red-500" /> {hd.locality}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-red-50/30 p-3 rounded-xl border border-red-100/50">
                          <span className="text-[8px] font-black text-red-700 uppercase tracking-widest block mb-1">Sales Momentum</span>
                          <p className="font-black text-red-600 text-xs">{hd.bookedThisWeek} Booked/Week</p>
                        </div>
                        <div className="bg-red-50/30 p-3 rounded-xl border border-red-100/50">
                          <span className="text-[8px] font-black text-red-700 uppercase tracking-widest block mb-1">Popularity</span>
                          <p className="font-black text-slate-900 text-xs">{hd.viewsThisWeek} Views</p>
                        </div>
                      </div>

                      {viewMode === 'detailed' && (
                        <div className="p-3 bg-red-50 rounded-xl border border-dashed border-red-200">
                           <p className="text-[9px] font-black text-red-700 uppercase tracking-widest mb-1">Why It's Trending</p>
                           <p className="text-[10px] text-slate-600 leading-relaxed font-medium italic whitespace-normal">"{hd.aiReason}"</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2 pt-2">
                         <Button className="rounded-xl h-11 font-black text-[10px] uppercase shadow-lg bg-red-600 text-white hover:bg-red-700 col-span-2">
                           Explore Project Units
                         </Button>
                         <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                           Site Visit
                         </Button>
                         <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                           Shortlist
                         </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>

          {/* 5. LOCALITY DEMAND ANALYTICS */}
          <div className="container px-4">
            <div className="mb-10 space-y-3">
               <Badge variant="outline" className="py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
                 Hyperlocal Intelligence
               </Badge>
               <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                 Demand in <span className="text-primary">{LOCALITY_INTELLIGENCE.name}</span>
               </h3>
               <p className="text-muted-foreground font-medium max-w-xl">Real-time buyer activity and pricing trends for your selected area.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
               <Card className="lg:col-span-4 border-none shadow-2xl rounded-[3rem] bg-slate-900 text-white p-10 space-y-8 overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                     <Activity className="w-32 h-32 text-primary" />
                  </div>
                  <div className="relative z-10 space-y-6">
                     <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Market Pulse</p>
                        <h4 className="text-3xl font-black">{LOCALITY_INTELLIGENCE.demandLevel} Demand</h4>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                           <span className="text-[9px] font-black text-slate-400 uppercase">Buyer Trend</span>
                           <p className="text-emerald-400 font-bold flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" /> {LOCALITY_INTELLIGENCE.movement}
                           </p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                           <span className="text-[9px] font-black text-slate-400 uppercase">Rental Yield</span>
                           <p className="text-primary font-bold">{LOCALITY_INTELLIGENCE.yield}</p>
                        </div>
                     </div>
                     <div className="space-y-4">
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Growth Drivers</p>
                        <div className="space-y-2">
                           {LOCALITY_INTELLIGENCE.infrastructure.map((inf, i) => (
                             <div key={i} className="flex items-center gap-3 text-xs font-bold text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {inf}
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </Card>

               <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="border-none shadow-xl rounded-[3.5rem] p-10 bg-white space-y-8">
                     <div className="flex justify-between items-start">
                        <h5 className="font-black text-lg uppercase tracking-tight">Pricing Intel</h5>
                        <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase">Live Updates</Badge>
                     </div>
                     <div className="space-y-6">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Avg Rate / sq.ft</p>
                           <p className="text-4xl font-black text-slate-900">{LOCALITY_INTELLIGENCE.avgPrice}</p>
                        </div>
                        <div className="flex gap-10 border-t pt-6">
                           <div>
                              <span className="text-[9px] font-black text-slate-400 uppercase">Last 7 Days</span>
                              <p className="font-bold text-slate-900">{LOCALITY_INTELLIGENCE.searches} Searches</p>
                           </div>
                           <div>
                              <span className="text-[9px] font-black text-slate-400 uppercase">Activity</span>
                              <p className="font-bold text-slate-900">{LOCALITY_INTELLIGENCE.shortlisted} Shortlists</p>
                           </div>
                        </div>
                     </div>
                  </Card>

                  <Card className="border-none shadow-xl rounded-[3.5rem] p-10 bg-primary/5 border-2 border-dashed border-primary/20 flex flex-col justify-between">
                     <div className="space-y-4">
                        <div className="flex items-center gap-2">
                           <Sparkles className="w-5 h-5 text-primary" />
                           <span className="text-[10px] font-black uppercase text-primary tracking-widest">AI Market Advice</span>
                        </div>
                        <p className="text-lg font-medium text-slate-700 leading-relaxed italic">
                           "{LOCALITY_INTELLIGENCE.aiInsight}"
                        </p>
                     </div>
                     <div className="pt-6 grid grid-cols-2 gap-4">
                        <Button className="rounded-xl h-12 font-black text-[10px] uppercase">Compare Localities</Button>
                        <Button variant="outline" className="rounded-xl h-12 font-black text-[10px] uppercase border-2">Set Price Alert</Button>
                     </div>
                  </Card>
               </div>
            </div>
          </div>

          {/* 6. READY TO MOVE PROPERTIES */}
          <div className="container px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-emerald-50 text-emerald-700 border-emerald-200 font-black uppercase tracking-widest text-[10px]">
                  Immediate Possession
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                  Ready to <span className="text-emerald-600">Move</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl">Verified listings with OC received. Zero construction risk, ready for your family.</p>
              </div>
              <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12">
                 View Ready Units <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-8">
              <div className="flex w-max gap-8 px-1">
                {READY_TO_MOVE.map((rtm) => (
                  <Card 
                    key={rtm.id} 
                    className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white group/card ${
                      viewMode === 'compact' ? 'w-[310px]' : 'w-[420px]'
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'h-48' : 'h-64'}`}>
                      <Image src={rtm.image} fill alt={rtm.name} className="object-cover group-hover/card:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4">
                         <Badge className="bg-emerald-600 text-white border-none px-3 py-1 rounded-full font-black shadow-lg text-[9px] uppercase tracking-wider">
                            <CheckCircle className="w-2.5 h-2.5 mr-1" /> {rtm.status}
                         </Badge>
                      </div>
                      <div className="absolute bottom-4 right-4">
                         <Badge className="bg-white/95 backdrop-blur-md text-emerald-700 border-none px-3 py-1 rounded-lg font-black text-[9px] uppercase shadow-lg">
                            Liveability: {rtm.liveability}
                         </Badge>
                      </div>
                    </div>

                    <CardContent className={`p-6 space-y-4 ${viewMode === 'compact' ? 'space-y-3' : 'space-y-6'}`}>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                          <User className="w-2.5 h-2.5" /> Added by {rtm.addedBy} • <Clock className="w-2.5 h-2.5" /> {rtm.addedDaysAgo} days ago
                        </div>
                        <div className="flex items-center gap-2 text-[8px] font-black text-emerald-600 uppercase tracking-widest">
                          <BadgeCheck className="w-3 h-3" /> Zero Fake Listing • Fully Verified
                        </div>
                        <h4 className={`font-black text-slate-900 group-hover/card:text-emerald-600 transition-colors leading-tight truncate ${viewMode === 'compact' ? 'text-base w-48' : 'text-2xl'}`}>
                          {rtm.name}
                        </h4>
                        <p className="text-muted-foreground text-[10px] font-bold flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-500" /> {rtm.locality}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                          <span className="text-[8px] font-black text-emerald-700 uppercase tracking-widest block mb-1">Final Price</span>
                          <p className="font-black text-slate-900 text-sm">{rtm.price}</p>
                        </div>
                        <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                          <span className="text-[8px] font-black text-emerald-700 uppercase tracking-widest block mb-1">Config</span>
                          <p className="font-black text-slate-900 text-[10px]">{rtm.config}</p>
                        </div>
                      </div>

                      {viewMode === 'detailed' && (
                        <div className="space-y-4">
                           <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
                              <History className="w-3.5 h-3.5 text-emerald-600" /> Furnishing: {rtm.furnishing}
                           </div>
                           <div className="p-3 bg-emerald-50 rounded-xl border border-dashed border-emerald-200">
                              <p className="text-[9px] font-black text-emerald-700 uppercase tracking-widest mb-1">AI Ready-to-Move Intel</p>
                              <p className="text-[10px] text-slate-600 leading-relaxed font-medium italic whitespace-normal">"{rtm.aiReason}"</p>
                           </div>
                           <div className="flex justify-between items-center text-red-500 text-[9px] font-black uppercase">
                              <Timer className="w-3 h-3" /> Only {rtm.unitsLeft} units left for immediate possession
                           </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-2 pt-2">
                         <Button className="rounded-xl h-11 font-black text-[10px] uppercase shadow-lg bg-emerald-600 text-white hover:bg-emerald-700">
                           View Property Details
                         </Button>
                         <div className="grid grid-cols-2 gap-2">
                           <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                             Visit Today
                           </Button>
                           <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                             Book Instantly
                           </Button>
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>

          {/* RECOMMENDED PLOTS */}
          <div className="container px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-emerald-50 text-emerald-700 border-emerald-200 font-black uppercase tracking-widest text-[10px]">
                  Strategic Assets
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
                  Recommended <span className="text-emerald-600">Plots</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl">Verified land opportunities with high appreciation potential.</p>
              </div>
              <Link href="/search?type=plot">
                <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12">
                   Explore Plots <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-8">
              <div className="flex w-max gap-8 px-1">
                {RECOMMENDED_PLOTS.map((plot) => (
                  <Card 
                    key={plot.id} 
                    className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white group/card ${
                      viewMode === 'compact' ? 'w-[310px]' : 'w-[420px]'
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'compact' ? 'h-48' : 'h-64'}`}>
                      <Image src={plot.image} fill alt={plot.name} className="object-cover group-hover/card:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4">
                         <Badge className="bg-emerald-500 text-white border-none px-3 py-1 rounded-full font-black shadow-lg text-[9px] uppercase tracking-wider">
                          <TrendingUp className="w-2.5 h-2.5 mr-1" /> {plot.trend}
                       </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                       <Badge className="bg-white/95 backdrop-blur-md text-emerald-700 border-none px-3 py-1 rounded-lg font-black text-[9px] uppercase shadow-lg">
                          Loan Avail. {plot.loan}
                       </Badge>
                    </div>
                  </div>

                  <CardContent className={`p-6 space-y-4 ${viewMode === 'compact' ? 'space-y-3' : 'space-y-6'}`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                        <User className="w-2.5 h-2.5" /> Added by {plot.addedBy} • <Clock className="w-2.5 h-2.5" /> {plot.addedDaysAgo} days ago
                      </div>
                      <div className="flex items-center gap-1.5 text-[8px] font-black text-emerald-600 uppercase tracking-widest">
                        <ShieldAlert className="w-3 h-3" /> {plot.legal} • {plot.title}
                      </div>
                      <h4 className={`font-black text-slate-900 group-hover/card:text-emerald-600 transition-colors leading-tight truncate ${viewMode === 'compact' ? 'text-base w-48' : 'text-2xl'}`}>
                        {plot.name}
                      </h4>
                      <p className="text-muted-foreground text-[10px] font-bold flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-500" /> {plot.area}
                      </p>
                    </div>

                    <div className="bg-emerald-50/50 p-4 rounded-2xl space-y-2 border border-emerald-100">
                       <div className="flex justify-between items-center">
                         <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">Total Price</span>
                         <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">Price / sqft</span>
                       </div>
                       <div className="flex justify-between items-end">
                         <p className="text-xl font-black text-slate-900">{plot.totalPrice}</p>
                         <p className="font-bold text-[10px] text-emerald-700">{plot.priceSqFt}</p>
                       </div>
                    </div>

                    {viewMode === 'detailed' && (
                      <div className="space-y-4">
                         <div className="grid grid-cols-2 gap-3">
                           <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
                              <Trees className="w-3.5 h-3.5 text-emerald-600" /> {plot.type}
                           </div>
                           <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
                              <Maximize className="w-3.5 h-3.5 text-emerald-600" /> {plot.size}
                           </div>
                         </div>
                         <div className="p-3 bg-emerald-50 rounded-xl border border-dashed border-orange-200">
                            <p className="text-[9px] font-black text-emerald-700 uppercase tracking-widest mb-1">AI Growth Insight</p>
                            <p className="text-[10px] text-slate-600 leading-relaxed font-medium italic whitespace-normal">"{plot.aiReason}"</p>
                         </div>
                         <div className="flex justify-between items-center text-red-500 text-[9px] font-black uppercase">
                            <Timer className="w-3 h-3" /> {plot.urgency}
                         </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-2 pt-2">
                       <Button className="rounded-xl h-11 font-black text-[10px] uppercase shadow-lg bg-slate-900 text-white hover:bg-slate-800">
                         View Plot Details
                       </Button>
                       <div className="grid grid-cols-2 gap-2">
                         <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                           Visit Site
                         </Button>
                         <Button variant="outline" className="rounded-lg h-9 font-bold text-[9px] uppercase">
                           Layout Map
                         </Button>
                       </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        {/* DISCOVERY SMART ADD-ON */}
        <div className="container px-4">
          <Card className="border-none shadow-2xl rounded-[3rem] bg-slate-900 text-white p-12 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full -mr-40 -mt-40 blur-[120px] group-hover:scale-125 transition-transform duration-1000" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="space-y-6 flex-1">
                  <h4 className="text-4xl font-black font-headline tracking-tight">Expand Your Discovery</h4>
                  <div className="flex flex-wrap gap-4 items-center">
                    <span className="text-xs font-black uppercase text-slate-500 tracking-widest">Top Cities:</span>
                    {["Mumbai", "Bangalore", "Hyderabad", "Pune", "Delhi NCR"].map(city => (
                      <button key={city} className="text-sm font-bold text-slate-300 hover:text-primary transition-colors border-b border-transparent hover:border-primary">
                        {city}
                      </button>
                    ))}
                  </div>
               </div>
               <div className="h-px md:h-20 w-full md:w-px bg-white/10" />
               <div className="text-center md:text-right space-y-6 flex-1">
                  <p className="text-lg text-slate-400 font-light">Not finding the right match? Let our AI refine your recommendations based on your intent.</p>
                  <Button className="h-14 px-10 rounded-2xl font-black text-lg gap-2 shadow-2xl shadow-primary/30">
                     Refine with PropNavX AI <Brain className="w-5 h-5" />
                  </Button>
               </div>
            </div>
          </Card>
        </div>
      </section>

      {/* VISION & MISSION SECTION */}
      <section className="py-16 bg-white">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-full text-primary font-black text-[10px] uppercase tracking-widest">
                <Sparkles className="w-3 h-3" /> The PropNavX Vision
              </div>
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tight leading-[1.1]">
                Redefining the <span className="text-primary">Real Estate</span> Ecosystem
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-light max-w-xl">
                To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless.
              </p>
            </div>
            <div className="flex-1 space-y-10">
               <div className="space-y-8">
                 <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                   <Target className="w-6 h-6 text-primary" /> Our Mission
                 </h3>
                 <div className="grid grid-cols-1 gap-6">
                   {[
                     "Eliminate fake listings with a fully verified marketplace",
                     "Empower users with AI-driven, data-backed decisions",
                     "Simplify the property journey from search to closure",
                     "Integrate professionals on a single unified platform",
                     "Deliver a secure, technology-first experience"
                   ].map((item, i) => (
                     <div key={i} className="flex gap-5 items-start group">
                        <div className="mt-1.5 flex-shrink-0 w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="text-lg font-medium text-slate-700 leading-tight group-hover:text-primary transition-colors">{item}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-24 border-t border-white/5">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-xl shadow-primary/20">
                    <Sparkles className="text-white w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black font-headline tracking-tighter">PropNavX</span>
                </div>
                
                <div className="flex items-center gap-3">
                  {[
                    { icon: Facebook, label: 'Facebook' },
                    { icon: MessageCircle, label: 'WhatsApp' },
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Youtube, label: 'YouTube' }
                  ].map((social, i) => (
                    <Link 
                      key={i} 
                      href="#" 
                      className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-white/10 hover:border-primary/20 transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>
              <p className="text-slate-400 text-base leading-relaxed font-light">
                India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
              </p>
            </div>
            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-slate-500">Platform</h4>
              <ul className="space-y-4 text-slate-400 text-base font-medium">
                <li><Link href="/search" className="hover:text-primary transition-colors">Buy Property</Link></li>
                <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Home</Link></li>
                <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial Space</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-slate-500">Solutions</h4>
              <ul className="space-y-4 text-slate-400 text-base font-medium">
                <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Experts</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Service Marketplace</Link></li>
                <li><Link href="/insights" className="hover:text-primary transition-colors">Market Insights</Link></li>
                <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">Price Predictor</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-black text-lg mb-2 uppercase tracking-widest text-slate-500">Stay Updated</h4>
              <p className="text-slate-400 text-sm font-light leading-relaxed">Join 50k+ investors receiving weekly data-driven reports on Indian real estate.</p>
              <div className="flex gap-2">
                <Input className="bg-slate-900 border-slate-800 text-white h-12 rounded-xl text-base px-4" placeholder="Email" />
                <Button className="bg-primary hover:bg-primary/90 h-12 px-6 rounded-xl font-black text-xs uppercase tracking-widest">Subscribe</Button>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            <p>© 2024 PropNavX Real Estate. Built with Trust & Intelligence.</p>
            <div className="flex gap-8">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>
      </TooltipProvider>

      {/* Advisor Dialog */}
      <Dialog open={isAdvisorDialogOpen} onOpenChange={setIsAdvisorDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Legal Advisor
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a PropNavX panel advocate for expert rental agreement assistance.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Service Context</Label>
              <Select defaultValue="Rental Agreement Portal">
                <SelectTrigger className="h-12 rounded-xl">
                  <SelectValue placeholder="Select Service" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {["Rental Agreement Portal", "Legal Document Verification", "Home Loan Assistance", "Property Valuation", "Interior Design Consultation", "Construction Advisory", "Property Management", "Packers & Movers Support", "Investment Strategy"].map(service => (
                    <SelectItem key={service} value={service}>{service}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</Label>
                <Input placeholder="Enter your name" className="rounded-xl h-12" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-xl h-12" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-xl h-12 pl-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Callback Slot</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Specific Requirement</Label>
              <Textarea placeholder="Describe your legal needs or any specific clauses you require assistance with..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <Button onClick={handleExpertConsultSubmit} className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20">
              Submit Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
