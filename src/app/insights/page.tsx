
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { 
  MapPin, 
  TrendingUp, 
  Globe, 
  Building2, 
  Landmark, 
  BookOpen, 
  Award, 
  Zap, 
  LineChart as LineChartIcon, 
  Target, 
  ChevronRight, 
  Search,
  ArrowUpRight,
  Info,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Palette,
  UserCheck,
  Sparkles,
  FileText,
  Scale,
  RotateCcw,
  Filter,
  Maximize2,
  X,
  Check,
  BarChart3,
  Layers,
  Brain,
  ArrowRight,
  Download,
  Table as TableIcon,
  Loader2,
  Trophy,
  Newspaper,
  Milestone,
  Quote
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// --- CONSTANTS ---
const CITIES = ["Mumbai", "Delhi NCR", "Bangalore", "Pune", "Hyderabad", "Noida"];
const NEWS_CATEGORIES = [
  "All", 
  "Infrastructure", 
  "Commercial", 
  "Residential", 
  "Home Loan", 
  "Technology", 
  "Investment", 
  "Taxation", 
  "Construction", 
  "Policy Change", 
  "RERA", 
  "Legal"
];

// --- MOCK DATA ---
const LOCALITY_DATA = [
  { 
    id: 'l1', 
    name: "Dommasandra", 
    sub: "Bangalore East", 
    zone: "East", 
    type: "Apartment", 
    price: 12300, 
    growth: 278.5, 
    yield: 2.1, 
    tag: "GROWTH AREA", 
    insight: "High growth area in last 5 years", 
    investmentScore: 92,
    demandTrend: "High",
    trend: [
      { year: 2020, price: 4200, growth: 0 },
      { year: 2021, price: 4800, growth: 14.2 },
      { year: 2022, price: 5500, growth: 14.5 },
      { year: 2023, price: 7200, growth: 30.9 },
      { year: 2024, price: 9800, growth: 36.1 },
      { year: 2025, price: 11200, growth: 14.3 },
      { year: 2026, price: 12300, growth: 9.8 }
    ]
  },
  { 
    id: 'l2', 
    name: "Indiranagar", 
    sub: "Bangalore East", 
    zone: "East", 
    type: "Apartment", 
    price: 18500, 
    growth: 120.2, 
    yield: 3.5, 
    tag: "PREMIUM", 
    insight: "Top rental yield zone", 
    investmentScore: 88,
    demandTrend: "Stable",
    trend: [
      { year: 2020, price: 8500, growth: 0 },
      { year: 2021, price: 9800, growth: 15.3 },
      { year: 2022, price: 11500, growth: 17.3 },
      { year: 2023, price: 13200, growth: 14.7 },
      { year: 2024, price: 15400, growth: 16.6 },
      { year: 2025, price: 17200, growth: 11.6 },
      { year: 2026, price: 18500, growth: 7.5 }
    ]
  },
  { 
    id: 'l3', 
    name: "Whitefield", 
    sub: "Bangalore East", 
    zone: "East", 
    type: "Apartment", 
    price: 9800, 
    growth: 185.0, 
    yield: 2.8, 
    tag: "TECH HUB", 
    insight: "Stable appreciation with high demand", 
    investmentScore: 85,
    demandTrend: "High",
    trend: [
      { year: 2020, price: 4500, growth: 0 },
      { year: 2021, price: 5200, growth: 15.5 },
      { year: 2022, price: 5800, growth: 11.5 },
      { year: 2023, price: 6900, growth: 18.9 },
      { year: 2024, price: 8200, growth: 18.8 },
      { year: 2025, price: 9100, growth: 10.9 },
      { year: 2026, price: 9800, growth: 7.6 }
    ]
  },
  { 
    id: 'l4', 
    name: "Sarjapur", 
    sub: "Bangalore South", 
    zone: "South", 
    type: "Plots/Land", 
    price: 8200, 
    growth: 210.4, 
    yield: 2.4, 
    tag: "UPCOMING", 
    insight: "Rapid infrastructure expansion", 
    investmentScore: 90,
    demandTrend: "Very High",
    trend: [
      { year: 2020, price: 2500, growth: 0 },
      { year: 2021, price: 3200, growth: 28.0 },
      { year: 2022, price: 4100, growth: 28.1 },
      { year: 2023, price: 5500, growth: 34.1 },
      { year: 2024, price: 6800, growth: 23.6 },
      { year: 2025, price: 7600, growth: 11.7 },
      { year: 2026, price: 8200, growth: 7.9 }
    ]
  },
  { 
    id: 'l5', 
    name: "Koramangala", 
    sub: "Bangalore South", 
    zone: "South", 
    type: "Apartment", 
    price: 16200, 
    growth: 145.8, 
    yield: 3.1, 
    tag: "ESTABLISHED", 
    insight: "Low supply, high consistent demand", 
    investmentScore: 84,
    demandTrend: "Stable",
    trend: [
      { year: 2020, price: 7500, growth: 0 },
      { year: 2021, price: 8600, growth: 14.6 },
      { year: 2022, price: 9900, growth: 15.1 },
      { year: 2023, price: 11500, growth: 16.1 },
      { year: 2024, price: 13800, growth: 20.0 },
      { year: 2025, price: 15200, growth: 10.1 },
      { year: 2026, price: 16200, growth: 6.5 }
    ]
  },
  { 
    id: 'l6', 
    name: "Hebbal", 
    sub: "Bangalore North", 
    zone: "North", 
    type: "Apartment", 
    price: 11500, 
    growth: 192.3, 
    yield: 2.6, 
    tag: "PREMIUM", 
    insight: "Strategic connectivity hub", 
    investmentScore: 87,
    demandTrend: "High",
    trend: [
      { year: 2020, price: 4800, growth: 0 },
      { year: 2021, price: 5600, growth: 16.6 },
      { year: 2022, price: 6500, growth: 16.0 },
      { year: 2023, price: 7800, growth: 20.0 },
      { year: 2024, price: 9500, growth: 21.7 },
      { year: 2025, price: 10800, growth: 13.6 },
      { year: 2026, price: 11500, growth: 6.4 }
    ]
  },
];

const NEWS_FEED = [
  { id: 1, title: "Metro Line 3 Phase 1 Launch: Impact on Bandra Property Prices", summary: "The long-awaited metro connectivity is expected to drive a 15-20% surge in rental yields across Western Suburbs.", category: "Infrastructure", city: "Mumbai", date: "Oct 28, 2024", source: "Market Pulse", readTime: "5 min", trending: true, image: "https://picsum.photos/seed/news1/800/450" },
  { id: 2, title: "RBI Keeps Repo Rate Unchanged: What it Means for Home Buyers", summary: "Steady interest rates provide a window for first-time buyers to lock in home loans before projected 2025 hikes.", category: "Home Loan", city: "National", date: "Oct 26, 2024", source: "FinTech Daily", readTime: "4 min", trending: false, image: "https://picsum.photos/seed/news2/800/450" },
  { id: 3, title: "Data Center Boom in Navi Mumbai: Commercial Real Estate Trends", summary: "Institutional investors are pivoting towards hyperscale data centers, creating a new demand hub in Airoli.", category: "Commercial", city: "Mumbai", date: "Oct 24, 2024", source: "Asset Weekly", readTime: "7 min", trending: true, image: "https://picsum.photos/seed/news3/800/450" },
  { id: 4, title: "Upcoming Luxury Launches in Whitefield Tech Corridor", summary: "Three major A-grade developers have announced premium residential towers in the heart of Bangalore's tech hub.", category: "Residential", city: "Bangalore", date: "Oct 22, 2024", source: "PropNavX Exclusive", readTime: "3 min", trending: false, image: "https://picsum.photos/seed/news4/800/450" },
  { id: 5, title: "Maharashtra Stamp Duty Rebate: A Final Quarter Boost?", summary: "State government considers temporary stamp duty reduction to clear ready-to-move inventory before the fiscal year ends.", category: "Taxation", city: "Mumbai", date: "Oct 20, 2024", source: "Legal Eagle", readTime: "6 min", trending: true, image: "https://picsum.photos/seed/news5/800/450" },
  { id: 6, title: "AI-Powered Site Visits: The Future of Property Discovery", summary: "How generative AI and virtual twins are reducing site visit cycles by 40% for premium buyers.", category: "Technology", city: "National", date: "Oct 18, 2024", source: "Tech Realty", readTime: "5 min", trending: true, image: "https://picsum.photos/seed/news_tech/800/450" },
  { id: 7, title: "Investment Strategy: Diversifying into REITs vs Physical Assets", summary: "A deep dive into why institutional money is moving towards Fractional Ownership in Tier-1 cities.", category: "Investment", city: "National", date: "Oct 15, 2024", source: "Investor Hub", readTime: "8 min", trending: false, image: "https://picsum.photos/seed/news_inv/800/450" },
  { id: 8, title: "3D Concrete Printing: Accelerating Affordable Housing Projects", summary: "New construction technologies are enabling developers to complete residential shells in under 45 days.", category: "Construction", city: "Pune", date: "Oct 12, 2024", source: "Build Wise", readTime: "6 min", trending: false, image: "https://picsum.photos/seed/news_build/800/450" },
  { id: 9, title: "Proposed Land Ceiling Changes: Impact on Large Developers", summary: "New policy drafts suggest a restructuring of land acquisition norms in urban outskirts.", category: "Policy Change", city: "Delhi NCR", date: "Oct 10, 2024", source: "Policy Watch", readTime: "7 min", trending: false, image: "https://picsum.photos/seed/news_pol/800/450" },
  { id: 10, title: "RERA 2.0 Compliance: Stricter Norms for Project Adherence", summary: "Mandatory quarterly audit videos and escrow transparency enhancements coming to state portals.", category: "RERA", city: "National", date: "Oct 08, 2024", source: "Regulatory Review", readTime: "10 min", trending: true, image: "https://picsum.photos/seed/news_rera/800/450" },
  { id: 11, title: "Understanding Title Insurance: Legal Protection for Buyers", summary: "Why high-ticket property transactions are now increasingly opting for Title Insurance in India.", category: "Legal", city: "Mumbai", date: "Oct 05, 2024", source: "Legal Eagle", readTime: "5 min", trending: false, image: "https://picsum.photos/seed/news_legal/800/450" },
];

const GUIDES = [
  { id: 'buyer', title: "First-Time Buyer Guide", desc: "A 10-step checklist for buying your first home in India.", icon: BookOpen, color: "bg-blue-50 text-blue-600" },
  { id: 'seller', title: "Home Seller Roadmap", desc: "How to value and market your property for a faster exit.", icon: Zap, color: "bg-orange-50 text-orange-600" },
  { id: 'tenant', title: "Tenant Rights Handbook", desc: "Understanding rental agreements and security deposit laws.", icon: ShieldCheck, color: "bg-emerald-50 text-emerald-600" },
  { id: 'interior', title: "Smart Interior Guide", desc: "Maximize space and value with modern design concepts.", icon: Palette, color: "bg-purple-50 text-purple-600" },
];

const GOV_SCHEMES = [
  { id: 1, name: "PMAY 2.0 (Urban)", desc: "Interest subsidy for middle-income groups in urban areas.", city: "Mumbai", impact: "High Demand Boost", status: "Ongoing" },
  { id: 2, name: "Jewar Airport Connectivity", desc: "Expressway link between Noida and the upcoming hub.", city: "Noida", impact: "Price Appreciation", status: "Ongoing" },
  { id: 3, name: "Dharavi Redevelopment Project", desc: "World's largest slum redevelopment initiative starting Phase 1.", city: "Mumbai", impact: "Urban Transformation", status: "Upcoming" },
];

const MILESTONES = [
  { label: "Properties Listed", val: "35L+", icon: Building2 },
  { label: "Deals Closed", val: "2.1L+", icon: Target },
  { label: "Verified Experts", val: "15k+", icon: UserCheck },
  { label: "Cities Covered", val: "850+", icon: Globe },
];

const SUCCESS_AWARDS = [
  { title: "Best Real Estate Platform 2025", year: "2025", org: "National Realty Awards", desc: "Recognized for AI-driven property discovery and verification transparency.", icon: Trophy },
  { title: "Top PropTech Innovation", year: "2024", org: "Global Tech Summit", desc: "Awarded for revolutionary RERA audit automation technology.", icon: Sparkles },
  { title: "Consumer Choice Excellence", year: "2024", org: "Realty Consumers Forum", desc: "Voted #1 for zero-fake listings and verified expert network.", icon: Award },
];

const MEDIA_HIGHLIGHTS = [
  { headline: "PropNavX Reaches 1L+ Verified Listings Mark", source: "Business Standard", summary: "The platform's growth indicates a significant shift towards transparent real estate transactions in Tier-1 cities.", date: "Nov 12, 2024", link: "#" },
  { headline: "How PropNavX AI is Reducing Home Buying Cycles", source: "Economic Times", summary: "By matching buyer lifestyle to locality trends, PropNavX is optimizing decision-making for urban millennials.", date: "Oct 28, 2024", link: "#" },
  { headline: "Ecosystem First: The PropNavX Integrated Strategy", source: "The Hindu", summary: "From legal checks to home loans, PropNavX is building an end-to-end procedural moat in PropTech.", date: "Sep 15, 2024", link: "#" },
];

const TIMELINE_STEPS = [
  { year: "2023", label: "Foundation", desc: "PropNavX launched with a mission to eliminate fake listings." },
  { year: "2024", label: "Expansion", desc: "Covered 10+ Tier-1 cities and onboarded 5,000 verified experts." },
  { year: "2025", label: "Innovation", desc: "AI Valuation and Legal Health Scan features released globally." },
];

export default function InsightsPage() {
  const [selectedCity, setSelectedCity] = useState('National');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [timeRange, setTimeRange] = useState('3yr');
  const [mounted, setMounted] = useState(false);

  // Price Trend Filters
  const [activeZone, setActiveZone] = useState('all');
  const [activePropType, setActivePropType] = useState('Apartment');
  const [compareList, setCompareList] = useState<string[]>([]);
  
  // Detailed Analysis State
  const [detailedLocality, setDetailedLocality] = useState<typeof LOCALITY_DATA[0] | null>(null);
  const [isChartReady, setIsChartReady] = useState(false);
  const [comparisonActive, setComparisonActive] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Robust chart rendering strategy for modals
  useEffect(() => {
    if (detailedLocality) {
      const timer = setTimeout(() => {
        setIsChartReady(true);
      }, 500);
      return () => {
        clearTimeout(timer);
        setIsChartReady(false);
      };
    }
  }, [detailedLocality]);

  const filteredNews = useMemo(() => {
    return NEWS_FEED.filter(item => {
      const categoryMatch = activeCategory === 'All' || item.category === activeCategory;
      const cityMatch = selectedCity === 'National' || item.city === selectedCity || item.city === 'National';
      const searchMatch = !searchTerm || 
                          item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.summary.toLowerCase().includes(searchTerm.toLowerCase());
      return categoryMatch && cityMatch && searchMatch;
    });
  }, [activeCategory, selectedCity, searchTerm]);

  const filteredLocalities = useMemo(() => {
    return LOCALITY_DATA.filter(l => {
      const zoneMatch = activeZone === 'all' || l.zone.toLowerCase() === activeZone.toLowerCase();
      const typeMatch = l.type === activePropType;
      return zoneMatch && typeMatch;
    });
  }, [activeZone, activePropType]);

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSelectedCity('National');
    setSearchTerm('');
  };

  const toggleCompare = (id: string) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 pb-12">
      <div className="container px-4 max-w-7xl mx-auto space-y-16">
        
        {/* 1. TOP SECTION: TITLE & LOCATION */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
           <div className="space-y-4">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-4 py-1.5">
                 PropNavX Intelligence Hub
              </Badge>
              <h1 className="text-4xl md:text-6xl font-black font-headline text-slate-900 tracking-tight leading-none">
                Market <span className="text-primary">Insights</span>
              </h1>
              <div className="flex items-center gap-3">
                 <MapPin className="w-4 h-4 text-primary" />
                 <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Showing insights for</span>
                 <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger className="w-[180px] h-9 border-none bg-white shadow-sm rounded-xl font-black text-xs uppercase text-primary">
                       <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-2xl">
                       <SelectItem value="National">National (All)</SelectItem>
                       {CITIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                 </Select>
              </div>
           </div>
        </div>

        {/* 2. PRICE TRENDS ANALYTICS */}
        <section className="space-y-8">
           <div className="flex flex-col md:flex-row md:items-center justify-between px-2 gap-4">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                 <LineChartIcon className="w-7 h-7 text-primary" /> Price Trend Analytics
              </h3>
              <div className="flex items-center gap-4 bg-white p-1 rounded-2xl border shadow-sm shrink-0">
                 <div className="flex gap-1 border-r pr-2 mr-2">
                    {['1yr', '3yr', '5yr'].map(range => (
                       <button
                         key={range}
                         onClick={() => setTimeRange(range)}
                         className={cn(
                           "px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
                           timeRange === range ? "bg-slate-100 text-slate-900" : "text-slate-400 hover:text-slate-600"
                         )}
                       >
                         {range}
                       </button>
                    ))}
                 </div>
                 <Select defaultValue="avg-price">
                    <SelectTrigger className="w-[140px] h-8 border-none bg-transparent font-black text-[9px] uppercase tracking-widest focus:ring-0">
                       <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                       <SelectItem value="avg-price">Avg Price / Sq.ft</SelectItem>
                       <SelectItem value="yield">Rental Yield</SelectItem>
                       <SelectItem value="supply">New Supply</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { l: "Avg City Price", v: "₹ 11,200/sq.ft", i: Building2 },
                { l: "Overall Growth", v: "+210% (5Y)", i: TrendingUp, color: "text-emerald-600" },
                { l: "Top Growth Zone", v: "East Bangalore", i: Target },
                { l: "Market Status", v: "High Velocity", i: Zap, color: "text-primary" }
              ].map((stat, i) => (
                <Card key={i} className="p-4 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                      <stat.i className="w-5 h-5" />
                   </div>
                   <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{stat.l}</p>
                      <p className={cn("text-sm font-black tracking-tight", stat.color || "text-slate-900")}>{stat.v}</p>
                   </div>
                </Card>
              ))}
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-32">
                 <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                    <CardHeader className="bg-slate-50/50 p-6 border-b">
                       <h4 className="font-black text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2">
                          <Filter className="w-4 h-4 text-primary" /> Filter Matrix
                       </h4>
                    </CardHeader>
                    <CardContent className="p-6 space-y-8">
                       <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Zone Priority</Label>
                          <div className="flex flex-wrap gap-2">
                             {['all', 'North', 'South', 'East', 'West'].map(zone => (
                               <button 
                                 key={zone}
                                 onClick={() => setActiveZone(zone.toLowerCase())}
                                 className={cn(
                                   "px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all",
                                   activeZone === zone.toLowerCase() ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-100 hover:border-primary/20"
                                 )}
                               >
                                  {zone}
                               </button>
                             ))}
                          </div>
                       </div>

                       <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Asset Category</Label>
                          <div className="flex flex-wrap gap-2">
                             {['Apartment', 'Plots/Land', 'Builder Floor'].map(type => (
                               <button 
                                 key={type}
                                 onClick={() => setActivePropType(type)}
                                 className={cn(
                                   "px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all",
                                   activePropType === type ? "bg-primary text-white border-primary shadow-md" : "bg-white text-slate-500 border-slate-100 hover:border-primary/20"
                                 )}
                               >
                                  {type}
                               </button>
                             ))}
                          </div>
                       </div>

                       <div className="pt-4 border-t border-slate-50">
                          <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                             <div className="flex items-center gap-2 text-primary mb-2">
                                <Brain className="w-4 h-4" />
                                <span className="text-[9px] font-black uppercase">AI Market Forecast</span>
                             </div>
                             <p className="text-[10px] text-slate-600 font-medium leading-relaxed italic">
                               "East zone appreciation is projected at +8.5% YoY due to metro phase 3 rollout."
                             </p>
                          </div>
                       </div>
                    </CardContent>
                 </Card>
              </aside>

              <div className="lg:col-span-9 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredLocalities.map((loc) => (
                      <Card 
                        key={loc.id} 
                        className={cn(
                          "group relative overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-white ring-1 ring-slate-100 flex flex-col",
                          compareList.includes(loc.id) ? "ring-2 ring-primary bg-primary/5" : ""
                        )}
                        onClick={() => setDetailedLocality(loc)}
                      >
                         <div className="p-6 space-y-4 cursor-pointer">
                            <div className="flex justify-between items-start">
                               <div className="space-y-0.5">
                                  <div className="flex items-center gap-2 mb-1">
                                     <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors">{loc.name}</h4>
                                     <Badge className="bg-slate-100 text-slate-500 border-none font-black text-[8px] uppercase px-2">{loc.tag}</Badge>
                                  </div>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
                                     <MapPin className="w-3 h-3" /> {loc.sub}
                                  </p>
                               </div>
                               <button 
                                 onClick={(e) => { e.stopPropagation(); toggleCompare(loc.id); }}
                                 className={cn(
                                   "w-8 h-8 rounded-xl flex items-center justify-center border-2 transition-all",
                                   compareList.includes(loc.id) ? "bg-primary border-primary text-white" : "border-slate-100 text-slate-300 hover:border-primary/20"
                                 )}
                               >
                                  <Check className="w-4 h-4" />
                               </button>
                            </div>

                            <div className="flex items-end justify-between py-2">
                               <div className="space-y-1">
                                  <div className="text-2xl font-black text-slate-900 tracking-tighter">₹ {loc.price.toLocaleString()} <span className="text-[10px] text-slate-400 font-bold">/ sq.ft</span></div>
                                  <div className="flex items-center gap-1.5 text-emerald-600 font-black text-sm">
                                     <ArrowUpRight className="w-4 h-4" /> {loc.growth}% <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">(5Y)</span>
                                  </div>
                               </div>
                               <div className="w-24 h-12 relative group/graph">
                                  <ResponsiveContainer width="100%" height="100%">
                                     <AreaChart data={loc.trend.slice(-4)}>
                                        <Area type="monotone" dataKey="price" stroke="#2563eb" fill="#2563eb33" strokeWidth={2} />
                                     </AreaChart>
                                  </ResponsiveContainer>
                               </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-50">
                               <div className="flex items-center gap-2">
                                  <BarChart3 className="w-4 h-4 text-primary opacity-30" />
                                  <div className="space-y-0.5">
                                     <p className="text-[8px] font-black text-slate-400 uppercase">Rental Yield</p>
                                     <p className="text-xs font-black text-slate-900">{loc.yield}%</p>
                                  </div>
                               </div>
                               <div className="flex items-center gap-2 border-l pl-3">
                                  <TrendingUp className="w-4 h-4 text-primary opacity-30" />
                                  <div className="space-y-0.5">
                                     <p className="text-[8px] font-black text-slate-400 uppercase">Momentum</p>
                                     <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[7px] uppercase px-1.5">Strong</Badge>
                                  </div>
                               </div>
                            </div>

                            <p className="text-[10px] text-slate-500 italic font-medium pt-2 line-clamp-1">
                               "{loc.insight}"
                            </p>
                         </div>
                      </Card>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        {/* 3. CATEGORY FILTER (RELOCATED ABOVE BLOGS) */}
        <div className="w-full overflow-hidden border-t border-b py-8">
           <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex justify-center gap-3 px-4 pb-4">
                 {NEWS_CATEGORIES.map(cat => (
                   <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={cn(
                       "px-8 h-12 rounded-2xl text-[11px] font-black uppercase tracking-[0.1em] transition-all border shadow-sm",
                       activeCategory === cat ? "bg-slate-900 text-white border-slate-900 shadow-xl" : "bg-white text-slate-400 border-slate-100 hover:border-primary/20 hover:text-slate-900"
                     )}
                   >
                     {cat}
                   </button>
                 ))}
              </div>
              <ScrollBar orientation="horizontal" className="translate-y-1" />
           </ScrollArea>
        </div>

        {/* 4. DYNAMIC INTELLIGENCE FEED (Blogs/Articles/News) */}
        <section className="space-y-10">
           <div className="flex flex-col md:flex-row md:items-center justify-between px-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                   <Globe className="w-7 h-7 text-primary" /> 
                   {activeCategory === 'All' ? 'Sector Intelligence Feed' : `${activeCategory} Intelligence`}
                </h3>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
                  {filteredNews.length} Reports available in {activeCategory}
                </p>
              </div>
              <div className="relative w-full md:w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder={`Search in ${activeCategory}...`} 
                  className="pl-11 h-12 rounded-xl bg-white border-2 border-slate-100 shadow-sm focus:border-primary/20" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
           </div>

           {filteredNews.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredNews.map((news) => (
                  <Card key={news.id} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col">
                     <div className="relative aspect-video w-full overflow-hidden">
                        <Image 
                          src={news.image} 
                          fill 
                          alt={news.title} 
                          className="object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute top-4 left-4">
                           <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none px-3 py-1 font-black text-[8px] uppercase tracking-widest shadow-xl">
                              {news.category}
                           </Badge>
                        </div>
                        {news.trending && (
                          <div className="absolute top-4 right-4">
                             <Badge className="bg-primary text-white border-none px-3 py-1 font-black text-[8px] uppercase tracking-widest shadow-xl animate-pulse">
                                <Sparkles className="w-2.5 h-2.5 mr-1" /> Trending
                             </Badge>
                          </div>
                        )}
                     </div>
                     <CardHeader className="p-6 pb-2">
                        <div className="flex items-center justify-between mb-3">
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{news.date}</span>
                           <span className="text-[9px] font-black uppercase text-slate-500 flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> {news.city}</span>
                        </div>
                        <CardTitle className="text-lg font-black text-slate-900 group-hover:text-primary transition-colors leading-tight min-h-[48px]">
                           {news.title}
                        </CardTitle>
                     </CardHeader>
                     <CardContent className="p-6 pt-0 flex-1 flex flex-col justify-between">
                        <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2 italic">
                           "{news.summary}"
                        </p>
                        <div className="pt-4 border-t flex items-center justify-between text-[9px] font-black uppercase text-slate-900">
                           <div className="flex items-center gap-3">
                              <span>{news.source}</span>
                              <span className="flex items-center gap-1 text-slate-400"><Clock className="w-3 h-3" /> {news.readTime}</span>
                           </div>
                           <Button variant="ghost" size="sm" className="h-7 rounded-lg text-primary font-black uppercase text-[9px] tracking-widest gap-1 p-0">
                             Full Insight <ChevronRight className="w-3 h-3" />
                           </Button>
                        </div>
                     </CardContent>
                  </Card>
                ))}
             </div>
           ) : (
             <div className="py-24 text-center bg-white border-2 border-dashed rounded-[3rem] space-y-6">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                   <Search className="w-10 h-10 text-slate-200" />
                </div>
                <div className="space-y-2">
                   <h3 className="text-2xl font-black text-slate-900">No Intelligence Matches</h3>
                   <p className="text-slate-500 max-w-sm mx-auto">We couldn't find any articles in "{activeCategory}" matching your criteria.</p>
                </div>
                <Button onClick={handleResetFilters} className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 shadow-lg">
                   <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
                </Button>
             </div>
           )}
        </section>

        {/* 5. PROPNAVX SUCCESS STORY SECTION (NEW) */}
        <section className="space-y-16 py-12">
           <div className="text-center space-y-4">
              <Badge className="bg-primary/10 text-primary border-none px-4 py-1 font-black text-[10px] uppercase tracking-[0.2em] rounded-lg">Corporate Credibility</Badge>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none">PropNavX <span className="text-primary">Success Story</span></h3>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto">Building trust through innovation, growth, and customer success.</p>
           </div>

           {/* Achievements & Awards */}
           <div className="space-y-8">
              <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-3 px-2">
                 <Trophy className="w-6 h-6 text-yellow-500" /> Achievements & Awards
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {SUCCESS_AWARDS.map((award, i) => (
                   <Card key={i} className="group border-none shadow-xl rounded-[2.5rem] bg-white p-8 hover:shadow-2xl transition-all duration-500 ring-1 ring-slate-100 flex flex-col justify-between">
                      <div className="space-y-4">
                         <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600 shadow-sm border border-yellow-100 group-hover:rotate-12 transition-transform duration-500">
                            <award.icon className="w-8 h-8" />
                         </div>
                         <div className="space-y-1">
                            <Badge className="bg-slate-100 text-slate-500 border-none font-black text-[8px] uppercase px-2 py-0.5">{award.year}</Badge>
                            <h5 className="text-xl font-black text-slate-900 leading-tight">{award.title}</h5>
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest">{award.org}</p>
                         </div>
                         <p className="text-slate-500 text-xs leading-relaxed italic">"{award.desc}"</p>
                      </div>
                      <div className="pt-6 border-t mt-6">
                         <Button variant="ghost" className="p-0 h-auto font-black text-primary uppercase text-[10px] tracking-widest gap-2 hover:bg-transparent">
                            View Citation <ArrowRight className="w-3.5 h-3.5" />
                         </Button>
                      </div>
                   </Card>
                 ))}
              </div>
           </div>

           {/* Timeline & News Grid */}
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Timeline */}
              <div className="lg:col-span-4 space-y-8">
                 <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-3 px-2">
                    <Milestone className="w-6 h-6 text-primary" /> Our Journey
                 </h4>
                 <div className="relative pl-8 space-y-12">
                    <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-200" />
                    {TIMELINE_STEPS.map((step, i) => (
                      <div key={i} className="relative group">
                         <div className="absolute -left-[29px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-primary shadow-xl z-10 group-hover:scale-125 transition-transform" />
                         <div className="space-y-1">
                            <p className="text-xs font-black text-primary">{step.year}</p>
                            <h5 className="text-lg font-black text-slate-900 uppercase tracking-tight">{step.label}</h5>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-2xl" />
                    <div className="relative z-10 space-y-4">
                       <h5 className="text-xs font-black text-primary uppercase tracking-widest">Customer Success</h5>
                       <p className="text-3xl font-black tracking-tight">10,000+</p>
                       <p className="text-xs text-slate-400 font-medium">Happy home buyers and investors served since inception.</p>
                       <div className="flex items-center gap-2 text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase">95% Satisfaction Rate</span>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Media Highlights */}
              <div className="lg:col-span-8 space-y-8">
                 <div className="flex items-center justify-between px-2">
                    <h4 className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
                       <Newspaper className="w-6 h-6 text-primary" /> Media Presence
                    </h4>
                    <Button variant="outline" size="sm" className="rounded-xl h-9 font-black text-[9px] uppercase tracking-widest border-2">
                       Explore All Media
                    </Button>
                 </div>
                 <div className="space-y-6">
                    {MEDIA_HIGHLIGHTS.map((media, i) => (
                      <Card key={i} className="group border-none shadow-lg hover:shadow-xl transition-all duration-300 rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                         <div className="p-8 flex flex-col md:flex-row items-center gap-8">
                            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center shrink-0 border group-hover:bg-primary/10 transition-colors">
                               <Newspaper className="w-10 h-10 text-slate-300 group-hover:text-primary transition-colors" />
                            </div>
                            <div className="flex-1 space-y-3">
                               <div className="flex flex-wrap items-center gap-4">
                                  <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase px-3 py-1">Featured</Badge>
                                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{media.source}</span>
                                  <span className="text-[10px] font-bold text-slate-400 uppercase">{media.date}</span>
                               </div>
                               <h5 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight">{media.headline}</h5>
                               <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 italic">"{media.summary}"</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-slate-100 text-slate-400 hover:text-primary">
                               <ArrowRight className="w-6 h-6" />
                            </Button>
                         </div>
                      </Card>
                    ))}
                 </div>
                 {/* Testimonial Highlight */}
                 <div className="p-10 bg-primary/5 rounded-[3rem] border-2 border-dashed border-primary/20 flex gap-8 items-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl shrink-0 border-2 border-primary/20">
                       <Quote className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                       <p className="text-lg text-slate-700 font-medium leading-relaxed italic">
                          "PropNavX has redefined how we look at property data. Their commitment to transparency is exactly what the Indian market needed."
                       </p>
                       <p className="text-xs font-black text-slate-900 uppercase tracking-widest mt-4">— National Realty Board</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* 6. STRUCTURED GUIDES */}
        <section className="space-y-8">
           <div className="text-center space-y-4">
              <h3 className="text-3xl font-black uppercase tracking-tight">Professional Playbooks</h3>
              <p className="text-slate-500 max-xl mx-auto">Master the real estate process with our end-to-end procedural guides.</p>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {GUIDES.map(guide => (
                <Card key={guide.id} className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 flex flex-col text-center items-center space-y-6">
                   <div className={cn("w-16 h-16 rounded-[2rem] flex items-center justify-center transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110", guide.color)}>
                      <guide.icon className="w-8 h-8" />
                   </div>
                   <div className="space-y-2">
                      <h4 className="font-black text-lg text-slate-900 uppercase tracking-tight">{guide.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">{guide.desc}</p>
                   </div>
                   <Button variant="ghost" className="rounded-xl h-10 px-6 font-black uppercase text-[10px] tracking-widest text-primary hover:bg-primary/5">Explore Guide</Button>
                </Card>
              ))}
           </div>
        </section>

        {/* 7. GOVT SCHEMES & IMPACT */}
        <section className="space-y-8 pt-8">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                 <Landmark className="w-7 h-7 text-primary" /> Govt. Initiatives & Impact
              </h3>
              <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-1.5 font-black uppercase text-[10px]">Real-time Updates</Badge>
           </div>
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {GOV_SCHEMES.map(scheme => (
                <Card key={scheme.id} className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white p-8 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-1000" />
                   <div className="relative z-10 space-y-6">
                      <div className="flex justify-between items-start">
                         <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary shadow-inner">
                            <Info className="w-5 h-5" />
                         </div>
                         <Badge className={cn("border-none text-[8px] font-black uppercase px-2 py-0.5", scheme.status === 'Ongoing' ? 'bg-emerald-500' : 'bg-blue-500')}>
                            {scheme.status}
                         </Badge>
                      </div>
                      <div className="space-y-1">
                         <h4 className="text-xl font-black tracking-tight">{scheme.name}</h4>
                         <p className="text-xs text-slate-400 font-medium">{scheme.city}</p>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed font-light italic">"{scheme.desc}"</p>
                      <div className="pt-4 border-t border-white/10">
                         <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Projected Impact</p>
                         <p className="text-lg font-black text-primary flex items-center gap-2">
                            <ArrowUpRight className="w-5 h-5 text-emerald-400" /> {scheme.impact}
                         </p>
                      </div>
                   </div>
                </Card>
              ))}
           </div>
        </section>

        {/* 8. PLATFORM INTEGRITY INDEX */}
        <section className="py-24 bg-white rounded-[4rem] shadow-sm border ring-1 ring-slate-100 overflow-hidden relative">
           <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
           <div className="container px-12 relative z-10">
              <div className="text-center space-y-4 mb-16">
                 <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">Platform Integrity Index</h3>
                 <p className="text-slate-500 text-lg">Measurable trust built over a decade of real estate innovation.</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                 {MILESTONES.map((m, i) => (
                   <div key={i} className="flex flex-col items-center text-center space-y-4 group">
                      <div className="w-16 h-16 rounded-[2rem] bg-slate-50 text-slate-400 flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-2xl">
                         <m.icon className="w-8 h-8" />
                      </div>
                      <div>
                         <p className="text-4xl font-black text-slate-900 tracking-tighter leading-none">{m.val}</p>
                         <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mt-2">{m.label}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </section>

      </div>

      {/* STICKY COMPARE BAR */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6 animate-in slide-in-from-bottom-10 duration-700">
           <div className="container mx-auto">
              <Card className="bg-slate-900 text-white rounded-[2.5rem] p-6 shadow-3xl border-white/10 flex items-center justify-between gap-10">
                 <div className="flex-1 flex items-center gap-6 overflow-hidden">
                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10 shrink-0">
                       <Maximize2 className="w-6 h-6 text-primary" />
                       <p className="text-[9px] font-black uppercase text-primary mt-1">Compare mode</p>
                    </div>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
                       {compareList.map((id) => {
                         const loc = LOCALITY_DATA.find(l => l.id === id);
                         return (
                           <div key={id} className="relative group shrink-0">
                              <div className="bg-white/5 rounded-2xl p-3 border border-white/10 flex items-center gap-3 min-w-[180px]">
                                 <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Building2 className="w-5 h-5 text-primary" />
                                 </div>
                                 <div className="min-w-0">
                                    <p className="font-bold text-xs truncate">{loc?.name}</p>
                                    <p className="text-[9px] text-primary font-black">₹{loc?.price}/sq.ft</p>
                                 </div>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); toggleCompare(id); }}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
                              >
                                 <X className="w-3 h-3" />
                              </button>
                           </div>
                         );
                       })}
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <Button variant="outline" className="h-14 rounded-2xl border-white/20 text-white font-black uppercase text-[10px] tracking-widest px-8" onClick={() => setCompareList([])}>Clear All</Button>
                    <Button 
                      className="h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[11px] tracking-[0.2em] px-12 shadow-2xl shadow-primary/20"
                      disabled={compareList.length < 2}
                    >
                      Compare Localities <ArrowRight className="w-4 h-4 ml-3" />
                    </Button>
                 </div>
              </Card>
           </div>
        </div>
      )}

      {/* DETAILED ANALYSIS DIALOG */}
      <Dialog open={!!detailedLocality} onOpenChange={() => {setDetailedLocality(null); setComparisonActive(false); setIsChartReady(false);}}>
        <DialogContent className="max-w-6xl w-full rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl bg-slate-50 max-h-[95vh] flex flex-col">
           {detailedLocality && (
             <>
               <div className="bg-slate-900 p-4 sm:p-5 text-white relative shrink-0 border-b border-white/5">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full -mr-24 -mt-24 blur-3xl" />
                  <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-4">
                     <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-primary shadow-inner">
                           <BarChart3 className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5 text-center sm:text-left">
                           <h2 className="text-base sm:text-lg font-black tracking-tight leading-none">{detailedLocality.name} Analytics</h2>
                           <div className="flex items-center justify-center sm:justify-start gap-2">
                              <p className="text-slate-400 font-black uppercase tracking-[0.1em] text-[7px]">{detailedLocality.sub} • {detailedLocality.type}</p>
                              <Badge className="bg-primary/20 text-primary border-none font-black text-[6px] uppercase px-1.5 py-0.5 rounded-md">Score: {detailedLocality.investmentScore}</Badge>
                           </div>
                        </div>
                     </div>
                     <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className={cn("h-8 px-3 rounded-lg border-white/10 text-white hover:bg-white/10 font-black uppercase text-[7px] tracking-widest gap-2 transition-all", comparisonActive ? "bg-primary border-primary text-white" : "")}
                          onClick={() => setComparisonActive(!comparisonActive)}
                        >
                           <Layers className="w-3 h-3" /> {comparisonActive ? "Cancel" : "Compare"}
                        </Button>
                        <Button size="sm" className="h-8 px-3 rounded-lg font-black uppercase text-[7px] tracking-widest gap-2 shadow-xl shadow-primary/20">
                           <Download className="w-3 h-3" /> Report
                        </Button>
                     </div>
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 bg-slate-50">
                  {/* MAIN CHART SECTION */}
                  <div className="space-y-4">
                     <div className="flex items-center justify-between px-1">
                        <h4 className="text-base font-black uppercase tracking-tight flex items-center gap-3">
                           <TrendingUp className="w-5 h-5 text-primary" /> Price Trajectory
                        </h4>
                        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg shadow-inner">
                           {['1Y', '3Y', '5Y', 'All'].map(t => (
                              <button key={t} className="px-3 py-1 rounded-md text-[7px] font-black uppercase tracking-widest hover:bg-white hover:shadow-sm transition-all text-slate-500">
                                 {t}
                              </button>
                           ))}
                        </div>
                     </div>

                     <div className="h-[400px] w-full p-2 flex items-center justify-center overflow-hidden bg-slate-50">
                        {isChartReady ? (
                          <ResponsiveContainer width="100%" height="100%" debounce={100}>
                             <AreaChart data={detailedLocality.trend}>
                                <defs>
                                   <linearGradient id="colorPrice" x1="0" x1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                   </linearGradient>
                                   {comparisonActive && (
                                     <linearGradient id="colorPriceCompare" x1="0" x1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                     </linearGradient>
                                   )}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" />
                                <XAxis 
                                  dataKey="year" 
                                  axisLine={false} 
                                  tickLine={false} 
                                  tick={{fontSize: 9, fontWeight: 900, fill: '#64748b'}} 
                                  dy={10}
                                />
                                <YAxis 
                                  axisLine={false} 
                                  tickLine={false} 
                                  tick={{fontSize: 9, fontWeight: 900, fill: '#64748b'}} 
                                  tickFormatter={(v) => `₹${v/1000}K`}
                                />
                                <RechartsTooltip 
                                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '12px'}}
                                  itemStyle={{fontSize: '11px', fontWeight: '900'}}
                                  labelStyle={{fontSize: '9px', fontWeight: '900', color: '#64748b', marginBottom: '2px', textTransform: 'uppercase'}}
                                />
                                <Area 
                                  type="monotone" 
                                  name={detailedLocality.name}
                                  dataKey="price" 
                                  stroke="#2563eb" 
                                  strokeWidth={3}
                                  fillOpacity={1} 
                                  fill="url(#colorPrice)" 
                                  animationDuration={1500}
                                />
                                {comparisonActive && (
                                   <Area 
                                     type="monotone" 
                                     name="Benchmark Average"
                                     dataKey="growth" 
                                     stroke="#10b981" 
                                     strokeWidth={3}
                                     fillOpacity={1} 
                                     fill="url(#colorPriceCompare)" 
                                   />
                                )}
                                <Legend verticalAlign="top" height={32} align="right" iconType="circle" />
                             </AreaChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="flex flex-col items-center gap-3">
                             <Loader2 className="w-8 h-8 animate-spin text-primary/20" />
                             <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Building View...</p>
                          </div>
                        )}
                     </div>
                  </div>

                  {/* DATA BREAKDOWN TABLE */}
                  <div className="space-y-3">
                     <h4 className="text-base font-black uppercase tracking-tight flex items-center gap-3 px-1 leading-tight">
                        <TableIcon className="w-5 h-5 text-primary" /> Growth Matrix
                     </h4>
                     <div className="rounded-[1.5rem] border overflow-x-auto bg-slate-50">
                        <Table className="bg-slate-50">
                           <TableHeader className="bg-slate-100">
                              <TableRow>
                                 <TableHead className="py-4 pl-8 font-black text-[8px] uppercase text-slate-500">Year</TableHead>
                                 <TableHead className="py-4 text-center font-black text-[8px] uppercase text-slate-500">Avg Price</TableHead>
                                 <TableHead className="py-4 text-center font-black text-[8px] uppercase text-slate-500">Growth Index</TableHead>
                                 <TableHead className="py-4 pr-8 text-right font-black text-[8px] uppercase text-slate-500">Status</TableHead>
                              </TableRow>
                           </TableHeader>
                           <TableBody>
                              {detailedLocality.trend.map((row, i) => (
                                 <TableRow key={row.year} className="hover:bg-slate-100/50 transition-colors border-slate-200">
                                    <TableCell className="py-3 pl-8 font-black text-xs text-slate-900">{row.year}</TableCell>
                                    <TableCell className="py-3 text-center font-black text-xs text-slate-900">₹ {row.price.toLocaleString()}</TableCell>
                                    <TableCell className="py-3 text-center">
                                       {row.growth > 0 ? (
                                          <div className="flex items-center justify-center gap-1 text-emerald-600 font-black text-[10px]">
                                             <ArrowUpRight className="w-3 h-3" /> +{row.growth}%
                                          </div>
                                       ) : row.growth === 0 && i === 0 ? (
                                          <span className="text-slate-400 font-black text-[8px] uppercase">Base</span>
                                       ) : (
                                          <span className="text-slate-400 font-black text-xs">—</span>
                                       )}
                                    </TableCell>
                                    <TableCell className="py-3 pr-8 text-right">
                                       <Badge className={cn("border-none text-[6px] font-black uppercase px-2 py-0.5", row.growth > 20 ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600")}>
                                          {row.growth > 25 ? "Aggressive" : row.growth > 10 ? "Steady" : "Stable"}
                                       </Badge>
                                    </TableCell>
                                 </TableRow>
                              ))}
                           </TableBody>
                        </Table>
                     </div>
                  </div>

                  {/* AI INSIGHTS FOOTER SECTION */}
                  <div className="p-5 bg-primary/5 rounded-[2rem] border-2 border-dashed border-primary/10">
                     <div className="flex flex-col md:flex-row items-center gap-5">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary shadow-sm shrink-0">
                           <Brain className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5 text-center md:text-left">
                           <h5 className="text-base font-black text-slate-900 uppercase tracking-tight leading-tight">AI Strategy Insight</h5>
                           <p className="text-slate-600 font-medium leading-tight italic text-xs">
                              "The data indicates that {detailedLocality.name} reached its peak acceleration phase in 2024. Current growth is stabilizing into a mature premium curve."
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* STICKY DIALOG FOOTER */}
               <div className="p-4 sm:p-5 bg-slate-50 border-t shrink-0 flex flex-row items-center justify-center gap-4">
                  <Button variant="ghost" className="h-9 px-8 rounded-xl font-black uppercase text-[8px] tracking-widest text-slate-500 hover:text-slate-900" onClick={() => setDetailedLocality(null)}>Close</Button>
                  <Button className="h-10 px-10 rounded-xl font-black uppercase text-[8px] tracking-[0.15em] shadow-xl shadow-primary/20">
                    Explore Properties <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </Button>
               </div>
             </>
           )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
