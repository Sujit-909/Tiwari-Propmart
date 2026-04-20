"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  Search, 
  ShieldCheck, 
  MapPin, 
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Building2,
  Banknote,
  EyeOff,
  Home,
  Zap,
  Clock,
  TrendingUp,
  Target,
  Check,
  Mic,
  ChevronDown,
  Plus,
  Globe,
  Brain,
  LineChart,
  Layers,
  Star,
  Award,
  ShieldAlert,
  UserCheck,
  Maximize2
} from 'lucide-react';
import Link from 'next/link';
import HeroCarousel from '@/components/layout/HeroCarousel';
import PropertyCardLight from '@/components/property/PropertyCardLight';
import { Checkbox } from '@/components/ui/checkbox';
import FloatingSearchInterface from '@/components/search/FloatingSearchInterface';

const LIGHTWEIGHT_PROPERTIES: any[] = [
  {
    id: "PV10241",
    name: "Oberoi Sky City",
    locality: "Borivali East",
    city: "Mumbai",
    postedBy: "Builder",
    postedTime: "2 hours ago",
    price: "4.2 Cr",
    type: "3 BHK",
    roi: "8.5%",
    risk: "Low",
    developer: "Oberoi Realty",
    demand: "High",
    verified: true
  },
  {
    id: "PV10242",
    name: "Lodha Park",
    locality: "Worli",
    city: "Mumbai",
    postedBy: "Agent",
    postedTime: "5 hours ago",
    price: "8.5 Cr",
    type: "4 BHK",
    roi: "7.2%",
    risk: "Low",
    developer: "Lodha Group",
    demand: "Trending",
    verified: true
  },
  {
    id: "PV10243",
    name: "Piramal Aranya",
    locality: "Byculla",
    city: "Mumbai",
    postedBy: "Owner",
    postedTime: "1 day ago",
    price: "5.8 Cr",
    type: "3 BHK",
    roi: "9.1%",
    risk: "Medium",
    developer: "Piramal Realty",
    demand: "New",
    verified: true
  }
];

const SEARCH_TABS = [
  { id: 'buy', label: 'Buy', icon: Banknote },
  { id: 'rent', label: 'Rent', icon: Zap },
  { id: 'commercial', label: 'Commercial', icon: Building2 },
  { id: 'new-projects', label: 'New Projects', icon: Home },
  { id: 'yeida', label: 'YEIDA', icon: Sparkles, special: true },
];

const NEARBY_OPTIONS = [
  { id: 'metro', label: 'Near Metro' },
  { id: 'bus', label: 'Near Bus Stop' },
  { id: 'school', label: 'Near School' },
  { id: 'hospital', label: 'Near Hospital' },
  { id: 'office', label: 'Near Office Hub' },
  { id: 'mall', label: 'Shopping Malls' },
  { id: 'park', label: 'Parks/Greenery' },
  { id: 'bank', label: 'Banks/ATMs' },
];

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budget, setBudget] = useState([500]);
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO SECTION */}
        <section className="relative w-full bg-background">
          <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative border-b">
            <HeroCarousel />
          </div>

          {/* SEARCH CONSOLE */}
          <div className="container relative z-40 mt-12 px-4 pb-12">
            <div className="max-w-[1150px] mx-auto">
              <Card className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 ring-1 ring-slate-100 overflow-hidden p-4 md:p-6">
                
                {/* TABS ROW */}
                <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-x-auto no-scrollbar">
                  <Tabs defaultValue="buy" className="w-auto" onValueChange={setActiveIntent}>
                    <TabsList className="bg-transparent p-0 h-auto gap-2 justify-start">
                      {SEARCH_TABS.map((tab) => (
                        <TabsTrigger 
                          key={tab.id}
                          value={tab.id} 
                          className={cn(
                            "flex items-center gap-2 h-9 px-4 rounded-full font-black text-[9px] uppercase tracking-widest transition-all border border-transparent shrink-0",
                            "data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-md",
                            "data-[state=inactive]:text-slate-500 data-[state=inactive]:hover:bg-slate-50",
                            tab.special && "ring-1 ring-primary/50"
                          )}
                        >
                          <tab.icon className="w-3 h-3" />
                          {tab.label}
                          {tab.special && <Badge className="ml-1.5 h-3.5 px-1 bg-primary text-white text-[6px] font-black border-none uppercase">Special</Badge>}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>

                  <div className="flex items-center gap-4 px-2 shrink-0">
                    <Link href="/post" className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-primary hover:text-primary/80 transition-colors border-r pr-4 border-slate-100">
                      <Plus className="w-3.5 h-3.5" /> Free Property Post
                    </Link>
                    <Link href="/services" className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">
                      <Sparkles className="w-3.5 h-3.5 text-accent" /> Service Plan
                    </Link>
                  </div>
                </div>

                {/* MAIN SEARCH ROW */}
                <div className="flex flex-col lg:flex-row items-end gap-3 mb-5">
                  <div className="flex-1 w-full space-y-1">
                    <Label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-primary bg-primary/10 w-fit px-2 py-0.5 rounded">
                      <MapPin className="w-2.5 h-2.5" /> Property Location
                    </Label>
                    <div className="relative group">
                      <Input 
                        placeholder="Search City, Locality, Project, or Landmark..." 
                        className="h-11 rounded-xl border-none bg-slate-50/50 text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-primary/10 transition-all shadow-inner pr-20" 
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-white hover:text-primary transition-all"><Mic className="w-3 h-3" /></button>
                        <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-white hover:text-primary transition-all"><Target className="w-3 h-3" /></button>
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-52 space-y-1">
                    <Label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-slate-400 px-1"><Building2 className="w-2.5 h-2.5" /> Property Type</Label>
                    <Select defaultValue="apartments">
                      <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-none font-bold text-xs shadow-inner">
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-none shadow-2xl ring-1 ring-slate-100">
                        <SelectItem value="apartments">Flats / Apartments</SelectItem>
                        <SelectItem value="villas">Independent Villas</SelectItem>
                        <SelectItem value="plots">Plots / Land</SelectItem>
                        <SelectItem value="commercial">Commercial Space</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="w-full lg:w-52 space-y-1.5">
                    <div className="flex justify-between items-center px-1">
                      <Label className="text-[9px] font-black uppercase tracking-wider text-slate-400">Budget Spectrum</Label>
                      <span className="text-[9px] font-black text-slate-900 px-2 py-0.5 bg-primary/10 rounded border border-primary/20">Max ₹{budget[0]} L</span>
                    </div>
                    <div className="h-11 flex items-center px-4 bg-slate-50/50 rounded-xl shadow-inner">
                      <Slider value={budget} min={20} max={1000} step={10} onValueChange={setBudget} className="cursor-pointer" />
                    </div>
                  </div>

                  <Button className="h-11 w-full lg:w-auto px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-[10px] uppercase tracking-widest gap-2 shadow-lg transition-transform hover:scale-[1.02] shrink-0">
                    <Search className="w-4 h-4" /> Search
                  </Button>
                </div>

                {/* INTELLIGENCE ROW */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-4 border-slate-50">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Popover>
                      <PopoverTrigger asChild>
                        <button className="flex items-center gap-2 h-8 px-4 rounded-full border border-slate-100 bg-slate-50 font-black text-[9px] uppercase tracking-widest hover:border-primary transition-all text-slate-600">
                          <MapPin className="w-3 h-3 text-primary" />
                          {selectedNearby.length > 0 ? `Nearby (${selectedNearby.length})` : 'Nearby Intelligence'}
                          <ChevronDown className="w-2.5 h-2.5 opacity-50" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-64 p-3 rounded-[1.5rem] bg-white border border-slate-100 shadow-3xl z-50 ring-1 ring-slate-100">
                        <div className="space-y-2">
                          <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1 px-1">Proximity Filters</p>
                          <div className="grid grid-cols-1 gap-0.5">
                            {NEARBY_OPTIONS.map((opt) => (
                              <div key={opt.id} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg transition-all cursor-pointer group" onClick={() => toggleNearby(opt.id)}>
                                <Checkbox id={opt.id} checked={selectedNearby.includes(opt.id)} onCheckedChange={() => toggleNearby(opt.id)} className="h-4 w-4 rounded-md" />
                                <Label htmlFor={opt.id} className="text-[11px] font-bold text-slate-600 group-hover:text-slate-900 cursor-pointer">{opt.label}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>

                    <button onClick={() => setIsVerifiedOnly(!isVerifiedOnly)} className={cn("flex items-center gap-2.5 h-8 px-4 rounded-full border transition-all font-black text-[9px] uppercase tracking-widest", isVerifiedOnly ? "bg-primary/10 border-primary text-slate-900 shadow-sm" : "bg-slate-50 border-slate-100 text-slate-400")}>
                      <div className={cn("w-3.5 h-3.5 rounded-full border flex items-center justify-center", isVerifiedOnly ? "border-primary bg-primary" : "border-slate-300")}>{isVerifiedOnly && <Check className="w-2 h-2 text-white" />}</div>
                      <ShieldCheck className="w-3.5 h-3.5" /> Legally Verified Only
                    </button>

                    <button onClick={() => setIsSkipSeen(!isSkipSeen)} className={cn("flex items-center gap-2.5 h-8 px-4 rounded-full border transition-all font-black text-[9px] uppercase tracking-widest", isSkipSeen ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-slate-50 border-slate-100 text-slate-400")}>
                      <div className={cn("w-3.5 h-3.5 rounded-full border flex items-center justify-center", isSkipSeen ? "border-white bg-white" : "border-slate-300")}>{isSkipSeen && <Check className="w-2 h-2 text-slate-900" />}</div>
                      <EyeOff className="w-3.5 h-3.5" /> Skip Seen
                    </button>
                  </div>
                  <p className="text-[9px] font-medium text-slate-400 text-center md:text-right">
                    <span className="text-primary font-black uppercase mr-1.5">Tip:</span> 
                    Filter by "Infrastructure" to see projects near Expressways.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* STATS STRIP SECTION */}
        <section className="py-12 bg-white">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { val: "35L+", label: "Verified Listings", icon: ShieldCheck },
                { val: "850+", label: "Cities Covered", icon: Globe },
                { val: "2.1Cr+", label: "Trusted Users", icon: Users },
                { val: "100%", label: "Transparency", icon: CheckCircle2 }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-2 group">
                   <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <stat.icon className="w-6 h-6" />
                   </div>
                   <div className="text-3xl font-black text-slate-900 tracking-tighter">{stat.val}</div>
                   <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DISCOVERY HUB */}
        <section className="py-20 bg-slate-50/50">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-2">
                <Badge variant="outline" className="py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[9px]">
                  Metadata Discovery Architecture
                </Badge>
                <h3 className="text-3xl font-black font-headline text-slate-900 tracking-tight leading-none">
                  Recommended <span className="text-primary">Discoveries</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-lg text-base">Lightweight, insight-first property units optimized for high speed discovery.</p>
              </div>
              <Link href="/search">
                <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-12 px-6 text-xs shadow-sm">
                   Explore Full Lifecycle <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {LIGHTWEIGHT_PROPERTIES.map((prop) => (
                <PropertyCardLight key={prop.id} property={prop} />
              ))}
            </div>
          </div>
        </section>

        {/* VISION & MISSION SECTION */}
        <section className="py-24 bg-white overflow-hidden relative">
          <div className="container px-4 max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              <div className="space-y-10">
                <div className="space-y-4">
                  <Badge className="bg-primary text-white border-none uppercase font-black tracking-[0.2em] text-[10px] px-4 py-1.5">Our Vision 🌟</Badge>
                  <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 leading-[1.1] tracking-tight">
                    Redefining real estate through <span className="text-primary">trust and intelligence.</span>
                  </h2>
                  <p className="text-xl text-slate-500 leading-relaxed font-light italic">
                    "To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless."
                  </p>
                </div>
                
                <div className="p-10 bg-slate-900 text-white rounded-[3rem] shadow-2xl relative group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                    <Target className="w-40 h-40" />
                  </div>
                  <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                    <Award className="w-8 h-8 text-primary" /> Our Mission 🎯
                  </h3>
                  <div className="space-y-6">
                    {[
                      "Eliminate fake listings with a fully verified marketplace",
                      "Empower users with AI-driven, data-backed decisions",
                      "Simplify the property journey from search to closure",
                      "Integrate professionals on a single unified platform",
                      "Deliver a secure, technology-first experience"
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <div className="mt-1.5 w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <p className="text-lg text-slate-300 font-light">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Why Choose PropNavX</h3>
                  <h4 className="text-3xl font-black font-headline text-slate-900">Our Key Differentiators</h4>
                  <p className="text-slate-500 font-medium">We leverage cutting-edge technology to bring unparalleled value to the Indian real estate market.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { 
                      t: "Intelligence First", 
                      d: "AI property scoring, price trends, and demand insights based on real-time behavior.", 
                      i: Brain,
                      points: ["Smart behavior-based picks", "Predictive price trends"]
                    },
                    { 
                      t: "Trust & Transparency", 
                      d: "Verified listings and sellers with advanced document validation and risk scoring.", 
                      i: ShieldCheck,
                      points: ["Fraud identification", "Document validation"]
                    },
                    { 
                      t: "Data Decisions", 
                      d: "Locality insights, price trends, and rental yield analytics for smart investments.", 
                      i: LineChart,
                      points: ["Historical property data", "Investment analytics"]
                    },
                    { 
                      t: "Complete Ecosystem", 
                      d: "Agents, builders, and service providers all integrated into one secure platform.", 
                      i: Layers,
                      points: ["Immersive virtual tours", "End-to-end journey"]
                    }
                  ].map((item, i) => (
                    <div key={i} className="space-y-4 p-6 rounded-3xl border border-slate-100 hover:shadow-xl transition-all duration-300 bg-white">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center">
                        <item.i className="w-5 h-5" />
                      </div>
                      <h5 className="text-lg font-black text-slate-900">{item.t}</h5>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.d}</p>
                      <div className="pt-2 space-y-1.5">
                         {item.points.map((p, idx) => (
                           <div key={idx} className="flex items-center gap-2 text-[10px] font-bold text-slate-700 uppercase tracking-tighter">
                             <div className="w-1 h-1 rounded-full bg-primary" /> {p}
                           </div>
                         ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US - NUMBERED GRID */}
        <section className="py-24 bg-slate-50/30 border-y">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
               <Badge className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black text-[10px] uppercase tracking-widest">Platform Commitments</Badge>
               <h3 className="text-4xl font-black font-headline text-slate-900">Experience a <span className="text-primary">Superior</span> Property Journey</h3>
               <p className="text-slate-500 text-lg font-light leading-relaxed">We are committed to delivering a smarter, safer, and more transparent property experience for every user.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {[
                 { num: "01", title: "100% Verified Listings", desc: "No fake or misleading properties—only authentic and validated listings.", icon: ShieldCheck },
                 { num: "02", title: "Smarter Decisions with AI", desc: "Get insights on pricing, demand, and property value before making a move.", icon: Brain },
                 { num: "03", title: "Faster & Easier Journey", desc: "From search to site visit to closure—all managed seamlessly.", icon: Zap },
                 { num: "04", title: "Transparent & Secure", desc: "Clear information, verified documents, and safe communication channels.", icon: ShieldAlert },
                 { num: "05", title: "Access to Verified Experts", desc: "Connect with trusted agents, builders, and property managers.", icon: UserCheck },
                 { num: "06", title: "Advanced Experience", desc: "AI search, map-based exploration, and intelligent recommendations.", icon: Maximize2 }
               ].map((item, i) => (
                 <div key={i} className="group relative pt-8">
                    <span className="absolute top-0 left-0 text-6xl font-black text-primary/5 transition-colors group-hover:text-primary/10 select-none">
                       {item.num}
                    </span>
                    <div className="relative space-y-3">
                       <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors">{item.title}</h4>
                       <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* VISION & CRM LAYER */}
        <section className="py-24 bg-white">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
              <div className="flex-1 space-y-8">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-full text-primary font-black text-[10px] uppercase tracking-widest">
                  <Sparkles className="w-3 h-3" /> The CRM Architecture
                </div>
                <h2 className="text-4xl md:text-6xl font-black font-headline text-slate-900 tracking-tight leading-[1.1]">
                  Every Interaction <span className="text-primary">Tracked</span>
                </h2>
                <p className="text-2xl text-slate-600 leading-relaxed font-light max-w-2xl">
                  Our system records every call, chat, and site tour in a secure audit trail. No more manual logs or lost leads.
                </p>
              </div>
              <div className="flex-1 space-y-10">
                 <div className="space-y-12">
                   <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                     <Target className="w-6 h-6 text-primary" /> Lifecycle Governance
                   </h3>
                   <div className="grid grid-cols-1 gap-8">
                     {[
                       "Zero Fake Listings: All units validated via RERA + Title search",
                       "Lifecycle Tracking: Audit trail from Tour Requested to Closing",
                       "High-Performance Cards: Speed-optimized metadata chips",
                       "AI decision Logic: Reasoning provided for every match"
                     ].map((item, i) => (
                       <div key={i} className="flex gap-6 items-start group">
                          <div className="mt-1.5 flex-shrink-0 w-8 h-8 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-sm">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <span className="text-xl font-medium text-slate-700 font-light leading-tight group-hover:text-primary transition-colors">{item}</span>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#020817] text-white py-20">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                    <Sparkles className="text-white w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black tracking-tight text-white">PropNavX</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  PropVerse AI, a PropNavX initiative, is India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
                </p>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-lg text-white">Platform</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li><Link href="/search?type=buy" className="hover:text-primary transition-colors">Buy Property</Link></li>
                  <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">For Tenants</Link></li>
                  <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                  <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial Space</Link></li>
                </ul>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-lg text-white">PropNavX Solutions</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Agents</Link></li>
                  <li><Link href="/services" className="hover:text-primary transition-colors">Service Marketplace</Link></li>
                  <li><Link href="/insights" className="hover:text-primary transition-colors">Market Insights</Link></li>
                  <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">Price Predictor</Link></li>
                </ul>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-lg text-white">Contact Us</h4>
                <p className="text-slate-400 text-sm">
                  Join the legacy of trust. Stay updated with the latest market trends.
                </p>
                <div className="flex gap-2">
                  <Input 
                    className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 h-11 rounded-lg" 
                    placeholder="Email Address" 
                  />
                  <Button className="bg-[#4DB6AC] hover:bg-[#3d9a91] text-white px-6 h-11 rounded-lg font-bold">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="pt-12 mt-12 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              <p>© 2024 PropNavX Real Estate. High Performance Metadata Hub.</p>
              <div className="flex gap-8">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Platform Terms</Link>
              </div>
            </div>
          </div>
        </footer>

        <FloatingSearchInterface 
          isOpen={isSearchOpen} 
          onOpenChange={setIsSearchOpen} 
        />
      </TooltipProvider>
    </div>
  );
}
