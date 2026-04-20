
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
  Maximize2,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Phone,
  Calendar,
  Navigation,
  Mail
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import HeroCarousel from '@/components/layout/HeroCarousel';
import { Checkbox } from '@/components/ui/checkbox';
import FloatingSearchInterface from '@/components/search/FloatingSearchInterface';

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
          <div className="container relative z-40 mt-12 px-4 pb-12 mx-auto">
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
                          {selectedNearby.length > 0 ? `Nearby (${selectedNearby.length})` : 'Nearby'}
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

        {/* SCALE METRICS SECTION */}
        <section className="py-16 bg-white overflow-hidden">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { val: "35L+", label: "Verified Listings", icon: ShieldCheck, sub: "Updated real-time" },
                { val: "850+", label: "Cities Covered", icon: Globe, sub: "Pan-India presence" },
                { val: "2.1Cr+", label: "Trusted Users", icon: Users, sub: "Active monthly visits" },
                { val: "100%", label: "Transparency", icon: CheckCircle2, sub: "Legally vetted units" }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-3 group">
                   <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-2 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                      <stat.icon className="w-7 h-7" />
                   </div>
                   <div>
                     <div className="text-4xl font-black text-slate-900 tracking-tighter leading-none">{stat.val}</div>
                     <div className="text-xs font-black uppercase text-slate-500 tracking-widest mt-2">{stat.label}</div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-tighter">{stat.sub}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR PURPOSE SECTION */}
        <section className="py-32 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full -mr-48 -mt-48 blur-[120px]" />
          <div className="container px-4 max-w-7xl mx-auto relative z-10">
            <div className="max-w-3xl space-y-8 text-center md:text-left mx-auto md:mx-0">
              <Badge className="bg-primary text-white border-none uppercase font-black tracking-[0.3em] text-[10px] px-5 py-2 rounded-xl shadow-lg w-fit">Our Vision 🌟</Badge>
              <h2 className="text-5xl md:text-7xl font-black font-headline text-slate-900 leading-[1.05] tracking-tighter">
                Redefining <span className="text-primary">Trust</span> through Intelligence.
              </h2>
              <p className="text-2xl text-slate-500 leading-relaxed font-light italic border-l-4 border-primary pl-8 py-2">
                "To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless."
              </p>
            </div>
          </div>
        </section>

        {/* OUR MISSION & CLARITY SECTION */}
        <section className="py-32 bg-slate-50/50 relative overflow-hidden border-y border-slate-100">
          <div className="container px-4 max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="p-12 bg-white text-slate-900 rounded-[4rem] shadow-xl relative overflow-hidden group ring-1 ring-slate-200">
                  <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                    <Target className="w-64 h-64 text-primary" />
                  </div>
                  <div className="relative z-10 space-y-10">
                    <div className="space-y-2">
                       <h3 className="text-3xl md:text-4xl font-black font-headline flex items-center gap-4">
                        <Sparkles className="w-10 h-10 text-primary" /> Our Mission 🎯
                      </h3>
                      <p className="text-slate-500 font-medium text-lg">Building the gold standard for real estate tech.</p>
                    </div>
                    <div className="space-y-6">
                      {[
                        "Eliminate fake listings with a fully verified marketplace",
                        "Empower users with AI-driven, data-backed decisions",
                        "Simplify the property journey from search to closure",
                        "Integrate professionals on a single unified platform",
                        "Deliver a secure, technology-first experience"
                      ].map((item, i) => (
                        <div key={i} className="flex gap-5 items-start group/item">
                          <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <p className="text-lg text-slate-600 font-medium leading-tight group-hover/item:text-slate-900 transition-colors">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                <h3 className="text-3xl md:text-5xl font-black font-headline text-slate-900 leading-tight text-center lg:text-left">
                  Driving <span className="text-primary">Clarity</span> in a Complex Market
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="p-10 bg-white rounded-[3rem] border border-slate-100 flex flex-col items-center text-center space-y-4 shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-2">
                      <Target className="w-8 h-8" />
                    </div>
                    <h5 className="font-black text-xl uppercase tracking-tight text-slate-900">User Centric</h5>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">Decisions driven by your specific lifestyle needs and behaviors.</p>
                  </div>
                  <div className="p-10 bg-white rounded-[3rem] border border-slate-100 flex flex-col items-center text-center space-y-4 shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-2">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h5 className="font-black text-xl uppercase tracking-tight text-slate-900">100% Vetted</h5>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">Rigorous multi-layer verification for every listing on the platform.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KEY DIFFERENTIATORS GRID */}
        <section className="py-24 bg-white">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
              <Badge className="bg-primary/5 text-primary border-primary/20 px-6 py-2 font-black text-[10px] uppercase tracking-[0.3em] rounded-xl">Market Advantage</Badge>
              <h3 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tight leading-tight">Our Key <span className="text-primary">Differentiators</span></h3>
              <p className="text-slate-500 text-xl font-light leading-relaxed">Leveraging industrial-grade intelligence to bring unparalleled value to the Indian market.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                { 
                  t: "Intelligence First", 
                  d: "AI property scoring, price trends, and demand insights based on real-time behavior.", 
                  i: Brain,
                  color: "bg-blue-50 text-blue-600",
                  points: ["Smart behavior-based picks", "Predictive price trends"]
                },
                { 
                  t: "Trust & Transparency", 
                  d: "Verified listings and sellers with advanced document validation and risk scoring.", 
                  i: ShieldCheck,
                  color: "bg-emerald-50 text-emerald-600",
                  points: ["Fraud identification", "Document validation"]
                },
                { 
                  t: "Data Decisions", 
                  d: "Locality insights, price trends, and rental yield analytics for smart investments.", 
                  i: LineChart,
                  color: "bg-indigo-50 text-indigo-600",
                  points: ["Historical property data", "Investment analytics"]
                },
                { 
                  t: "Complete Ecosystem", 
                  d: "Agents, builders, and service providers all integrated into one secure platform.", 
                  i: Layers,
                  color: "bg-amber-50 text-amber-600",
                  points: ["Immersive virtual tours", "End-to-end journey"]
                }
              ].map((item, i) => (
                <Card key={i} className="group p-10 border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 hover:shadow-2xl transition-all duration-500">
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110", item.color)}>
                      <item.i className="w-8 h-8" />
                    </div>
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <h5 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight">{item.t}</h5>
                        <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.d}</p>
                      </div>
                      <div className="flex flex-wrap gap-3 pt-2">
                         {item.points.map((p, idx) => (
                           <div key={idx} className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-tighter bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                             <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {p}
                           </div>
                         ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* THE PROPNAVX ADVANTAGE */}
        <section className="py-32 bg-slate-50/30 border-y border-slate-100">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-4xl mx-auto mb-24 space-y-6">
               <Badge className="bg-primary/5 text-primary border-primary/20 px-6 py-2 font-black text-[10px] uppercase tracking-[0.3em] rounded-xl">Commitment Framework</Badge>
               <h3 className="text-5xl md:text-6xl font-black font-headline text-slate-900 tracking-tighter leading-none">The PropNavX <span className="text-primary">Advantage</span></h3>
               <p className="text-slate-500 text-2xl font-light leading-relaxed">Setting a new benchmark for the real estate experience in India.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { num: "01", title: "100% Verified Listings", desc: "No fake or misleading properties—only authentic and validated listings.", icon: ShieldCheck },
                 { num: "02", title: "Smarter Decisions with AI", desc: "Get insights on pricing, demand, and property value before making a move.", icon: Brain },
                 { num: "03", title: "Faster & Easier Journey", desc: "From search to site visit to closure—all managed seamlessly.", icon: Zap },
                 { num: "04", title: "Transparent & Secure", desc: "Clear information, verified documents, and safe communication channels.", icon: ShieldAlert },
                 { num: "05", title: "Access to Verified Experts", desc: "Connect with trusted agents, builders, and property managers.", icon: UserCheck },
                 { num: "06", title: "Advanced Experience", desc: "AI search, map-based exploration, and intelligent recommendations.", icon: Maximize2 }
               ].map((item, i) => (
                 <Card key={i} className="group relative bg-white border-none shadow-sm rounded-[2.5rem] p-10 overflow-hidden ring-1 ring-slate-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                    <span className="absolute -top-4 -left-4 text-9xl font-black text-slate-500/5 group-hover:text-primary/10 transition-all duration-700 select-none">
                       {item.num}
                    </span>
                    <div className="relative z-10 space-y-6">
                       <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm border border-primary/10">
                         <item.icon className="w-8 h-8" />
                       </div>
                       <div className="space-y-3">
                         <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight">{item.title}</h4>
                         <p className="text-slate-500 text-lg font-medium leading-relaxed">{item.desc}</p>
                       </div>
                       <div className="pt-4 flex items-center gap-2 text-[10px] font-black uppercase text-primary tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">
                         Explore Feature <ArrowRight className="w-4 h-4" />
                       </div>
                    </div>
                 </Card>
               ))}
            </div>
          </div>
        </section>

        {/* CRM / GOVERNANCE LAYER */}
        <section className="py-32 bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          <div className="container px-4 max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="flex-1 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-primary/20 rounded-2xl text-primary font-black text-[10px] uppercase tracking-[0.2em] shadow-xl border border-primary/20">
                    <Sparkles className="w-4 h-4" /> The CRM Architecture
                  </div>
                  <h2 className="text-5xl md:text-7xl font-black font-headline text-white tracking-tighter leading-[1.05]">
                    Every Interaction <span className="text-primary">Logged.</span>
                  </h2>
                  <p className="text-2xl md:text-3xl text-slate-400 leading-relaxed font-light max-w-2xl">
                    Our governance layer records every call, chat, and site tour in a secure audit trail, eliminating fake leads and ensuring compliance.
                  </p>
                </div>
                <div className="flex gap-4">
                   <Button className="h-16 px-10 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.2em] shadow-3xl shadow-primary/40">
                      Learn About Governance
                   </Button>
                   <Button variant="outline" className="h-16 px-10 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.2em] border-white/20 text-white hover:bg-white/10 bg-transparent">
                      View Demo
                   </Button>
                </div>
              </div>
              <div className="flex-1 w-full">
                 <Card className="border-none shadow-3xl rounded-[4rem] bg-white/5 backdrop-blur-3xl p-12 ring-1 ring-white/10">
                   <div className="space-y-12">
                     <h3 className="text-2xl font-black text-white uppercase tracking-widest flex items-center gap-4">
                       <Target className="w-8 h-8 text-primary" /> Lifecycle Governance
                     </h3>
                     <div className="grid grid-cols-1 gap-10">
                       {[
                         { t: "Zero Fake Listings", d: "All units validated via RERA + Local SRO registry search.", i: ShieldCheck },
                         { t: "Audit Trail Protocol", d: "Immutable logs from tour request to digital closing.", i: Clock },
                         { t: "Verified Experts Only", d: "Background-checked professionals with performance ratings.", i: UserCheck },
                         { t: "AI Decision Integrity", d: "Transparent reasoning provided for every matched result.", i: Brain }
                       ].map((item, i) => (
                         <div key={i} className="flex gap-8 items-start group">
                            <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-3xl bg-white/5 text-primary flex items-center justify-center border border-white/10 shadow-inner group-hover:bg-primary group-hover:text-white transition-all duration-500">
                              <item.i className="w-6 h-6" />
                            </div>
                            <div className="space-y-1">
                               <h5 className="text-xl font-black text-white group-hover:text-primary transition-colors tracking-tight leading-none">{item.t}</h5>
                               <p className="text-lg font-light text-slate-500 leading-relaxed">{item.d}</p>
                            </div>
                         </div>
                       ))}
                     </div>
                   </div>
                 </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & OFFICES SECTION */}
        <section className="py-32 bg-white border-t border-slate-100">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
              <Badge className="bg-primary/5 text-primary border-primary/20 px-6 py-2 font-black text-[10px] uppercase tracking-[0.3em] rounded-xl">Our Presence</Badge>
              <h3 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tight leading-tight">Visit Our <span className="text-primary">Offices</span></h3>
              <p className="text-slate-500 text-xl font-light leading-relaxed">Reach out to us at our physical locations or connect with our 24/7 support team.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Head Office Card */}
              <Card className="group border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col">
                <div className="relative h-48 w-full bg-slate-100">
                  <Image 
                    src="https://picsum.photos/seed/headoffice/800/600" 
                    fill 
                    alt="Head Office" 
                    className="object-cover opacity-80"
                    data-ai-hint="modern office building"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                  <div className="absolute bottom-6 left-8">
                     <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase tracking-widest px-3 py-1">Main Headquarters</Badge>
                  </div>
                </div>
                <div className="p-8 space-y-8 flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-2xl font-black text-slate-900">Head Office</h4>
                    </div>
                    <div className="flex gap-4">
                      <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        F-05, Tradex Tower-1, Alpha-1, Commercial Belt, Greater Noida
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                     <Button className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest gap-2 shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02]">
                       <Navigation className="w-4 h-4" /> Get Directions
                     </Button>
                     <Button variant="outline" className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest border-2 hover:bg-slate-50 transition-all">
                       Contact Office
                     </Button>
                  </div>
                </div>
              </Card>

              {/* Branch Office Card */}
              <Card className="group border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col">
                <div className="relative h-48 w-full bg-slate-100">
                  <Image 
                    src="https://picsum.photos/seed/branchoffice/800/600" 
                    fill 
                    alt="Branch Office" 
                    className="object-cover opacity-80"
                    data-ai-hint="modern retail office"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                  <div className="absolute bottom-6 left-8">
                     <Badge className="bg-accent text-white border-none font-black text-[8px] uppercase tracking-widest px-3 py-1">Greater Noida West</Badge>
                  </div>
                </div>
                <div className="p-8 space-y-8 flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent/5 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-2xl font-black text-slate-900">Branch Office</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex gap-4">
                        <MapPin className="w-5 h-5 text-accent shrink-0 mt-1" />
                        <p className="text-sm text-slate-600 leading-relaxed font-medium">
                          C-204, Techzone - 4, Opp. Cherry Country, Greater Noida West
                        </p>
                      </div>
                      <div className="ml-9 flex items-center gap-2 text-[10px] font-black text-accent uppercase tracking-tighter bg-accent/5 w-fit px-3 py-1 rounded-lg border border-accent/10">
                        <Sparkles className="w-3 h-3" /> Opp. Cherry Country
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                     <Button className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest bg-accent hover:bg-accent/90 text-white gap-2 shadow-lg shadow-accent/20 transition-transform hover:scale-[1.02]">
                       <Navigation className="w-4 h-4" /> Get Directions
                     </Button>
                     <Button variant="outline" className="h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest border-2 hover:bg-slate-50 transition-all">
                       Contact Office
                     </Button>
                  </div>
                </div>
              </Card>

              {/* Support Card */}
              <Card className="group border-none shadow-3xl rounded-[3rem] bg-slate-900 text-white hover:shadow-2xl transition-all duration-500 overflow-hidden relative flex flex-col">
                <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                   <Clock className="w-48 h-48 text-primary" />
                </div>
                <div className="p-10 space-y-10 relative z-10 flex-1 flex flex-col">
                  <div className="space-y-6 flex-1">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 text-primary flex items-center justify-center shadow-inner border border-white/5">
                        <Clock className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                         <h4 className="text-2xl font-black">24 X 7 Support</h4>
                         <Badge className="bg-emerald-500 text-white border-none text-[8px] font-black uppercase tracking-widest animate-pulse px-3 py-1">Live Help Active</Badge>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <p className="text-lg text-slate-400 leading-relaxed font-light">
                        "Always available for your property needs. Our expert team is ready to assist you any time of the day."
                      </p>
                      
                      {/* Contact Details */}
                      <div className="space-y-3 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-4 text-sm font-bold text-slate-300 hover:text-primary transition-colors">
                           <Phone className="w-4 h-4 text-primary" />
                           <a href="tel:01204456969">0120 4456 969</a>
                        </div>
                        <div className="flex items-center gap-4 text-sm font-bold text-slate-300 hover:text-primary transition-colors">
                           <Mail className="w-4 h-4 text-primary" />
                           <a href="mailto:tiwaripropmart@gmail.com">tiwaripropmart@gmail.com</a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                     <Button className="w-full h-16 rounded-2xl font-black uppercase text-[11px] tracking-widest bg-primary hover:bg-primary/90 text-white gap-3 shadow-2xl shadow-primary/30 active:scale-95 transition-all">
                       <Phone className="w-5 h-5" /> Contact Now
                     </Button>
                     <Button variant="outline" className="w-full h-16 rounded-2xl font-black uppercase text-[11px] tracking-widest border-white/20 text-white hover:bg-white/10 bg-transparent flex gap-3">
                       <Calendar className="w-5 h-5" /> Schedule Visit
                     </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#020817] text-white py-32 border-t border-white/5">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-20">
              <div className="space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl">
                    <Sparkles className="text-white w-7 h-7" />
                  </div>
                  <span className="text-3xl font-black tracking-tighter text-white">PropNavX</span>
                </div>
                <p className="text-slate-500 text-lg leading-relaxed font-light">
                  India's most advanced real estate intelligence ecosystem, delivering transparency and smart property solutions to millions.
                </p>
                <div className="flex gap-3 pt-4">
                  {[
                    { Icon: Facebook, color: "hover:bg-[#1877F2]" },
                    { Icon: MessageCircle, color: "hover:bg-[#1DA1F2]" },
                    { Icon: Instagram, color: "hover:bg-[#E4405F]" },
                    { Icon: Youtube, color: "hover:bg-[#FF0000]" }
                  ].map((item, i) => (
                    <div key={i} className={cn(
                      "w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center cursor-pointer transition-all duration-500 border border-white/10 hover:border-transparent hover:-translate-y-2 group shadow-lg shadow-black/20",
                      item.color
                    )}>
                      <item.Icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <h4 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Marketplace</h4>
                <ul className="space-y-5 text-slate-400 text-lg font-light">
                  <li><Link href="/search?type=buy" className="hover:text-primary transition-colors">Buy Property</Link></li>
                  <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rental Hub</Link></li>
                  <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Launches</Link></li>
                  <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial Yield</Link></li>
                </ul>
              </div>

              <div className="space-y-8">
                <h4 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Solutions</h4>
                <ul className="space-y-5 text-slate-400 text-lg font-light">
                  <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Experts</Link></li>
                  <li><Link href="/services" className="hover:text-primary transition-colors">Service Suite</Link></li>
                  <li><Link href="/insights" className="hover:text-primary transition-colors">Intelligence Hub</Link></li>
                  <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">Value Predictor</Link></li>
                </ul>
              </div>

              <div className="space-y-8">
                <h4 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Newsletter</h4>
                <p className="text-slate-500 text-lg font-light leading-relaxed">
                  Join 50k+ investors receiving weekly data-driven reports.
                </p>
                <div className="space-y-3">
                  <Input 
                    className="bg-white/5 border-white/10 text-white placeholder:text-slate-600 h-14 rounded-2xl text-lg font-light focus:ring-primary/20" 
                    placeholder="Email Address" 
                  />
                  <Button className="w-full bg-[#4DB6AC] hover:bg-[#3d9a91] text-white h-14 rounded-2xl font-black text-lg shadow-3xl shadow-[#4DB6AC]/10">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="pt-20 mt-24 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
              <p>© 2024 PropNavX Ecosystem. All Rights Reserved.</p>
              <div className="flex gap-12">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Platform Compliance</Link>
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
