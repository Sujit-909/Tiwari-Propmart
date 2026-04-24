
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
  Star,
  Award,
  UserCheck,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Phone,
  Navigation,
  Mail,
  Bed,
  Filter,
  Landmark,
  Truck,
  FileText,
  Palette,
  Hammer,
  Calculator,
  Headphones,
  BarChart3,
  Layers,
  Milestone,
  RotateCcw,
  Info,
  Map as MapIcon
} from 'lucide-react';
import Link from 'next/link';
import HeroCarousel from '@/components/layout/HeroCarousel';
import { Checkbox } from '@/components/ui/checkbox';
import FloatingSearchInterface from '@/components/search/FloatingSearchInterface';
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';

const SEARCH_TABS = [
  { id: 'buy', label: 'Buy', icon: Banknote },
  { id: 'rent', label: 'Rent', icon: Zap },
  { id: 'commercial', label: 'Commercial', icon: Building2 },
  { id: 'new-projects', label: 'New Projects', icon: Home },
  { id: 'yeida', label: 'YEIDA', icon: Sparkles },
  { id: 'lease', label: 'Lease', icon: FileText },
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

const BUDGET_PRESETS = [
  { label: "₹50L - ₹1Cr", min: 50, max: 100 },
  { label: "₹1Cr - ₹2Cr", min: 100, max: 200 },
  { label: "₹2Cr - ₹5Cr", min: 200, max: 500 },
  { label: "₹5Cr+", min: 500, max: 1000 },
];

const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=%2B919821866200&text&type=phone_number&app_absent=0";

function BudgetDropdown({ value, onChange }: { value: number[], onChange: (v: number[]) => void }) {
  const formatValue = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const min = Number(e.target.value);
    onChange([min, Math.max(min, value[1])]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const max = Number(e.target.value);
    onChange([Math.min(max, value[0]), max]);
  };

  const handleReset = () => onChange([50, 500]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="w-full space-y-2 group">
          <Label className="text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1 group-hover:text-primary transition-colors cursor-pointer">BUDGET RANGE</Label>
          <div className="h-11 flex items-center justify-between px-4 bg-slate-50/50 rounded-2xl border border-transparent hover:border-primary/20 transition-all cursor-pointer shadow-inner group-hover:bg-slate-100/50">
            <div className="flex items-center gap-2">
              <Banknote className="w-3.5 h-3.5 text-primary" />
              <span className="text-sm font-bold text-slate-900 truncate">
                {formatValue(value[0])} – {formatValue(value[1])}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary transition-colors shrink-0" />
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-6 rounded-[2.5rem] shadow-3xl border-slate-100 ring-1 ring-slate-200 z-50">
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Select Budget</h4>
            <button onClick={handleReset} className="text-[9px] font-black uppercase text-primary hover:underline flex items-center gap-1">
              <RotateCcw className="w-3" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-[9px] font-black uppercase text-slate-400">Min (Lakhs)</Label>
              <Input 
                type="number" 
                value={value[0]} 
                onChange={handleMinChange}
                className="h-9 text-xs font-bold rounded-lg border-slate-100 bg-slate-50 shadow-inner"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[9px] font-black uppercase text-slate-400">Max (Lakhs)</Label>
              <Input 
                type="number" 
                value={value[1]} 
                onChange={handleMaxChange}
                className="h-9 text-xs font-bold rounded-lg border-slate-100 bg-slate-50 shadow-inner"
              />
            </div>
          </div>

          <div className="space-y-6 px-1">
            <div className="relative pt-4 pb-2">
              <Slider 
                value={value} 
                min={0} 
                max={1000} 
                step={5} 
                onValueChange={onChange}
              />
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
                      (value[0] === p.min && value[1] === p.max)
                        ? "bg-primary text-white border-primary shadow-md"
                        : "bg-white text-slate-500 border-slate-100 hover:border-primary/20"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
             </div>
          </div>

          <Button className="w-full h-11 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/30" onClick={() => {}}>
             Apply Filter
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([50, 500]); // In Lakhs
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [postedBy, setPostedBy] = useState('all');

  // Lead Capture State
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [leadActionType, setLeadActionType] = useState<LeadActionType>('call');

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleExpertAction = (type: LeadActionType) => {
    setLeadActionType(type);
    setIsLeadCaptureOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO SECTION */}
        <section className="relative w-full bg-background">
          <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative border-b">
            <HeroCarousel />
          </div>

          {/* SEARCH CONSOLE - High Density & Professional Alignment */}
          <div className="container relative z-40 mt-[-100px] px-4 pb-8 mx-auto">
            <div className="lg:w-[92%] mx-auto">
              
              {/* MAIN SEARCH CARD - Apple-style minimalist aesthetics */}
              <Card className="bg-white rounded-[3rem] shadow-[0_25px_80px_rgba(0,0,0,0.08)] border border-slate-100 ring-1 ring-slate-200/50 overflow-hidden p-8 sm:p-10">
                
                {/* ROW 1: SEARCH INTENT TABS & MAP VIEW */}
                <div className="flex items-center justify-between gap-6 w-full mb-10 pb-2 overflow-x-auto no-scrollbar">
                  <div className="flex items-center gap-6">
                    <span className="text-[11px] font-black uppercase text-slate-400 tracking-[0.2em] shrink-0">SEARCH BY:</span>
                    <Tabs value={activeIntent} onValueChange={setActiveIntent} className="w-auto">
                      <TabsList className="bg-transparent p-0 h-auto gap-4 justify-start">
                        {SEARCH_TABS.map((tab) => (
                          <TabsTrigger 
                            key={tab.id}
                            value={tab.id} 
                            className={cn(
                              "flex items-center gap-3 h-10 px-6 rounded-2xl font-black text-[10px] uppercase tracking-[0.15em] transition-all border border-transparent shrink-0",
                              "data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-2xl",
                              "data-[state=inactive]:text-slate-500 data-[state=inactive]:hover:text-slate-900"
                            )}
                          >
                            <tab.icon className="w-3.5 h-3.5" />
                            {tab.label}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  </div>
                  
                  <Link href="/search?view=map">
                    <Button variant="outline" className="h-10 px-6 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2 shrink-0 border-primary/20 text-primary bg-primary/5 hover:bg-primary/10 transition-all">
                      <MapIcon className="w-4 h-4" /> MAP VIEW
                    </Button>
                  </Link>
                </div>

                {/* ROW 2: MAIN FILTER GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-end mb-12">
                  {/* Location Input */}
                  <div className="lg:col-span-4 space-y-2">
                    <Label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.1em] text-primary bg-primary/5 w-fit px-3 py-1 rounded-lg ml-1">
                      <MapPin className="w-3 h-3" /> PROPERTY LOCATION
                    </Label>
                    <div className="relative group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                      <Input 
                        placeholder="Search City, Locality, Project..." 
                        className="h-11 rounded-2xl border-none bg-slate-50/50 text-sm font-bold text-slate-900 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all shadow-inner pr-24 pl-12" 
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                        <button className="text-slate-300 hover:text-primary transition-colors"><Mic className="w-5 h-5" /></button>
                        <button className="text-slate-300 hover:text-primary transition-colors"><Target className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </div>

                  {/* Type Selector */}
                  <div className="lg:col-span-3 space-y-2">
                    <Label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1">
                      <Building2 className="w-3 h-3" /> TYPE
                    </Label>
                    <Select defaultValue="apartment">
                      <SelectTrigger className="h-11 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner hover:bg-slate-100/50 transition-all">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-3xl ring-1 ring-slate-100">
                        <SelectItem value="apartment">Apartment</SelectItem>
                        <SelectItem value="villa">Villa</SelectItem>
                        <SelectItem value="plot">Plot</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Rooms Selector */}
                  <div className="lg:col-span-2 space-y-2">
                    <Label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1">
                      <Bed className="w-3 h-3" /> ROOMS
                    </Label>
                    <Select defaultValue="any">
                      <SelectTrigger className="h-11 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner hover:bg-slate-100/50 transition-all">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-3xl ring-1 ring-slate-100">
                        <SelectItem value="any">Any BHK</SelectItem>
                        <SelectItem value="1">1 BHK</SelectItem>
                        <SelectItem value="2">2 BHK</SelectItem>
                        <SelectItem value="3">3 BHK</SelectItem>
                        <SelectItem value="4">4+ BHK</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Budget Selector */}
                  <div className="lg:col-span-3">
                    <BudgetDropdown value={budgetRange} onChange={setBudgetRange} />
                  </div>
                </div>

                {/* ROW 3: REFINED ACTION ROW - Consistent Single Line */}
                <div className="flex items-center justify-between gap-4 border-t pt-8 border-slate-100 overflow-x-auto no-scrollbar">
                  <div className="flex items-center gap-4 shrink-0">
                    {/* Verified Chip with radio-style indicator */}
                    <button 
                      onClick={() => setIsVerifiedOnly(!isVerifiedOnly)} 
                      className={cn(
                        "flex items-center gap-3 h-11 px-6 rounded-full border transition-all font-black text-[10px] uppercase tracking-[0.15em] bg-white shadow-sm shrink-0", 
                        isVerifiedOnly ? "border-primary text-primary" : "border-slate-100 text-slate-400 hover:border-slate-200"
                      )}
                    >
                      <div className={cn("w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0", isVerifiedOnly ? "border-primary" : "border-slate-200")}>
                        {isVerifiedOnly && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                      </div>
                      <ShieldCheck className="w-4 h-4" /> VERIFIED
                    </button>

                    {/* Skip Already Seen Chip with radio-style indicator */}
                    <button 
                      onClick={() => setIsSkipSeen(!isSkipSeen)} 
                      className={cn(
                        "flex items-center gap-3 h-11 px-6 rounded-full border transition-all font-black text-[10px] uppercase tracking-[0.15em] bg-white shadow-sm shrink-0", 
                        isSkipSeen ? "border-primary text-primary" : "border-slate-100 text-slate-400 hover:border-slate-200"
                      )}
                    >
                      <div className={cn("w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0", isSkipSeen ? "border-primary" : "border-slate-200")}>
                        {isSkipSeen && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                      </div>
                      <EyeOff className="w-4 h-4" /> SKIP ALREADY SEEN
                    </button>

                    {/* All Sellers Dropdown */}
                    <Select value={postedBy} onValueChange={setPostedBy}>
                      <SelectTrigger className="h-11 px-6 rounded-full border-none bg-slate-50/50 font-black text-[10px] uppercase tracking-[0.15em] text-slate-500 focus:ring-0 hover:bg-slate-100 transition-all shadow-inner shrink-0 gap-3">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          <SelectValue placeholder="ALL SELLERS" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-3xl">
                        <SelectItem value="all">ALL SELLERS</SelectItem>
                        <SelectItem value="owner">BY OWNER</SelectItem>
                        <SelectItem value="agent">BY AGENT</SelectItem>
                        <SelectItem value="builder">BY BUILDER</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Nearby Dropdown */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <button className="flex items-center gap-3 h-11 px-6 rounded-full border-none bg-slate-50/50 font-black text-[10px] uppercase tracking-[0.15em] hover:bg-slate-100 transition-all text-slate-500 shadow-inner shrink-0">
                          <MapPin className="w-4 h-4 text-primary" />
                          NEARBY
                          <ChevronDown className="w-3.5 h-3.5 opacity-40 ml-1" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-64 p-3 rounded-[1.5rem] bg-white border border-slate-100 shadow-3xl z-50 ring-1 ring-slate-100">
                        <div className="space-y-2">
                          <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1 px-1">Proximity Features</p>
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
                  </div>

                  <div className="flex-1" />

                  {/* Primary Actions Cluster - Right Aligned */}
                  <div className="flex items-center gap-4 shrink-0">
                    <Button 
                      variant="outline" 
                      className="h-11 px-8 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-primary border-primary/20 bg-primary/5 hover:bg-primary/10 gap-3 border-2"
                      onClick={() => setIsSearchOpen(true)}
                    >
                      <Filter className="w-4 h-4" /> ADVANCED
                    </Button>

                    <Button className="h-11 px-10 rounded-full bg-primary hover:bg-primary/95 text-white font-black text-[11px] uppercase tracking-[0.25em] gap-3 shadow-[0_15px_40px_rgba(37,99,235,0.25)] transition-all hover:scale-[1.03] active:scale-95">
                      <Search className="w-4 h-4" /> SEARCH PROPERTY
                    </Button>
                  </div>
                </div>
              </Card>

              {/* ACTION LINKS */}
              <div className="flex flex-wrap items-center justify-center gap-12 py-8">
                <Link href="/services" className="flex items-center gap-2.5 text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 hover:text-primary transition-all group">
                  <Globe className="w-4 h-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" /> Explore Ecosystem
                </Link>
                <button 
                  onClick={() => handleExpertAction('call')}
                  className="flex items-center gap-2.5 text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 hover:text-primary transition-all group"
                >
                  <Headphones className="w-4 h-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" /> Talk to Advisor
                </button>
                <Link href="/plans" className="flex items-center gap-2.5 text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 hover:text-accent transition-all group">
                  <Sparkles className="w-4 h-4 text-accent opacity-40 group-hover:opacity-100 transition-opacity" /> Premium Plan
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM VALUE PROP */}
        <section className="container py-24 px-4 mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto text-primary shadow-xl">
                    <ShieldCheck className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-black uppercase tracking-tight">Verified by PropNavX</h3>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">Every property is thoroughly verified by experts and undergoes a comprehensive legal audit before being presented to you.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto text-accent shadow-xl">
                    <Sparkles className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-black uppercase tracking-tight">AI Matching Layer</h3>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">Our matching engine aligns property data with your lifestyle and financial matrix for 98% accuracy.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center mx-auto text-slate-900 shadow-xl">
                    <CheckCircle2 className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-black uppercase tracking-tight">Direct Connections</h3>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">Zero spam policy. We facilitate direct, vetted communication between serious buyers and verified sellers.</p>
              </div>
           </div>
        </section>

        {/* SERVICES GRID */}
        <section className="bg-slate-50 py-24 px-4 overflow-hidden relative border-y border-slate-100">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl" />
           <div className="container mx-auto max-w-7xl relative z-10">
              <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                 <div>
                    <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tight leading-tight">Everything Beyond <span className="text-primary">List</span>ings</h2>
                    <p className="text-slate-500 text-xl font-light mt-2">End-to-end procedural support for your real estate journey.</p>
                 </div>
                 <Link href="/services">
                    <Button variant="outline" className="h-14 px-8 rounded-xl border-2 font-black uppercase text-[10px] tracking-widest gap-2">Explore All Services <ArrowRight className="w-4 h-4" /></Button>
                 </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {[
                   { t: "Legal Due Diligence", d: "Scan RERA and litigation history", i: Landmark, link: "/legal-check", c: "bg-orange-50 text-orange-600" },
                   { t: "Instant Valuation", d: "AI market value in 30 seconds", i: Calculator, link: "/ai-valuation", c: "bg-blue-50 text-blue-600" },
                   { t: "Home Loan Assist", d: "15+ Banks, single application", i: Landmark, link: "/loan-assistance", c: "bg-indigo-50 text-indigo-600" },
                   { t: "Rental Agreement", d: "Digital signature & e-stamping", i: FileText, link: "/rental-agreement", c: "bg-emerald-50 text-emerald-700" },
                   { t: "Interior Design", d: "AI-led concepts and execution", i: Palette, link: "/interior-ai", c: "bg-pink-50 text-pink-600" },
                   { t: "Packers & Movers", d: "Vetted logistics for safe moves", i: Truck, link: "/packers-movers", c: "bg-cyan-50 text-cyan-600" },
                   { t: "Home Construction", d: "End-to-end building experts", i: Hammer, link: "/home-construction", c: "bg-slate-50 text-slate-600" },
                   { t: "Manage Property", d: "Hands-free asset management", i: Building2, link: "/property-management", c: "bg-purple-50 text-purple-600" }
                 ].map((s, i) => (
                   <Link href={s.link} key={i}>
                     <Card className="p-8 border-none shadow-sm hover:shadow-xl transition-all duration-500 group rounded-[2.5rem] bg-white h-full flex flex-col items-center text-center space-y-4">
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6", s.c)}>
                           <s.i className="w-8 h-8" />
                        </div>
                        <h4 className="font-black text-sm uppercase tracking-tight text-slate-900 leading-tight">{s.t}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{s.d}</p>
                     </Card>
                   </Link>
                 ))}
              </div>
           </div>
        </section>

        {/* AI INSIGHTS STRIP */}
        <section className="container py-24 px-4 mx-auto max-w-7xl">
           <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px] group-hover:scale-110 transition-transform duration-1000" />
              <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
                 <Brain className="w-12 h-12 text-primary" />
              </div>
              <div className="flex-1 space-y-4 text-center md:text-left">
                 <h3 className="text-4xl font-black font-headline tracking-tight">Not sure where to start?</h3>
                 <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                    Take our AI-powered lifestyle quiz. We'll analyze your commute, schools, and vibe preferences to find your perfect sub-locality in under 2 minutes.
                 </p>
              </div>
              <Link href="/lifestyle-quiz" className="shrink-0">
                <Button className="h-16 px-12 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shadow-2xl">Start Quiz</Button>
              </Link>
           </div>
        </section>

        {/* PLATFORM INTEGRITY INDEX (STATS) */}
        <section className="py-24 bg-slate-50/50 border-y border-slate-100">
           <div className="container mx-auto max-w-7xl px-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                 {[
                   { v: "35L+", l: "Verified Listings", i: Building2 },
                   { v: "850+", l: "Cities Covered", i: Globe },
                   { v: "2.1Cr+", l: "Trusted Users", i: Users },
                   { v: "100%", l: "Transparency", i: ShieldCheck }
                 ].map((stat, i) => (
                   <div key={i} className="space-y-3 group">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto text-primary group-hover:scale-110 transition-transform">
                         <stat.i className="w-6 h-6" />
                      </div>
                      <div className="text-4xl font-black text-slate-900 tracking-tighter">{stat.v}</div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.l}</p>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* VISION & MISSION Matrix */}
        <section className="container py-24 px-4 mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 p-12 bg-white border-2 border-slate-100 rounded-[3rem] shadow-xl relative overflow-hidden">
                 <div className="absolute top-0 left-0 p-8 opacity-5">
                    <Milestone className="w-64 h-64 text-slate-200" />
                 </div>
                 <Badge className="bg-primary/10 text-primary border-none px-4 py-1 font-black text-[10px] uppercase tracking-widest">Our Vision 🌟</Badge>
                 <h3 className="text-3xl font-black font-headline leading-tight italic text-slate-900 relative z-10">
                    "To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless."
                 </h3>
                 <div className="pt-6 flex items-center gap-4 text-slate-500 relative z-10">
                    <div className="w-12 h-0.5 bg-primary" />
                    <span className="text-[10px] font-black uppercase tracking-widest">PropNavX Strategy Board</span>
                 </div>
              </div>

              <div className="space-y-10">
                 <div className="space-y-2">
                    <Badge variant="outline" className="text-primary font-black uppercase text-[10px] tracking-widest border-primary/20">Our Mission 🎯</Badge>
                    <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tight">The Verification Protocol</h3>
                 </div>
                 <div className="space-y-6">
                    {[
                      "Eliminate fake listings with a fully verified marketplace",
                      "Empower users with AI-driven, data-backed decisions",
                      "Simplify the property journey from search to closure",
                      "Integrate professionals on a single unified platform",
                      "Deliver a secure, technology-first experience"
                    ].map((m, i) => (
                      <div key={i} className="flex gap-4 items-center group">
                         <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <Check className="w-4 h-4" />
                         </div>
                         <p className="text-slate-600 font-bold text-lg">{m}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-white border-t pt-24 pb-12">
           <div className="container px-4 mx-auto max-w-7xl">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
                 <div className="col-span-2 space-y-6">
                    <Link href="/" className="flex items-center gap-2">
                       <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                          <Sparkles className="text-white w-6 h-6" />
                       </div>
                       <span className="text-2xl font-black font-headline tracking-tighter text-slate-900">PropNavX</span>
                    </Link>
                    <p className="text-slate-500 text-sm leading-relaxed max-sm">
                       India's smartest property ecosystem. Zero fake listings, AI-powered matching, and professional end-to-end procedural support.
                    </p>
                    <div className="flex gap-4">
                      <Link href="https://www.facebook.com/tiwaripromart?mibextid=LQQJ4d" target="_blank">
                        <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-slate-50 text-[#1877F2] hover:bg-[#1877F2]/10 transition-all">
                          <Facebook className="w-5 h-5 fill-current" />
                        </Button>
                      </Link>
                      <Link href="https://www.instagram.com/tiwari_propmart?igshid=OGQ5ZDc2ODk2ZA%3D%3D" target="_blank">
                        <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-slate-50 text-[#E4405F] hover:bg-[#E4405F]/10 transition-all">
                          <Instagram className="w-5 h-5" />
                        </Button>
                      </Link>
                      <Link href="https://www.youtube.com/@tiwaripropmart" target="_blank">
                        <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-slate-50 text-[#FF0000] hover:bg-[#FF0000]/10 transition-all">
                          <Youtube className="w-5 h-5 fill-current" />
                        </Button>
                      </Link>
                      <Link href="https://api.whatsapp.com/send/?phone=%2B919821866200&text&type=phone_number&app_absent=0" target="_blank">
                        <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-slate-50 text-[#25D366] hover:bg-[#25D366]/10 transition-all">
                          <MessageCircle className="w-5 h-5 fill-current" />
                        </Button>
                      </Link>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Search Hub</h5>
                    <ul className="space-y-3 text-sm font-bold text-slate-600">
                       <li><Link href="/search?type=buy" className="hover:text-primary transition-colors">Buy Property</Link></li>
                       <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Property</Link></li>
                       <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                       <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial</Link></li>
                    </ul>
                 </div>
                 <div className="space-y-6">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Services</h5>
                    <ul className="space-y-3 text-sm font-bold text-slate-600">
                       <li><Link href="/legal-check" className="hover:text-primary transition-colors">Legal Health</Link></li>
                       <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">AI Valuation</Link></li>
                       <li><Link href="/rental-agreement" className="hover:text-primary transition-colors">Rental Contract</Link></li>
                       <li><Link href="/services" className="hover:text-primary transition-colors">All Services</Link></li>
                    </ul>
                 </div>
                 <div className="space-y-6">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Platform</h5>
                    <ul className="space-y-3 text-sm font-bold text-slate-600">
                       <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Experts</Link></li>
                       <li><Link href="/insights" className="hover:text-primary transition-colors">Market Trends</Link></li>
                       <li><Link href="/plans" className="hover:text-primary transition-colors">Pricing Plans</Link></li>
                       <li><Link href="/grievance" className="hover:text-primary transition-colors">Support Center</Link></li>
                    </ul>
                 </div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-slate-100">
                 <div className="flex items-center gap-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                    <span>© 2024 PropNavX AI</span>
                    <span className="hidden sm:inline">•</span>
                    <span>Privacy Policy</span>
                    <span className="hidden sm:inline">•</span>
                    <span>Terms of Service</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Badge variant="outline" className="border-slate-200 text-slate-400 text-[8px] font-black uppercase py-1 px-4 rounded-lg">RERA Compliant Ecosystem</Badge>
                    <div className="flex items-center gap-2 text-primary">
                       <ShieldCheck className="w-5 h-5" />
                       <span className="text-[10px] font-black uppercase tracking-widest">PCI-DSS Secure</span>
                    </div>
                 </div>
              </div>
           </div>
        </footer>
        
        <FloatingSearchInterface 
          isOpen={isSearchOpen} 
          onOpenChange={setIsSearchOpen} 
        />

        {/* Global Lead Capture */}
        <LeadCaptureDialog 
          isOpen={isLeadCaptureOpen} 
          onOpenChange={setIsLeadCaptureOpen} 
          actionType={leadActionType}
        />
      </TooltipProvider>
    </div>
  );
}
