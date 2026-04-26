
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
  MapPin, 
  Sparkles,
  ArrowRight,
  Building2,
  Banknote,
  Target,
  Mic,
  ChevronDown,
  RotateCcw,
  Map as MapIcon,
  Filter,
  Bed,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Headphones,
  FileText,
  Scale,
  Calculator,
  Landmark,
  PenTool,
  Palette,
  Truck,
  Hammer,
  Brain,
  Users,
  Check,
  BarChart3,
  Layers,
  Plus,
  Navigation,
  Mail,
  Phone,
  MessageCircle,
  Facebook,
  Instagram,
  Youtube,
  Milestone,
  Trophy,
  Newspaper,
  Quote,
  BookOpen
} from 'lucide-react';
import Link from 'next/link';
import HeroCarousel from '@/components/layout/HeroCarousel';
import FloatingSearchInterface from '@/components/search/FloatingSearchInterface';
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';
import { Separator } from '@/components/ui/separator';

const SEARCH_TABS = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'new-projects', label: 'New Projects' },
  { id: 'yeida', label: 'YEIDA' },
  { id: 'lease', label: 'Lease' },
];

const BUDGET_PRESETS = [
  { label: "₹50L - ₹1Cr", min: 50, max: 100 },
  { label: "₹1Cr - ₹2Cr", min: 100, max: 200 },
  { label: "₹2Cr - ₹5Cr", min: 200, max: 500 },
  { label: "₹5Cr+", min: 500, max: 1000 },
];

const BEYOND_LISTINGS = [
  { id: 'legal', title: 'LEGAL DUE DILIGENCE', sub: 'SCAN RERA AND LITIGATION HISTORY', icon: Scale, color: 'bg-orange-50 text-orange-600', link: '/legal-check' },
  { id: 'valuation', title: 'INSTANT VALUATION', sub: 'AI MARKET VALUE IN 30 SECONDS', icon: Calculator, color: 'bg-blue-50 text-blue-600', link: '/ai-valuation' },
  { id: 'loan', title: 'HOME LOAN ASSIST', sub: '15+ BANKS, SINGLE APPLICATION', icon: Landmark, color: 'bg-indigo-50 text-indigo-600', link: '/loan-assistance' },
  { id: 'agreement', title: 'RENTAL AGREEMENT', sub: 'DIGITAL SIGNATURE & E-STAMPING', icon: PenTool, color: 'bg-emerald-50 text-emerald-600', link: '/rental-agreement' },
  { id: 'interior', title: 'INTERIOR DESIGN', sub: 'AI-LED CONCEPTS AND EXECUTION', icon: Palette, color: 'bg-pink-50 text-pink-600', link: '/interior-ai' },
  { id: 'movers', title: 'PACKERS & MOVERS', sub: 'VETTED LOGISTICS FOR SAFE MOVES', icon: Truck, color: 'bg-blue-50 text-blue-600', link: '/packers-movers' },
  { id: 'construction', title: 'HOME CONSTRUCTION', sub: 'END-TO-END BUILDING EXPERTS', icon: Hammer, color: 'bg-slate-50 text-slate-600', link: '/home-construction' },
  { id: 'manage', title: 'MANAGE PROPERTY', sub: 'HANDS-FREE ASSET MANAGEMENT', icon: Building2, color: 'bg-violet-50 text-violet-600', link: '/property-management' },
];

const DIFFERENTIATORS = [
  { 
    title: "Intelligence First", 
    desc: "AI property scoring, price trends, and demand insights based on real-time behavior.", 
    icon: Brain, 
    color: "bg-blue-50 text-blue-600",
    bullets: ["Smart Behavior-Based Picks", "Predictive Price Trends"]
  },
  { 
    title: "Trust & Transparency", 
    desc: "Verified listings and sellers with advanced document validation and risk scoring.", 
    icon: ShieldCheck, 
    color: "bg-emerald-50 text-emerald-600",
    bullets: ["Fraud Identification", "Document Validation"]
  },
  { 
    title: "Data Decisions", 
    desc: "Locality insights, price trends, and rental yield analytics for smart investments.", 
    icon: BarChart3, 
    color: "bg-orange-50 text-orange-600",
    bullets: ["Historical Property Data", "Investment Analytics"]
  },
  { 
    title: "Complete Ecosystem", 
    desc: "Agents, builders, and service providers all integrated into one secure platform.", 
    icon: Layers, 
    color: "bg-purple-50 text-purple-600",
    bullets: ["Immersive Virtual Tours", "End-to-End Journey"]
  }
];

const MILESTONES = [
  { label: "Verified Listings", val: "35L+", icon: Building2 },
  { label: "Cities Covered", val: "850+", icon: Globe },
  { label: "Trusted Users", val: "2.1Cr+", icon: Users },
  { label: "Transparency", val: "100%", icon: ShieldCheck },
];

function BudgetDropdown({ value, onChange }: { value: number[], onChange: (v: number[]) => void }) {
  const formatValue = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  const handleReset = () => onChange([50, 500]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="w-full space-y-1 group">
          <Label className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1 group-hover:text-primary transition-colors cursor-pointer leading-none">BUDGET RANGE</Label>
          <div className="h-9 flex items-center justify-between px-3 bg-slate-50/50 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer shadow-inner group-hover:bg-slate-100/50">
            <div className="flex items-center gap-2">
              <Banknote className="w-3.5 h-3.5 text-primary" />
              <span className="text-[11px] font-bold text-slate-900 truncate">
                {formatValue(value[0])} – {formatValue(value[1])}
              </span>
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-primary transition-colors shrink-0" />
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-6 rounded-[1.5rem] shadow-3xl border-slate-100 ring-1 ring-slate-200 z-50">
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Select Budget</h4>
            <button onClick={handleReset} className="text-[9px] font-black uppercase text-primary hover:underline flex items-center gap-1">
              <RotateCcw className="w-3" /> Reset
            </button>
          </div>
          <div className="space-y-6 px-1">
            <div className="relative pt-4 pb-2">
              <Slider value={value} min={0} max={1000} step={5} onValueChange={onChange} />
            </div>
            <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
              <span>₹10L</span>
              <span>₹10Cr</span>
            </div>
          </div>
          <div className="space-y-3">
             <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest px-1">Quick Presets</p>
             <div className="flex flex-wrap gap-2">
                {BUDGET_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => onChange([p.min, p.max])}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border",
                      (value[0] === p.min && value[1] === p.max) ? "bg-primary text-white border-primary" : "bg-white text-slate-500 border-slate-100 hover:border-primary/20"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
             </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([50, 500]);
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [leadActionType, setLeadActionType] = useState<LeadActionType>('call');

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO SECTION - FIXED 70VH */}
        <section className="relative w-full bg-background h-[70vh] border-b overflow-hidden">
          <HeroCarousel />
        </section>

        {/* SEARCH CONSOLE - FLOATING LAYER OVER HERO */}
        <section className="relative z-10 px-4 -mt-10 pb-20 bg-[#F8F9FB]">
          <div className="container mx-auto lg:max-w-[80vw] space-y-6">
            <Card className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 p-5 animate-in fade-in slide-in-from-bottom-4 duration-700 ring-1 ring-slate-200">
              
              {/* Row 1: Intent & Map Search (Compact Height) */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] shrink-0">SEARCH BY:</span>
                  <Tabs value={activeIntent} onValueChange={setActiveIntent} className="w-auto">
                    <TabsList className="bg-transparent p-0 h-auto gap-1">
                      {SEARCH_TABS.map((tab) => (
                        <TabsTrigger 
                          key={tab.id}
                          value={tab.id} 
                          className={cn(
                            "flex items-center h-8 px-4 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all",
                            "data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-lg",
                            "data-[state=inactive]:text-slate-500 data-[state=inactive]:hover:bg-slate-50"
                          )}
                        >
                          {tab.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
                
                <Link href="/search?view=map">
                  <Button variant="ghost" className="h-8 px-4 rounded-xl font-black text-[9px] uppercase tracking-widest gap-2 text-primary hover:bg-primary/5 transition-all">
                    <MapIcon className="w-3.5 h-3.5" /> SEARCH ON MAP
                  </Button>
                </Link>
              </div>

              {/* Row 2: Compact Search Fields (High Density + Custom Spans) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(20,minmax(0,1fr))] gap-3 items-end mb-4">
                {/* Property Location: 45% priority */}
                <div className="md:col-span-1 lg:col-span-9 space-y-1">
                  <Label className="text-[9px] font-black uppercase tracking-[0.1em] text-primary bg-primary/5 w-fit px-2 py-0.5 rounded ml-1 leading-none">PROPERTY LOCATION</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-3.5 h-3.5" />
                    <Input placeholder="Search City, Locality, Project..." className="h-9 rounded-xl border-none bg-slate-50/50 text-[11px] font-bold pl-9 pr-14 focus:bg-white transition-all shadow-inner" />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                      <button className="text-slate-300 hover:text-primary transition-colors"><Mic className="w-3.5 h-3.5" /></button>
                      <button className="text-slate-300 hover:text-primary transition-colors" title="Use GPS"><Target className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
                
                {/* Type: 20% */}
                <div className="md:col-span-1 lg:col-span-4 space-y-1">
                  <Label className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1 leading-none">TYPE</Label>
                  <Select defaultValue="apartment">
                    <SelectTrigger className="h-9 rounded-xl bg-slate-50/50 border-none font-bold text-[11px] shadow-inner">
                      <div className="flex items-center gap-2"><Building2 className="w-3.5 h-3.5 text-primary" /><SelectValue /></div>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                      <SelectItem value="office">Office</SelectItem>
                      <SelectItem value="plot">Plot</SelectItem>
                      <SelectItem value="independent">Independent</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="industrial">Industrial</SelectItem>
                      <SelectItem value="agri">Agricultural</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Rooms: 15% */}
                <div className="md:col-span-1 lg:col-span-3 space-y-1">
                  <Label className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1 leading-none">ROOMS</Label>
                  <Select defaultValue="any">
                    <SelectTrigger className="h-9 rounded-xl bg-slate-50/50 border-none font-bold text-[11px] shadow-inner">
                      <div className="flex items-center gap-2"><Bed className="w-3.5 h-3.5 text-primary" /><SelectValue /></div>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="any">Any BHK</SelectItem>
                      <SelectItem value="1">1 BHK</SelectItem>
                      <SelectItem value="2">2 BHK</SelectItem>
                      <SelectItem value="3">3 BHK</SelectItem>
                      <SelectItem value="4">4 BHK</SelectItem>
                      <SelectItem value="5">5+ BHK</SelectItem>
                      <SelectItem value="s">Studio (S)</SelectItem>
                      <SelectItem value="d">Duplex (D)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Budget Range: 20% */}
                <div className="md:col-span-1 lg:col-span-4">
                  <BudgetDropdown value={budgetRange} onChange={setBudgetRange} />
                </div>
              </div>

              {/* Row 3: Unified Filters Row (Single Horizontal Line) */}
              <div className="flex flex-nowrap items-center gap-2 border-t pt-4 border-slate-100 overflow-x-auto no-scrollbar">
                <button 
                  onClick={() => setIsVerifiedOnly(!isVerifiedOnly)} 
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-full border transition-all font-black text-[9px] uppercase tracking-widest bg-white shrink-0 shadow-sm min-w-max", 
                    isVerifiedOnly ? "border-primary text-primary" : "text-slate-400 border-slate-100"
                  )}
                >
                  <div className={cn("w-3 h-3 rounded-full border-2 flex items-center justify-center", isVerifiedOnly ? "border-primary" : "border-slate-200")}>
                    {isVerifiedOnly && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </div>
                  VERIFIED
                </button>
                <button 
                  onClick={() => setIsSkipSeen(!isSkipSeen)} 
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-full border transition-all font-black text-[9px] uppercase tracking-widest bg-white shrink-0 shadow-sm min-w-max", 
                    isSkipSeen ? "border-primary text-primary" : "text-slate-400 border-slate-100"
                  )}
                >
                  <div className={cn("w-3 h-3 rounded-full border-2 flex items-center justify-center", isSkipSeen ? "border-primary" : "border-slate-200")}>
                    {isSkipSeen && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </div>
                  SKIP ALREADY SEEN
                </button>
                <Select defaultValue="all">
                  <SelectTrigger className="flex-1 h-10 px-4 rounded-full border border-slate-100 bg-white font-black text-[9px] uppercase tracking-widest text-slate-500 shadow-sm shrink-0 gap-2 min-w-max">
                    <Zap className="w-3.5 h-3.5 text-primary" /><SelectValue placeholder="ALL SELLERS" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="all">ALL SELLERS</SelectItem>
                    <SelectItem value="owner">OWNER</SelectItem>
                    <SelectItem value="agent">AGENT</SelectItem>
                    <SelectItem value="builder">BUILDER</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="nearby">
                  <SelectTrigger className="flex-1 h-10 px-4 rounded-full border border-slate-100 bg-white font-black text-[9px] uppercase tracking-widest text-slate-500 shadow-sm shrink-0 gap-2 min-w-max">
                    <MapPin className="w-3.5 h-3.5 text-primary" /><SelectValue placeholder="NEARBY" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="nearby">NEARBY</SelectItem>
                    <SelectItem value="metro">NEAR METRO</SelectItem>
                    <SelectItem value="bus">NEAR BUS STOP</SelectItem>
                    <SelectItem value="school">NEAR SCHOOL</SelectItem>
                    <SelectItem value="hospital">NEAR HOSPITAL</SelectItem>
                    <SelectItem value="office">NEAR OFFICE HUB</SelectItem>
                    <SelectItem value="mall">SHOPPING MALLS</SelectItem>
                    <SelectItem value="park">PARKS/GREENERY</SelectItem>
                    <SelectItem value="bank">BANKS/ATMS</SelectItem>
                    <SelectItem value="airport">AIRPORT</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" className="flex-1 h-10 px-5 rounded-full font-black text-[9px] uppercase tracking-widest border-2 gap-2 shrink-0 min-w-max" onClick={() => setIsSearchOpen(true)}>
                  <Filter className="w-4 h-4" /> ADVANCED
                </Button>
                
                <Button className="flex-[1.5] h-10 px-8 rounded-full bg-primary hover:bg-primary/95 text-white font-black text-[9px] uppercase tracking-[0.1em] gap-2 shadow-xl shadow-primary/20 active:scale-95 transition-all shrink-0 min-w-max">
                  <Search className="w-4 h-4" /> SEARCH PROPERTY
                </Button>
              </div>
            </Card>

            {/* QUICK ACTION LINKS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 pt-2">
               <Link href="/services">
                  <button className="flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/50 hover:bg-white text-slate-600 hover:text-primary transition-all border border-transparent hover:border-primary/20 shadow-sm group">
                     <Globe className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                     <span className="text-[11px] font-black uppercase tracking-widest">Explore Ecosystem</span>
                  </button>
               </Link>
               <button 
                onClick={() => { setLeadActionType('call'); setIsLeadCaptureOpen(true); }}
                className="flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/50 hover:bg-white text-slate-600 hover:text-primary transition-all border border-transparent hover:border-primary/20 shadow-sm group"
               >
                  <Headphones className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest">Talk to Advisor</span>
               </button>
               <Link href="/plans">
                  <button className="flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/50 hover:bg-white text-slate-600 hover:text-primary transition-all border border-transparent hover:border-primary/20 shadow-sm group">
                     <FileText className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                     <span className="text-[11px] font-black uppercase tracking-widest">Service Plan</span>
                  </button>
               </Link>
            </div>

            {/* BEYOND LISTINGS SECTION */}
            <div className="pt-24 space-y-12">
               <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                  <div className="space-y-4">
                     <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase leading-none">
                        Everything Beyond <span className="text-primary">Listings</span>
                     </h2>
                     <p className="text-slate-500 text-lg font-medium">End-to-end procedural support for your real estate journey.</p>
                  </div>
                  <Link href="/services">
                    <Button variant="outline" className="h-12 px-8 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 gap-3 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                       Explore All Services <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
               </div>

               <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {BEYOND_LISTINGS.map((item) => (
                    <Link href={item.link} key={item.id}>
                      <Card className="p-8 rounded-[2.5rem] border border-slate-100 bg-white flex flex-col items-center text-center space-y-4 hover:shadow-2xl hover:-translate-y-1 transition-all group">
                         <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-12", item.color)}>
                            <item.icon className="w-7 h-7" />
                         </div>
                         <div className="space-y-1">
                            <h4 className="font-black text-sm text-slate-900 uppercase tracking-tight group-hover:text-primary transition-colors">{item.title}</h4>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                               {item.sub}
                            </p>
                         </div>
                      </Card>
                    </Link>
                  ))}
               </div>
            </div>

            {/* OUR KEY DIFFERENTIATORS SECTION */}
            <div className="pt-24 space-y-16">
               <div className="text-center space-y-4">
                  <Badge className="bg-slate-900 text-white border-none px-4 py-1 font-black text-[10px] uppercase tracking-widest rounded-full">Why Choose PropNavX</Badge>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">Our Key Differentiators</h2>
                  <p className="text-slate-500 text-lg max-w-2xl mx-auto">We leverage cutting-edge technology to bring unparalleled value to the Indian real estate market.</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {DIFFERENTIATORS.map((item, i) => (
                    <Card key={i} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white p-10 flex flex-col h-full ring-1 ring-slate-100 border-t-4 border-transparent hover:border-primary/20">
                       <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-8", item.color)}>
                          <item.icon className="w-6 h-6" />
                       </div>
                       <div className="space-y-4 flex-1">
                          <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight leading-tight">{item.title}</h4>
                          <p className="text-sm text-slate-500 leading-relaxed font-medium">
                             {item.desc}
                          </p>
                       </div>
                       <div className="mt-10 pt-8 border-t border-slate-50 space-y-3">
                          {item.bullets.map((bullet, idx) => (
                            <div key={idx} className="flex items-center gap-2.5">
                               <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                               <span className="text-[10px] font-black uppercase text-primary tracking-widest">{bullet}</span>
                            </div>
                          ))}
                       </div>
                    </Card>
                  ))}
               </div>
            </div>
          </div>
        </section>

        {/* Integrity Sections */}
        <section className="container py-24 px-4 mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4">
                 <div className="w-14 h-14 bg-blue-50/50 rounded-2xl flex items-center justify-center mx-auto text-primary shadow-sm border border-blue-100/50"><ShieldCheck className="w-7 h-7" /></div>
                 <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Verified by PropNavX</h3>
                 <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-[280px] mx-auto">Every property is thoroughly verified by experts and undergoes a comprehensive legal audit before being presented to you.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-14 h-14 bg-emerald-50/50 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm border border-emerald-100/50"><Sparkles className="w-7 h-7" /></div>
                 <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">AI Matching Layer</h3>
                 <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-[280px] mx-auto">Our matching engine aligns property data with your lifestyle and financial matrix for 98% accuracy.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-900 shadow-sm border border-slate-100"><CheckCircle2 className="w-7 h-7" /></div>
                 <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Direct Connections</h3>
                 <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-[280px] mx-auto">Zero spam policy. We facilitate direct, vetted communication between serious buyers and verified sellers.</p>
              </div>
           </div>
        </section>

        {/* 🛡️ VISION & PROTOCOL SECTION */}
        <section className="container py-24 px-4 mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Vision Card */}
              <Card className="border-none shadow-3xl rounded-[3.5rem] p-12 md:p-16 bg-white ring-1 ring-slate-100 animate-in fade-in slide-in-from-left-4 duration-1000">
                 <div className="space-y-10">
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-5 py-1.5 font-black uppercase text-[10px] tracking-[0.2em] rounded-lg">Our Vision ☀️</Badge>
                    <blockquote className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 italic leading-tight tracking-tight">
                       "To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless."
                    </blockquote>
                    <div className="flex items-center gap-4 pt-6">
                       <div className="w-12 h-1 bg-primary rounded-full" />
                       <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">PropNavX Strategy Board</span>
                    </div>
                 </div>
              </Card>

              {/* Mission / Protocol Content */}
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-1000">
                 <div className="space-y-4">
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-5 py-1.5 font-black uppercase text-[10px] tracking-[0.2em] rounded-lg">Our Mission 🎯</Badge>
                    <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">The Verification Protocol</h3>
                 </div>
                 
                 <div className="space-y-6">
                    {[
                      "Eliminate fake listings with a fully verified marketplace",
                      "Empower users with AI-driven, data-backed decisions",
                      "Simplify the property journey from search to closure",
                      "Integrate professionals on a single unified platform",
                      "Deliver a secure, technology-first experience"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-5 group">
                         <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 group-hover:scale-110 transition-transform shadow-sm">
                            <Check className="w-5 h-5 stroke-[3]" />
                         </div>
                         <p className="text-lg font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{item}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        {/* LIFESTYLE QUIZ & MILESTONES SECTION */}
        <section className="container px-4 mx-auto max-w-7xl pb-24 space-y-16">
          {/* 75% Width Banner */}
          <div className="lg:max-w-[75%] mx-auto">
            <Card className="bg-slate-950 text-white rounded-[3rem] p-8 md:p-12 relative overflow-hidden group border-none">
               <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full -mr-48 -mt-48 blur-[100px]" />
               <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                     <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                        <Brain className="w-8 h-8 text-primary" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="text-3xl font-black tracking-tight">Not sure where to start?</h3>
                        <p className="text-slate-400 max-w-xl text-sm md:text-base font-light leading-relaxed">
                          Take our AI-powered lifestyle quiz. We'll analyze your commute, schools, and vibe preferences to find your perfect sub-locality in under 2 minutes.
                        </p>
                     </div>
                  </div>
                  <Link href="/lifestyle-quiz">
                     <Button className="h-14 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-sm uppercase tracking-widest shrink-0 shadow-2xl">
                        Start Quiz
                     </Button>
                  </Link>
               </div>
            </Card>
          </div>

          {/* Platform Milestones directly below */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
             {MILESTONES.map((m, i) => (
               <div key={i} className="flex flex-col items-center text-center space-y-5 group">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center border border-slate-100 shadow-sm transition-all group-hover:bg-white group-hover:shadow-md">
                     <m.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                     <p className="text-4xl font-black text-slate-900 tracking-tighter leading-none">{m.val}</p>
                     <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] pt-1">{m.label}</p>
                  </div>
               </div>
             ))}
          </div>
        </section>

        {/* 📞 DIRECT CONNECT HUB / GET IN TOUCH */}
        <section className="container px-4 mx-auto max-w-7xl mb-24">
          <Card className="bg-slate-900 text-white rounded-[3rem] p-8 md:p-10 border-none shadow-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full -mr-48 -mt-48 blur-[120px]" />
            
            <div className="relative z-10 space-y-8">
              {/* Header */}
              <div className="space-y-2">
                <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30 px-4 py-1 font-black text-[10px] uppercase tracking-widest rounded-lg">
                  Direct Connect Hub
                </Badge>
                <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">GET IN <span className="text-primary">TOUCH</span></h2>
                <p className="text-slate-400 text-lg font-light">Serving clients 24×7 with verified property assistance.</p>
              </div>

              {/* Contact Grid */}
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shadow-inner">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Customer Support</p>
                    <p className="text-2xl font-black tracking-tight">0120 4456 969</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shadow-inner">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Inquiry</p>
                    <p className="text-2xl font-black tracking-tight">tiwaripropmart@gmail.com</p>
                  </div>
                </div>
              </div>

              <Separator className="bg-white/5" />

              {/* Actions Strip */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-8 text-[10px] font-black uppercase text-slate-500 tracking-widest">
                  <span className="opacity-50">Available Now:</span>
                  <Link href="/post" className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Plus className="w-3.5 h-3.5" /> Free Property Post
                  </Link>
                  <Link href="/plans" className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Sparkles className="w-3.5 h-3.5" /> Service Plan
                  </Link>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="https://wa.me/9101204456969" target="_blank">
                    <Button className="h-14 px-10 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-xs tracking-widest gap-3 shadow-2xl shadow-primary/20">
                      <MessageCircle className="w-5 h-5 fill-current" /> Whatsapp Chat
                    </Button>
                  </Link>
                  <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest">24x7 Support Active</span>
                  </div>
                </div>
              </div>

              {/* Office Locations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { 
                    title: "Greater Noida Alpha", 
                    tag: "Head Office", 
                    addr: "F-05, Tradex Tower-1, Alpha-1, Commercial Belt, Greater Noida",
                    icon: MapPin
                  },
                  { 
                    title: "Techzone Hub", 
                    tag: "Branch Office", 
                    addr: "C-204, Techzone - 4, Opp. Cherry Country, Greater Noida West",
                    icon: Building2
                  }
                ].map((office, i) => (
                  <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-[2rem] space-y-4 group hover:bg-white/10 transition-all">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                        <office.icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="text-[8px] font-black uppercase border-white/20 text-slate-500">{office.tag}</Badge>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-black text-lg uppercase tracking-tight">{office.title}</h4>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">{office.addr}</p>
                    </div>
                    <Button variant="outline" className="w-full h-12 rounded-xl border-white/10 text-white font-black uppercase text-[10px] tracking-widest gap-2 group-hover:bg-primary group-hover:border-primary transition-all">
                      View on Map <Navigation className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        {/* 🆕 HIGH-FIDELITY FOOTER SECTION */}
        <footer className="bg-white pt-24 pb-12">
           <div className="container px-4 mx-auto max-w-7xl">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-16 mb-24">
                 {/* Brand Column */}
                 <div className="md:col-span-2 space-y-8">
                    <Link href="/" className="flex items-center gap-3">
                       <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20"><Sparkles className="text-white w-6 h-6" /></div>
                       <span className="text-3xl font-black font-headline tracking-tighter text-slate-900">PropNavX</span>
                    </Link>
                    <p className="text-slate-500 text-base leading-relaxed max-w-sm font-medium">
                       India's smartest property ecosystem. Zero fake listings, AI-powered matching, and professional end-to-end procedural support.
                    </p>
                    <div className="flex gap-3">
                      {[
                        { icon: Facebook, color: "text-[#1877F2]", label: "Facebook" },
                        { icon: Instagram, color: "text-[#E4405F]", label: "Instagram" },
                        { icon: Youtube, color: "text-[#FF0000]", label: "Youtube" },
                        { icon: MessageCircle, color: "text-[#25D366]", label: "WhatsApp" }
                      ].map((social, i) => (
                        <Button key={i} variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-slate-50 hover:bg-white border hover:border-primary/20 transition-all shadow-sm group">
                          <social.icon className={cn("w-5 h-5", social.color, "group-hover:scale-110 transition-transform")} />
                          <span className="sr-only">{social.label}</span>
                        </Button>
                      ))}
                    </div>
                 </div>

                 {/* Columns */}
                 <div className="space-y-8">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.25em] text-slate-400">Search Hub</h5>
                    <ul className="space-y-4 text-sm font-black text-slate-600 uppercase tracking-tight">
                       <li><Link href="/search?type=buy" className="hover:text-primary transition-colors">Buy Property</Link></li>
                       <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Property</Link></li>
                       <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                       <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial</Link></li>
                    </ul>
                 </div>
                 <div className="space-y-8">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.25em] text-slate-400">Services</h5>
                    <ul className="space-y-4 text-sm font-black text-slate-600 uppercase tracking-tight">
                       <li><Link href="/legal-check" className="hover:text-primary transition-colors">Legal Health</Link></li>
                       <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">AI Valuation</Link></li>
                       <li><Link href="/rental-agreement" className="hover:text-primary transition-colors">Rental Contract</Link></li>
                       <li><Link href="/services" className="hover:text-primary transition-colors">All Services</Link></li>
                    </ul>
                 </div>
                 <div className="space-y-8">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.25em] text-slate-400">Platform</h5>
                    <ul className="space-y-4 text-sm font-black text-slate-600 uppercase tracking-tight">
                       <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Experts</Link></li>
                       <li><Link href="/insights" className="hover:text-primary transition-colors">Market Trends</Link></li>
                       <li><Link href="/plans" className="hover:text-primary transition-colors">Pricing Plans</Link></li>
                       <li><Link href="/grievance" className="hover:text-primary transition-colors">Support Center</Link></li>
                    </ul>
                 </div>
              </div>
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-slate-100">
                 <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">© 2024 PropNavX AI • Integrated Indian Real Estate Ecosystem</p>
                 <div className="flex gap-4">
                    <Badge variant="outline" className="border-slate-200 text-slate-400 text-[8px] font-black uppercase py-1 px-4 rounded-lg">RERA Compliant</Badge>
                    <Badge variant="outline" className="border-slate-200 text-slate-400 text-[8px] font-black uppercase py-1 px-4 rounded-lg">ISO 9001:2015</Badge>
                 </div>
              </div>
           </div>
        </footer>
        
        <FloatingSearchInterface isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} />
        <LeadCaptureDialog isOpen={isLeadCaptureOpen} onOpenChange={setIsLeadCaptureOpen} actionType={leadActionType} />
      </TooltipProvider>
    </div>
  );
}
