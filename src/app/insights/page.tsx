
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  Legend 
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
  LineChart, 
  Target, 
  ChevronRight, 
  Calendar,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Info,
  Clock,
  History,
  Users,
  CheckCircle2,
  ShieldCheck,
  Palette,
  UserCheck,
  Sparkles,
  FileText,
  Scale,
  RotateCcw
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

// --- MOCK DATA ---
const CITIES = ["Mumbai", "Delhi NCR", "Bangalore", "Pune", "Hyderabad", "Noida"];
const NEWS_CATEGORIES = ["All", "Infrastructure", "Commercial", "Residential", "Home Loan", "Technology", "Investment", "Taxation", "Construction", "Policy Change", "RERA", "Legal"];

const NEWS_FEED = [
  { id: 1, title: "Metro Line 3 Phase 1 Launch: Impact on Bandra Property Prices", summary: "The long-awaited metro connectivity is expected to drive a 15-20% surge in rental yields across Western Suburbs.", category: "Infrastructure", city: "Mumbai", date: "Oct 28, 2024", source: "Market Pulse", readTime: "5 min", trending: true, image: "https://picsum.photos/seed/news1/800/450" },
  { id: 2, title: "RBI Keeps Repo Rate Unchanged: What it Means for Home Buyers", summary: "Steady interest rates provide a window for first-time buyers to lock in home loans before projected 2025 hikes.", category: "Policy Change", city: "National", date: "Oct 26, 2024", source: "FinTech Daily", readTime: "4 min", trending: false, image: "https://picsum.photos/seed/news2/800/450" },
  { id: 3, title: "Data Center Boom in Navi Mumbai: Commercial Real Estate Trends", summary: "Institutional investors are pivoting towards hyperscale data centers, creating a new demand hub in Airoli.", category: "Commercial", city: "Mumbai", date: "Oct 24, 2024", source: "Asset Weekly", readTime: "7 min", trending: true, image: "https://picsum.photos/seed/news3/800/450" },
  { id: 4, title: "Upcoming Luxury Launches in Whitefield Tech Corridor", summary: "Three major A-grade developers have announced premium residential towers in the heart of Bangalore's tech hub.", category: "Residential", city: "Bangalore", date: "Oct 22, 2024", source: "PropNavX Exclusive", readTime: "3 min", trending: false, image: "https://picsum.photos/seed/news4/800/450" },
  { id: 5, title: "Maharashtra Stamp Duty Rebate: A Final Quarter Boost?", summary: "State government considers temporary stamp duty reduction to clear ready-to-move inventory before the fiscal year ends.", category: "Taxation", city: "Mumbai", date: "Oct 20, 2024", source: "Legal Eagle", readTime: "6 min", trending: true, image: "https://picsum.photos/seed/news5/800/450" },
  { id: 6, title: "Jewar Airport Connectivity: Expressway Link Real Estate Surge", summary: "New expressways connecting Noida to the upcoming Jewar airport have led to a 30% spike in plot demand.", category: "Infrastructure", city: "Noida", date: "Oct 18, 2024", source: "Landmark News", readTime: "5 min", trending: false, image: "https://picsum.photos/seed/news6/800/450" },
  { id: 7, title: "RERA 2.0: Enhanced Transparency for Under-Construction Projects", summary: "Stricter monitoring of escrow accounts and mandatory quarterly progress videos proposed in the new regulatory framework.", category: "RERA", city: "National", date: "Oct 15, 2024", source: "Policy Watch", readTime: "8 min", trending: false, image: "https://picsum.photos/seed/news7/800/450" },
  { id: 8, title: "Solar-Powered Townships: The New Sustainable Standard", summary: "Eco-friendly developments in Hyderabad are seeing a 10% premium in pricing due to reduced long-term maintenance costs.", category: "Technology", city: "Hyderabad", date: "Oct 12, 2024", source: "Green Build", readTime: "4 min", trending: true, image: "https://picsum.photos/seed/news8/800/450" },
  { id: 9, title: "Fixed vs Floating Rates: Choosing the Right Home Loan in 2025", summary: "A deep-dive into how global fiscal policies will affect Indian home loan interest rates in the coming year.", category: "Home Loan", city: "National", date: "Oct 10, 2024", source: "Finance Focus", readTime: "10 min", trending: false, image: "https://picsum.photos/seed/news9/800/450" },
  { id: 10, title: "REITs vs Physical Property: A Comparative 2024 Analysis", summary: "Why fractional ownership and REITs are becoming the preferred entry point for young millennial investors.", category: "Investment", city: "National", date: "Oct 08, 2024", source: "Wealth Management", readTime: "12 min", trending: true, image: "https://picsum.photos/seed/news10/800/450" },
  { id: 11, title: "Modular Construction: Reducing Build Time by 40% in Mumbai", summary: "How pre-cast and modular techniques are solving the urban housing shortage by accelerating delivery timelines.", category: "Construction", city: "Mumbai", date: "Oct 05, 2024", source: "Engineers Hub", readTime: "6 min", trending: false, image: "https://picsum.photos/seed/news11/800/450" },
  { id: 12, title: "Understanding Land Title Search: How to Avoid Legal Traps", summary: "A step-by-step guide to conducting independent title verification before buying resale plots in North India.", category: "Legal", city: "Delhi NCR", date: "Oct 01, 2024", source: "Advocate Daily", readTime: "9 min", trending: true, image: "https://picsum.photos/seed/news12/800/450" },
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

const TRENDS_DATA = [
  { month: 'Jan', Mumbai: 18500, Noida: 7200, Bangalore: 9500 },
  { month: 'Mar', Mumbai: 18900, Noida: 7500, Bangalore: 9800 },
  { month: 'May', Mumbai: 19200, Noida: 7800, Bangalore: 10200 },
  { month: 'Jul', Mumbai: 19800, Noida: 8200, Bangalore: 10500 },
  { month: 'Sep', Mumbai: 20500, Noida: 8600, Bangalore: 11000 },
  { month: 'Oct', Mumbai: 21200, Noida: 9100, Bangalore: 11400 },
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

  useEffect(() => {
    setMounted(true);
  }, []);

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

  const filteredSchemes = useMemo(() => {
    return GOV_SCHEMES.filter(s => s.city === selectedCity || selectedCity === 'National');
  }, [selectedCity]);

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSelectedCity('National');
    setSearchTerm('');
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 pb-12">
      <div className="container px-4 max-w-7xl mx-auto space-y-16">
        
        {/* 1. TOP SECTION: FILTER & NAV */}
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

           <div className="w-full lg:max-w-2xl overflow-hidden">
              <ScrollArea className="w-full whitespace-nowrap pb-2">
                 <div className="flex gap-2">
                    {NEWS_CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                          "px-6 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border",
                          activeCategory === cat ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-white text-slate-400 border-slate-100 hover:border-primary/20"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                 </div>
                 <ScrollBar orientation="horizontal" />
              </ScrollArea>
           </div>
        </div>

        {/* 2. PRICE TRENDS (ANALYTICS) */}
        <section className="space-y-8">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                 <LineChart className="w-7 h-7 text-primary" /> Price Trend Analytics
              </h3>
              <div className="flex bg-white p-1 rounded-xl border shadow-sm">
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
           </div>

           <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden ring-1 ring-slate-100">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                 <div className="lg:col-span-8 p-10 border-r border-slate-50">
                    <div className="h-[350px] w-full">
                       <ResponsiveContainer width="100%" height="100%">
                          <RechartsLineChart data={TRENDS_DATA}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                             <XAxis 
                               dataKey="month" 
                               axisLine={false} 
                               tickLine={false} 
                               tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8' }} 
                               dy={10}
                             />
                             <YAxis 
                               axisLine={false} 
                               tickLine={false} 
                               tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8' }}
                               tickFormatter={(val) => `₹${val/1000}k`}
                             />
                             <RechartsTooltip 
                               contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', fontSize: '12px', fontWeight: 'bold' }}
                             />
                             <Legend verticalAlign="top" align="right" iconType="circle" iconSize={8} wrapperStyle={{ paddingBottom: '30px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                             <Line type="monotone" dataKey="Mumbai" stroke="#2563eb" strokeWidth={4} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                             <Line type="monotone" dataKey="Bangalore" stroke="#10b981" strokeWidth={4} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                             <Line type="monotone" dataKey="Noida" stroke="#f59e0b" strokeWidth={4} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                          </RechartsLineChart>
                       </ResponsiveContainer>
                    </div>
                 </div>
                 <div className="lg:col-span-4 p-10 bg-slate-50/50 flex flex-col justify-center space-y-8">
                    <div className="space-y-1">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Regional Performance</p>
                       <h4 className="text-2xl font-black text-slate-900">{selectedCity} Market Health</h4>
                    </div>
                    <div className="space-y-6">
                       <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                          <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase">Avg. Price / Sq.ft</p>
                             <p className="text-2xl font-black text-slate-900">₹ 21,200</p>
                          </div>
                          <div className="flex items-center gap-1 text-emerald-600 font-black text-sm">
                             <ArrowUpRight className="w-4 h-4" /> 12.4%
                          </div>
                       </div>
                       <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                          <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase">Investment Score</p>
                             <p className="text-2xl font-black text-slate-900">8.4 / 10</p>
                          </div>
                          <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black uppercase">High Growth</Badge>
                       </div>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium italic">
                       * Data models are updated weekly based on registered transaction records and inventory flow across the platform.
                    </p>
                 </div>
              </div>
           </Card>
        </section>

        {/* 3. DYNAMIC NEWS FEED (ENHANCED WITH SEARCH & CATEGORIES) */}
        <section className="space-y-8">
           <div className="flex flex-col md:flex-row md:items-center justify-between px-2 gap-6">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                 <Globe className="w-7 h-7 text-primary" /> Sector Intelligence Feed
              </h3>
              <div className="relative w-full md:w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="Search articles, news, topics..." 
                  className="pl-11 h-12 rounded-xl bg-white border-2 border-slate-100 shadow-sm focus:border-primary/20" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
           </div>

           {filteredNews.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                     <CardHeader className="p-8 pb-4">
                        <div className="flex items-center justify-between mb-4">
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{news.date}</span>
                           <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-primary">
                                 <MapPin className="w-2.5 h-2.5" />
                              </div>
                              <span className="text-[9px] font-black uppercase text-slate-500">{news.city}</span>
                           </div>
                        </div>
                        <CardTitle className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight min-h-[56px]">
                           {news.title}
                        </CardTitle>
                     </CardHeader>
                     <CardContent className="p-8 pt-2 flex-1 flex flex-col justify-between">
                        <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3 italic">
                           "{news.summary}"
                        </p>
                        <div className="pt-6 border-t flex items-center justify-between text-[10px] font-black uppercase text-slate-900">
                           <div className="flex items-center gap-4">
                              <span>Source: {news.source}</span>
                              <span className="flex items-center gap-1 text-slate-400"><Clock className="w-3 h-3" /> {news.readTime}</span>
                           </div>
                           <Button variant="ghost" size="sm" className="h-8 rounded-lg text-primary font-black uppercase text-[9px] tracking-widest gap-1 p-0">
                             Full Report <ChevronRight className="w-3 h-3" />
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
                   <p className="text-slate-500 max-w-sm mx-auto">We couldn't find any articles matching your current filter set. Try broadening your search.</p>
                </div>
                <Button onClick={handleResetFilters} className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2">
                   <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
                </Button>
             </div>
           )}
        </section>

        {/* 4. STRUCTURED GUIDES */}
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

        {/* 5. GOVT SCHEMES & IMPACT */}
        <section className="space-y-8 pt-8">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                 <Landmark className="w-7 h-7 text-primary" /> Govt. Initiatives & Impact
              </h3>
              <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-1.5 font-black uppercase text-[10px]">Real-time Updates</Badge>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {filteredSchemes.map(scheme => (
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

        {/* 6. COMPANY MILESTONES (TRUST) */}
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

        {/* 7. TRENDING TOPICS (CHIPS) */}
        <section className="space-y-8 pb-20">
           <div className="text-center">
              <h4 className="text-xl font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Trending Corridors</h4>
              <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                 {["High Growth Corridors", "Best Investment Areas", "Ready to Move Hubs", "Metro Connectivity Yields", "Ultra Luxury Segment", "RERA Compliant Projects", "YEIDA Plots Impact"].map(topic => (
                   <button key={topic} className="px-6 py-3 rounded-2xl bg-white border-2 border-slate-50 font-black text-[10px] uppercase tracking-widest text-slate-500 hover:border-primary hover:text-primary transition-all hover:shadow-xl hover:-translate-y-1">
                      {topic}
                   </button>
                 ))}
              </div>
           </div>
        </section>

      </div>
    </div>
  );
}
