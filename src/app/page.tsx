"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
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
  Lock,
  Users,
  Mic,
  Locate,
  Navigation
} from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import HeroCarousel from '@/components/layout/HeroCarousel';
import Image from 'next/image';

const QUICK_FILTERS = [
  { label: "Under ₹50L", icon: CircleDollarSign },
  { label: "Ready to Move", icon: CheckCircle },
  { label: "RERA Approved", icon: ShieldCheck },
  { label: "Verified Only", icon: BadgeCheck },
  { label: "No Brokerage", icon: Sparkles }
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
    color: "text-orange-600 bg-orange-50"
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

const TRENDING_CITIES = [
  "Mumbai", "Delhi NCR", "Bangalore", "Pune", "Hyderabad", "Chennai", "YEIDA"
];

const COMPACT_PROPERTIES = [
  {
    title: "Premium 3BHK Apartment",
    location: "Sector 150, Noida",
    price: "₹ 1.25 Cr",
    specs: "3 BHK • 1850 sq.ft",
    tag: "New Launch",
    verified: true,
    img: "https://picsum.photos/seed/cp1/200/200"
  },
  {
    title: "Luxury Sky Villa",
    location: "Worli, Mumbai",
    price: "₹ 12.4 Cr",
    specs: "4 BHK • 3400 sq.ft",
    tag: "Ready to Move",
    verified: true,
    img: "https://picsum.photos/seed/cp2/200/200"
  }
];

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([20, 500]);

  const formatPrice = (val: number) => {
    if (val >= 100) return `₹ ${(val / 100).toFixed(1)} Cr`;
    return `₹ ${val} L`;
  };

  const handleMicClick = () => {
    toast({ title: "Voice Search", description: "Listening for your property requirements..." });
  };

  const handleLocateClick = () => {
    toast({ title: "Hyperlocal Search", description: "Detecting your current location..." });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HERO & SEARCH SECTION */}
      <section className="relative w-full bg-background">
        <div className="h-[50vh] md:h-[60vh] w-full overflow-hidden relative">
          <HeroCarousel />
        </div>

        {/* FLOATING SEARCH CONSOLE */}
        <div className="container relative z-40 -mt-8 px-4 pb-20">
          <div className="max-w-6xl mx-auto">
            <Card className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-100/50 overflow-hidden">
              <div className="bg-slate-50/50 border-b px-8">
                <Tabs defaultValue="buy" className="w-full" onValueChange={setActiveIntent}>
                  <TabsList className="bg-transparent p-0 h-12 gap-8 justify-start">
                    {['buy', 'rent', 'commercial', 'new-projects', 'yeida'].map((tab) => (
                      <TabsTrigger 
                        key={tab}
                        value={tab} 
                        className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 font-black capitalize text-[11px] tracking-widest transition-all"
                      >
                        {tab === 'yeida' ? (
                          <div className="flex items-center gap-1.5">
                            YEIDA <Badge className="bg-accent text-white h-4 px-1.5 text-[8px] border-none">HOT</Badge>
                          </div>
                        ) : tab.replace('-', ' ')}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                {/* LEFT COLUMN: SEARCH ENGINE */}
                <div className="lg:col-span-8 p-8 space-y-8">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Primary Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                        <Input 
                          placeholder="Search City, Locality, Project, or Landmark..." 
                          className="h-14 pl-12 pr-28 rounded-2xl border-2 bg-white border-slate-100 font-bold text-base shadow-sm focus:border-primary/30" 
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                          <button 
                            onClick={handleMicClick}
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/5 transition-all"
                          >
                            <Mic className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={handleLocateClick}
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/5 transition-all"
                          >
                            <Locate className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Property Type</Label>
                        <Select defaultValue="apartment">
                          <SelectTrigger className="h-14 rounded-2xl border-2 bg-white border-slate-100 font-bold text-base">
                            <div className="flex items-center gap-3">
                              <Building2 className="w-5 h-5 text-primary" />
                              <SelectValue placeholder="Type" />
                            </div>
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl">
                            <SelectItem value="apartment">Apartment / Flat</SelectItem>
                            <SelectItem value="villa">Luxury Villa</SelectItem>
                            <SelectItem value="independent_house">Independent House</SelectItem>
                            <SelectItem value="plot">Residential Plot</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2 px-1">
                        <div className="flex justify-between items-center mb-1">
                          <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Budget Range</Label>
                          <span className="text-[10px] font-black text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10 tabular-nums">
                            {formatPrice(budgetRange[0])} - {budgetRange[1] >= 1000 ? '10 Cr+' : formatPrice(budgetRange[1])}
                          </span>
                        </div>
                        <div className="py-4">
                          <Slider value={budgetRange} min={0} max={1000} step={5} onValueChange={setBudgetRange} className="cursor-pointer" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                    <Button className="h-14 flex-1 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-primary/20 transition-all flex gap-3 group">
                      <Search className="w-5 h-5 group-hover:scale-110 transition-transform" /> Start Search
                    </Button>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide no-scrollbar -mx-1 px-1">
                      {QUICK_FILTERS.map((filter) => (
                        <button key={filter.label} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-100 bg-white hover:border-primary/30 hover:bg-primary/5 transition-all group shrink-0 shadow-sm">
                          <filter.icon className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
                          <span className="text-[9px] font-black text-slate-600 group-hover:text-slate-900 tracking-tight whitespace-nowrap uppercase">{filter.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: INTELLIGENCE PANEL */}
                <div className="lg:col-span-4 bg-slate-50/30 p-8 space-y-10">
                  {/* Property Preview */}
                  <div className="space-y-5">
                    <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-accent" /> AI Hot Picks
                    </h4>
                    <div className="space-y-4">
                      {COMPACT_PROPERTIES.map((prop, idx) => (
                        <div key={idx} className="flex gap-4 bg-white p-3 rounded-2xl border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all cursor-pointer group">
                          <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 shadow-inner">
                            <Image src={prop.img} fill alt={prop.title} className="object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <div className="flex justify-between items-start gap-2 mb-1">
                              <h5 className="text-xs font-black text-slate-900 truncate group-hover:text-primary transition-colors leading-tight">{prop.title}</h5>
                              {prop.verified && <Badge className="bg-emerald-50 text-emerald-600 text-[8px] font-black px-1.5 h-4 border-none shadow-none">VERIFIED</Badge>}
                            </div>
                            <div className="text-primary font-black text-sm mb-1">{prop.price}</div>
                            <div className="flex flex-col gap-0.5">
                              <p className="text-[9px] text-muted-foreground font-bold flex items-center gap-1">
                                <MapPin className="w-2.5 h-2.5 text-slate-300" /> {prop.location}
                              </p>
                              <p className="text-[9px] text-muted-foreground font-medium">{prop.specs}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Explore Cities */}
                  <div className="space-y-5">
                    <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] flex items-center gap-2">
                      <Navigation className="w-3.5 h-3.5 text-primary" /> Trending Cities
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {TRENDING_CITIES.map(city => (
                        <button 
                          key={city} 
                          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-[10px] font-black uppercase tracking-wider text-slate-600 hover:border-primary hover:text-primary hover:bg-primary/5 hover:shadow-md transition-all active:scale-95"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { val: "35L+", label: "Verified Listings" },
              { val: "850+", label: "Cities Covered" },
              { val: "2.1Cr+", label: "Trusted Users" },
              { val: "100%", label: "Transparency" }
            ].map((stat, i) => (
              <div key={i} className="text-center group border-r last:border-0 border-slate-100 px-4">
                <div className="text-4xl md:text-5xl font-black font-headline text-slate-900 mb-2 group-hover:text-primary transition-colors tracking-tighter">{stat.val}</div>
                <div className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION SECTION: IMMERSIVE HERO STATEMENT */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/20 rounded-full blur-[160px] opacity-40 animate-pulse" />
        <div className="container px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <Badge variant="outline" className="py-1.5 px-6 border-white/10 text-white/40 text-[9px] font-black uppercase tracking-[0.3em]">
              Our Vision
            </Badge>
            <h2 className="text-4xl md:text-6xl font-black font-headline text-white tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Redefining real estate through <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient">intelligence & trust.</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
              Creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless.
            </p>
            <div className="pt-8">
              <div className="h-16 w-[1px] bg-gradient-to-b from-primary to-transparent mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* MISSION SECTION: CENTERED ROADMAP */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <Badge className="bg-primary/5 text-primary border-none px-6 py-1.5 uppercase font-black tracking-widest text-[10px]">Our Strategic Mission</Badge>
            <h3 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tighter leading-tight">
              The Path to <span className="text-primary">Clarity.</span>
            </h3>
            <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
              Architecting a new standard in Indian real estate through five mission-critical pillars of innovation.
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            {/* The Central Path Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-primary to-primary/20 -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-12">
              {MISSION_PILLARS.map((pillar, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Content Block */}
                  <div className="flex-1 w-full md:w-auto px-0 md:px-12 text-center md:text-left">
                    <div className={`space-y-3 animate-in fade-in slide-in-from-bottom-6 duration-700`}>
                      <div className={`w-14 h-14 ${pillar.color} rounded-2xl flex items-center justify-center mx-auto md:mx-0 shadow-md`}>
                        <pillar.icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-2xl font-black font-headline text-slate-900 tracking-tight">{pillar.title}</h4>
                      <p className="text-base text-slate-500 font-light leading-relaxed max-w-sm mx-auto md:mx-0">{pillar.desc}</p>
                    </div>
                  </div>

                  {/* The Node */}
                  <div className="relative z-10 shrink-0 w-5 h-5 rounded-full bg-white border-[4px] border-primary shadow-[0_0_15px_rgba(var(--primary),0.3)] hidden md:block" />

                  {/* Empty Spacer for Balance */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE CORE ADVANTAGE: PREMIUM FEATURE GRID */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="py-1.5 px-6 border-primary/20 text-primary text-[9px] font-black uppercase tracking-widest">The Core Advantage</Badge>
            <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tighter">Intelligence at the <span className="text-primary">Core.</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Experience high-tier real estate analytics and trust-first systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {KEY_DIFFERENTIATORS.map((item, i) => (
              <Card key={i} className="group border-slate-100 bg-white shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] overflow-hidden hover:-translate-y-2 hover:border-primary/20">
                <CardContent className="p-10 space-y-6">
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
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US: PREMIUM DARK GRID */}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16 max-w-6xl">
            {WHY_CHOOSE_US.map((item, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="text-2xl font-black text-primary tracking-tighter shrink-0 pt-1">
                  {item.id}
                </div>
                <div className="space-y-3">
                  <h4 className="text-2xl font-black font-headline text-white tracking-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-lg text-slate-400 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-24">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1 space-y-8">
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
