
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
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
  Fingerprint,
  Brain,
  LineChart,
  Target,
  Users,
  Mic,
  Headphones,
  Map as MapIcon,
  Maximize,
  User,
  Mail,
  Phone,
  Clock,
  FileText
} from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import HeroCarousel from '@/components/layout/HeroCarousel';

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

const MISSION_PILLARS = [
  { 
    title: "Market Cleansing", 
    desc: "Eliminate fake listings with a 100% fully verified marketplace ecosystem.",
    icon: ShieldCheck,
    color: "text-blue-600 bg-blue-50"
  },
  { 
    title: "Cognitive Empowerment", 
    desc: "Empower users with AI-driven, data-backed decisions and predictive modeling.",
    icon: Brain,
    color: "text-emerald-600 bg-emerald-50"
  },
  { 
    title: "Frictionless Journey", 
    desc: "Simplify the property journey from initial search to final closure.",
    icon: Zap,
    color: "text-orange-600 bg-orange-600/10"
  },
  { 
    title: "Unified Synergy", 
    desc: "Integrate professionals and services on a single, high-trust platform.",
    icon: Target,
    color: "text-indigo-600 bg-indigo-50"
  },
  { 
    title: "Tech-First Safety", 
    desc: "Deliver a secure, technology-first experience for every transaction.",
    icon: Fingerprint,
    color: "text-rose-600 bg-rose-50"
  }
];

const KEY_DIFFERENTIATORS = [
  {
    title: "Intelligence First",
    desc: "Our AI scoring and predictive pricing models give you the data advantage before you invest.",
    icon: Brain,
    visual: "AI Scoring"
  },
  {
    title: "Trust & Transparency",
    desc: "Multi-layer document verification and fraud detection are baked into every listing.",
    icon: ShieldCheck,
    visual: "Verification"
  },
  {
    title: "Data Decisions",
    desc: "Access institutional-grade analytics, market trends, and verified rental yield data.",
    icon: LineChart,
    visual: "Analytics"
  },
  {
    title: "Complete Ecosystem",
    desc: "One platform for agents, legal, finance, and design—integrated through your Unified ID.",
    icon: Globe,
    visual: "Ecosystem"
  }
];

const WHY_CHOOSE_US = [
  { 
    id: "01", 
    title: "100% Verified Listings", 
    desc: "No fake or misleading properties—only authentic and validated listings." 
  },
  { 
    id: "02", 
    title: "Smarter Decisions with AI", 
    desc: "Get insights on pricing, demand, and property value before making a move." 
  },
  { 
    id: "03", 
    title: "Faster & Easier Journey", 
    desc: "From search to site visit to closure—all managed seamlessly." 
  },
  { 
    id: "04", 
    title: "Transparent & Secure", 
    desc: "Clear information, verified documents, and safe communication channels." 
  },
  { 
    id: "05", 
    title: "Access to Verified Experts", 
    desc: "Connect with trusted agents, builders, and property managers." 
  },
  { 
    id: "06", 
    title: "Advanced Experience", 
    desc: "AI search, map-based exploration, and intelligent recommendations." 
  }
];

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([20, 500]);
  const [minArea, setMinArea] = useState('');
  const [maxArea, setMaxArea] = useState('');
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isAdvisorDialogOpen, setIsAdvisorDialogOpen] = useState(false);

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

  const handleAdvisorClick = () => {
    setIsAdvisorDialogOpen(true);
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A PropNavX legal advocate will contact you shortly.",
    });
    setIsAdvisorDialogOpen(false);
  };

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HERO & SEARCH SECTION */}
      <section className="relative w-full bg-background">
        <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative">
          <HeroCarousel />
        </div>

        {/* FLOATING SEARCH CONSOLE */}
        <div className="container relative z-40 mt-2 md:mt-4 px-4 pb-12">
          <div className="max-w-5xl mx-auto">
            <Card className="bg-white/95 backdrop-blur-xl rounded-[1.25rem] md:rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden">
              {/* TABS ROW */}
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

                {/* TOP RIGHT SEARCH CTAS */}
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

              {/* INPUTS AREA */}
              <div className="p-3 md:p-4 space-y-2.5">
                <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-2 lg:justify-between">
                  {/* Primary Location */}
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

                  {/* Property Type */}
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

                  {/* Budget Slider */}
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

                  {/* Area Min Input */}
                  <div className="space-y-1 lg:w-24">
                    <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Min Area</Label>
                    <div className="relative">
                      <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-3 h-3" />
                      <Input 
                        type="number"
                        placeholder="Min"
                        value={minArea}
                        onChange={(e) => setMinArea(e.target.value)}
                        className="h-10 md:h-11 pl-8 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-[10px] md:text-xs shadow-none focus:bg-white" 
                      />
                    </div>
                  </div>

                  {/* Area Max Input */}
                  <div className="space-y-1 lg:w-24">
                    <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Max Area</Label>
                    <div className="relative">
                      <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-3 h-3" />
                      <Input 
                        type="number"
                        placeholder="Max"
                        value={maxArea}
                        onChange={(e) => setMaxArea(e.target.value)}
                        className="h-10 md:h-11 pl-8 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-[10px] md:text-xs shadow-none focus:bg-white" 
                      />
                    </div>
                  </div>

                  {/* Search Action */}
                  <Button className="h-10 md:h-11 w-full lg:w-28 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] shadow-lg shadow-primary/10 flex gap-1.5 group shrink-0">
                    <Search className="w-3 h-3" /> Search
                  </Button>
                </div>

                {/* Quick Filters Row */}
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

                      {/* Nearby Landmarks Filter */}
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

                  {/* Right Aligned Premium Actions */}
                  <div className="flex items-center gap-1 shrink-0 ml-auto pt-2 sm:pt-0">
                    <button 
                      onClick={handleAdvisorClick}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-primary/10 bg-primary/5 hover:border-primary/20 hover:bg-primary/10 transition-all group shrink-0 shadow-sm"
                    >
                      <Headphones className="w-2.5 h-2.5 text-primary" />
                      <span className="text-[8px] font-black text-primary tracking-tighter whitespace-nowrap uppercase">Talk to Advisor</span>
                    </button>
                    
                    <Link href="/services">
                      <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-accent/10 bg-accent/5 hover:border-accent/20 hover:bg-accent/10 transition-all group w-full shadow-sm">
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

      {/* STATS SECTION */}
      <section className="py-16 bg-white border-b border-slate-50">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { val: "35L+", label: "Verified Listings" },
              { val: "850+", label: "Cities Covered" },
              { val: "2.1Cr+", label: "Trusted Users" },
              { val: "100%", label: "Transparency" }
            ].map((stat, i) => (
              <div key={i} className="text-center group md:border-r last:border-0 border-slate-100 px-2 md:px-4">
                <div className="text-3xl md:text-5xl font-black font-headline text-slate-900 mb-2 group-hover:text-primary transition-colors tracking-tighter">{stat.val}</div>
                <div className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION SECTION */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[600px] bg-primary/20 rounded-full blur-[160px] opacity-40 animate-pulse" />
        <div className="container px-4 relative z-10 text-center">
          <Badge variant="outline" className="py-1.5 px-6 border-white/10 text-white/40 text-[9px] font-black uppercase tracking-[0.3em] mb-8">
            Our Vision
          </Badge>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black font-headline text-white tracking-tighter leading-[1.1] mb-8">
            Redefining real estate through <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient">intelligence & trust.</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
            Creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless.
          </p>
          <div className="pt-12">
            <div className="h-16 w-[1px] bg-gradient-to-b from-primary to-transparent mx-auto" />
          </div>
        </div>
      </section>

      {/* STRATEGIC MISSION SECTION */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <Badge className="bg-primary/5 text-primary border-none px-6 py-1.5 uppercase font-black tracking-widest text-[10px]">Strategic Mission</Badge>
            <h3 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tighter leading-tight">
              The Path to <span className="text-primary">Clarity.</span>
            </h3>
            <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
              Architecting a new standard in Indian real estate through mission-critical pillars of innovation.
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-primary to-primary/20 md:-translate-x-1/2" />
            <div className="space-y-12">
              {MISSION_PILLARS.map((pillar, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex-1 w-full md:w-auto px-12 text-left">
                    <div className="space-y-3">
                      <div className={`w-14 h-14 ${pillar.color} rounded-2xl flex items-center justify-center shadow-md`}>
                        <pillar.icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-2xl font-black font-headline text-slate-900 tracking-tight">{pillar.title}</h4>
                      <p className="text-base text-slate-500 font-light leading-relaxed max-sm">{pillar.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 md:static md:left-auto md:z-10 md:shrink-0 w-3 md:w-5 h-3 md:h-5 rounded-full bg-white border-[3px] md:border-[4px] border-primary shadow-[0_0_15px_rgba(var(--primary),0.3)] translate-x-[-7px] md:translate-x-0" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE ADVANTAGE SECTION */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="py-1.5 px-6 border-primary/20 text-primary text-[9px] font-black uppercase tracking-widest">The Core Advantage</Badge>
            <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tighter">Intelligence at the <span className="text-primary">Core.</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Experience high-tier real estate analytics and trust-first systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {KEY_DIFFERENTIATORS.map((item, i) => (
              <Card key={i} className="group border-slate-100 bg-white shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden hover:-translate-y-2 hover:border-primary/20">
                <div className="p-8 md:p-10 space-y-6">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-2xl font-black font-headline text-slate-900 tracking-tight">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-50">
                    <Button variant="ghost" className="p-0 text-primary font-black group/btn hover:bg-transparent h-auto text-xs uppercase tracking-widest">
                      Explore {item.visual} <ArrowRight className="ml-2 w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden">
        <div className="container px-4">
          <div className="max-w-4xl mb-20 space-y-4">
            <h2 className="text-5xl font-black font-headline tracking-tighter leading-tight">
              Why Choose <span className="text-primary">PropNavX</span>
            </h2>
            <p className="text-slate-400 text-xl font-light leading-relaxed max-w-2xl">
              We are committed to delivering a smarter, safer, and more transparent property experience for every user.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-12 md:gap-y-16 max-w-6xl">
            {WHY_CHOOSE_US.map((item, i) => (
              <div key={i} className="flex gap-6 md:gap-8 group">
                <div className="text-2xl md:text-3xl font-black text-primary tracking-tighter shrink-0 pt-1">
                  {item.id}
                </div>
                <div className="space-y-3">
                  <h4 className="text-2xl font-black font-headline text-white tracking-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-base md:text-lg text-slate-400 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Rental Agreement Portal</Badge>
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

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-24 border-t border-white/5">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-xl shadow-primary/20">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <span className="text-3xl font-black font-headline tracking-tighter">PropNavX</span>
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
    </div>
  );
}
