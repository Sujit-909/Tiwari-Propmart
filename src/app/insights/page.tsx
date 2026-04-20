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
  Loader2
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
      // Small delay to allow Dialog entry animation to complete and container to dimension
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
                   {activeCategory === 'All' ? 'Sector Intelligence Feed' : `${activeCategory} Insights`}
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

        {/* 5. STRUCTURED GUIDES */}
        <section className="space-y-8">
           <div className="text-center space-y-4">
              <h3 className="text-3xl font-black uppercase tracking-tight">Professional Playbooks</h3>
              <p className="text-slate-500 max-w-xl mx-auto">Master the real estate process with our end-to-end procedural guides.</p>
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

        {/* 6. GOVT SCHEMES & IMPACT */}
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

        {/* 7. PLATFORM INTEGRITY INDEX */}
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
        <DialogContent className="max-w-6xl w-full rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl bg-white max-h-[95vh] flex flex-col">
           {detailedLocality && (
             <>
               <div className="bg-slate-900 p-8 sm:p-12 text-white relative shrink-0">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl" />
                  <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start gap-8">
                     <div className="space-y-4">
                        <div className="flex items-center gap-3">
                           <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-primary shadow-xl">
                              <BarChart3 className="w-7 h-7" />
                           </div>
                           <div>
                              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">{detailedLocality.name} Analytics</h2>
                              <p className="text-slate-400 font-medium uppercase tracking-[0.2em] text-[10px] mt-2">{detailedLocality.sub} • {detailedLocality.type}</p>
                           </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                           <Badge className="bg-primary text-white border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-xl">
                              Investment Score: {detailedLocality.investmentScore}/100
                           </Badge>
                           <Badge className="bg-emerald-50 text-white border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-xl">
                              Demand: {detailedLocality.demandTrend}
                           </Badge>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <Button 
                          variant="outline" 
                          className={cn("h-14 px-8 rounded-2xl border-white/20 text-white hover:bg-white/10 font-black uppercase text-[10px] tracking-widest gap-2", comparisonActive ? "bg-white/20 border-white" : "")}
                          onClick={() => setComparisonActive(!comparisonActive)}
                        >
                           <Layers className="w-4 h-4" /> {comparisonActive ? "Cancel Comparison" : "Compare Localities"}
                        </Button>
                        <Button className="h-14 px-8 rounded-2xl font-black uppercase text-[10px] tracking-widest gap-2 shadow-2xl shadow-primary/20">
                           <Download className="w-4 h-4" /> Download Intelligence Report
                        </Button>
                     </div>
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto custom-scrollbar p-8 sm:p-12 space-y-12 bg-white">
                  {/* MAIN CHART SECTION */}
                  <div className="space-y-8">
                     <div className="flex items-center justify-between">
                        <h4 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                           <TrendingUp className="w-6 h-6 text-primary" /> Price Trajectory (2020-2026)
                        </h4>
                        <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border">
                           {['1Y', '3Y', '5Y', 'All'].map(t => (
                              <button key={t} className="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-white transition-all text-slate-500">
                                 {t}
                              </button>
                           ))}
                        </div>
                     </div>

                     <div className="h-[400px] w-full bg-slate-50 rounded-[2.5rem] border border-slate-100 p-8 flex items-center justify-center overflow-hidden">
                        {isChartReady ? (
                          <ResponsiveContainer width="100%" height="100%" debounce={100}>
                             <AreaChart data={detailedLocality.trend}>
                                <defs>
                                   <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                   </linearGradient>
                                   {comparisonActive && (
                                     <linearGradient id="colorPriceCompare" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                     </linearGradient>
                                   )}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis 
                                  dataKey="year" 
                                  axisLine={false} 
                                  tickLine={false} 
                                  tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} 
                                  dy={10}
                                />
                                <YAxis 
                                  axisLine={false} 
                                  tickLine={false} 
                                  tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} 
                                  tickFormatter={(v) => `₹${v/1000}K`}
                                />
                                <RechartsTooltip 
                                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '16px'}}
                                  itemStyle={{fontSize: '12px', fontWeight: '900'}}
                                  labelStyle={{fontSize: '10px', fontWeight: '900', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase'}}
                                />
                                <Area 
                                  type="monotone" 
                                  name={detailedLocality.name}
                                  dataKey="price" 
                                  stroke="#2563eb" 
                                  strokeWidth={4}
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
                                     strokeWidth={4}
                                     fillOpacity={1} 
                                     fill="url(#colorPriceCompare)" 
                                   />
                                )}
                                <Legend verticalAlign="top" height={36} align="right" iconType="circle" />
                             </AreaChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="flex flex-col items-center gap-4">
                             <Loader2 className="w-10 h-10 animate-spin text-primary/20" />
                             <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Constructing Analytics...</p>
                          </div>
                        )}
                     </div>
                  </div>

                  {/* DATA BREAKDOWN TABLE */}
                  <div className="space-y-8">
                     <h4 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                        <TableIcon className="w-6 h-6 text-primary" /> Year-on-Year Growth Matrix
                     </h4>
                     <div className="rounded-[2rem] border overflow-x-auto shadow-sm bg-white">
                        <Table>
                           <TableHeader className="bg-slate-50/80">
                              <TableRow>
                                 <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400">Financial Year</TableHead>
                                 <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400">Avg Price (₹)</TableHead>
                                 <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400">Growth Index (%)</TableHead>
                                 <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400">Market Status</TableHead>
                              </TableRow>
                           </TableHeader>
                           <TableBody>
                              {detailedLocality.trend.map((row, i) => (
                                 <TableRow key={row.year} className="hover:bg-slate-50 transition-colors">
                                    <TableCell className="py-5 pl-10 font-black text-sm text-slate-900">{row.year}</TableCell>
                                    <TableCell className="py-5 text-center font-black text-sm text-slate-900">₹ {row.price.toLocaleString()}</TableCell>
                                    <TableCell className="py-5 text-center">
                                       {row.growth > 0 ? (
                                          <div className="flex items-center justify-center gap-1.5 text-emerald-600 font-black text-xs">
                                             <ArrowUpRight className="w-3.5 h-3.5" /> +{row.growth}%
                                          </div>
                                       ) : row.growth === 0 && i === 0 ? (
                                          <span className="text-slate-400 font-black text-[10px] uppercase">Base Year</span>
                                       ) : (
                                          <span className="text-slate-400 font-black text-xs">—</span>
                                       )}
                                    </TableCell>
                                    <TableCell className="py-5 pr-10 text-right">
                                       <Badge className={cn("border-none text-[8px] font-black uppercase px-3 py-1", row.growth > 20 ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500")}>
                                          {row.growth > 25 ? "Aggressive" : row.growth > 10 ? "Steady" : "Stable"}
                                       </Badge>
                                    </TableCell>
                                 </TableRow>
                              ))}
                           </TableBody>
                        </Table>
                     </div>
                  </div>

                  {/* AI INSIGHTS FOOTER SECTION (WITHIN BODY) */}
                  <div className="p-10 bg-primary/5 rounded-[3rem] border-2 border-dashed border-primary/10">
                     <div className="flex flex-col md:flex-row items-center gap-10">
                        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-primary shadow-2xl shrink-0">
                           <Brain className="w-10 h-10" />
                        </div>
                        <div className="space-y-3 text-center md:text-left">
                           <h5 className="text-2xl font-black text-slate-900 uppercase tracking-tight">AI Strategy Insight</h5>
                           <p className="text-slate-600 font-medium leading-relaxed italic max-w-3xl">
                              "The data indicates that {detailedLocality.name} reached its peak acceleration phase in 2024. Current growth is stabilizing into a mature premium curve. We recommend holding for at least another 24 months to capitalize on the upcoming metro phase 2 spillover."
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* STICKY DIALOG FOOTER */}
               <DialogFooter className="p-8 bg-slate-50 border-t shrink-0 flex flex-col sm:flex-row gap-4">
                  <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs tracking-widest text-slate-500" onClick={() => setDetailedLocality(null)}>Close Analytics</Button>
                  <Button className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-primary/30">
                    View Verified Properties in {detailedLocality.name} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
               </DialogFooter>
             </>
           )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
