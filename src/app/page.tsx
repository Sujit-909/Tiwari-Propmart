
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
  Map as MapIcon,
  MousePointer2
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

function BudgetDropdown({ value, onChange }: { value: number[], onChange: (v: number[]) => void }) {
  const formatValue = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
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
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [postedBy, setPostedBy] = useState('all');
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [leadActionType, setLeadActionType] = useState<LeadActionType>('call');

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleExpertAction = (type: LeadActionType) => {
    setLeadActionType(type);
    setIsLeadCaptureOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO SECTION */}
        <section className="relative w-full bg-background h-[70vh] border-b overflow-hidden">
          <HeroCarousel />
        </section>

        {/* SEARCH CONSOLE - Positioned BELOW hero with gap */}
        <section className="bg-[#F9FAFB] py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <Card className="bg-white rounded-[3rem] shadow-[0_25px_80px_rgba(0,0,0,0.06)] border border-slate-100 p-8 sm:p-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
              
              {/* Row 1: Search By Tabs */}
              <div className="flex items-center gap-6 mb-10 overflow-x-auto no-scrollbar pb-2">
                <span className="text-[11px] font-black uppercase text-slate-400 tracking-[0.2em] shrink-0">Search By:</span>
                <Tabs value={activeIntent} onValueChange={setActiveIntent} className="w-auto">
                  <TabsList className="bg-transparent p-0 h-auto gap-3">
                    {SEARCH_TABS.map((tab) => (
                      <TabsTrigger 
                        key={tab.id}
                        value={tab.id} 
                        className={cn(
                          "flex items-center gap-2.5 h-10 px-6 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all",
                          "data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-xl",
                          "data-[state=inactive]:text-slate-500 data-[state=inactive]:hover:bg-slate-50"
                        )}
                      >
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              {/* Row 2: Search Fields Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-end mb-12">
                <div className="lg:col-span-4 space-y-2">
                  <Label className="text-[11px] font-black uppercase tracking-[0.1em] text-primary bg-primary/5 w-fit px-3 py-1 rounded-lg ml-1">Property Location</Label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                    <Input placeholder="Search City, Locality, Project..." className="h-11 rounded-2xl border-none bg-slate-50/50 text-sm font-bold pl-12 pr-20 focus:bg-white transition-all shadow-inner" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button className="text-slate-300 hover:text-primary transition-colors"><Mic className="w-5 h-5" /></button>
                      <button className="text-slate-300 hover:text-primary transition-colors" title="Use GPS"><Target className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-3 space-y-2">
                  <Label className="text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1">Type</Label>
                  <Select defaultValue="apartment">
                    <SelectTrigger className="h-11 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner">
                      <div className="flex items-center gap-2"><Building2 className="w-3.5 h-3.5 text-primary" /><SelectValue /></div>
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                      <SelectItem value="plot">Plot</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="lg:col-span-2 space-y-2">
                  <Label className="text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 px-1 ml-1">Rooms</Label>
                  <Select defaultValue="any">
                    <SelectTrigger className="h-11 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner">
                      <div className="flex items-center gap-2"><Bed className="w-3.5 h-3.5 text-primary" /><SelectValue /></div>
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      <SelectItem value="any">Any BHK</SelectItem>
                      <SelectItem value="1">1 BHK</SelectItem>
                      <SelectItem value="2">2 BHK</SelectItem>
                      <SelectItem value="3">3 BHK</SelectItem>
                      <SelectItem value="4">4 BHK</SelectItem>
                      <SelectItem value="5">5 BHK</SelectItem>
                      <SelectItem value="s">Studio (S)</SelectItem>
                      <SelectItem value="d">Duplex (D)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="lg:col-span-3">
                  <BudgetDropdown value={budgetRange} onChange={setBudgetRange} />
                </div>
              </div>

              {/* Row 3: Filters & Primary Actions */}
              <div className="flex flex-col lg:flex-row items-center gap-6 border-t pt-10 border-slate-100">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar w-full lg:w-auto flex-nowrap pb-1">
                  <button onClick={() => setIsVerifiedOnly(!isVerifiedOnly)} className={cn("flex items-center gap-2 h-10 px-5 rounded-full border transition-all font-black text-[10px] uppercase tracking-widest bg-white shrink-0", isVerifiedOnly ? "border-primary text-primary" : "text-slate-400")}>
                    <div className={cn("w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center", isVerifiedOnly ? "border-primary" : "border-slate-200")}>{isVerifiedOnly && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}</div>
                    Verified
                  </button>
                  <button onClick={() => setIsSkipSeen(!isSkipSeen)} className={cn("flex items-center gap-2 h-10 px-5 rounded-full border transition-all font-black text-[10px] uppercase tracking-widest bg-white shrink-0", isSkipSeen ? "border-primary text-primary" : "text-slate-400")}>
                    <div className={cn("w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center", isSkipSeen ? "border-primary" : "border-slate-200")}>{isSkipSeen && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}</div>
                    Hide Seen Properties
                  </button>
                  <Select value={postedBy} onValueChange={setPostedBy}>
                    <SelectTrigger className="h-10 px-5 rounded-full border-none bg-slate-50 font-black text-[10px] uppercase tracking-widest text-slate-500 shadow-inner shrink-0 gap-3">
                      <Users className="w-3.5 h-3.5 text-primary" /><SelectValue placeholder="All Sellers" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl"><SelectItem value="all">All Sellers</SelectItem><SelectItem value="owner">By Owner</SelectItem></SelectContent>
                  </Select>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="flex items-center gap-2 h-10 px-5 rounded-full bg-slate-50 font-black text-[10px] uppercase tracking-widest text-slate-500 shadow-inner shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-primary" /> Nearby <ChevronDown className="w-3 h-3 opacity-40" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56 p-3 rounded-2xl"><div className="space-y-1">{NEARBY_OPTIONS.map(opt => <div key={opt.id} className="p-2 hover:bg-slate-50 rounded-lg text-xs font-bold text-slate-600 cursor-pointer">{opt.label}</div>)}</div></PopoverContent>
                  </Popover>
                </div>

                <div className="flex-1" />

                <div className="flex items-center gap-3 w-full lg:w-auto shrink-0">
                  <Button variant="outline" className="h-11 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 gap-2" onClick={() => setIsSearchOpen(true)}>
                    <Filter className="w-4 h-4" /> Advanced
                  </Button>
                  <Link href="/search?view=map">
                    <Button variant="outline" className="h-11 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 gap-2 border-primary/20 text-primary bg-primary/5 hover:bg-primary/10">
                      <MapIcon className="w-4 h-4" /> Search on Map
                    </Button>
                  </Link>
                  <Button className="h-11 px-8 rounded-xl bg-primary hover:bg-primary/95 text-white font-black text-[10px] uppercase tracking-widest gap-2 shadow-xl shadow-primary/20">
                    <Search className="w-4 h-4" /> Search Property
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Vision & Integrity Sections */}
        <section className="container py-24 px-4 mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto text-primary shadow-xl"><ShieldCheck className="w-8 h-8" /></div>
                 <h3 className="text-xl font-black uppercase tracking-tight">Verified by PropNavX</h3>
                 <p className="text-slate-500 text-sm font-medium">Thorough expert vetting and legal audit for every listing.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto text-accent shadow-xl"><Sparkles className="w-8 h-8" /></div>
                 <h3 className="text-xl font-black uppercase tracking-tight">AI Matching Layer</h3>
                 <p className="text-slate-500 text-sm font-medium">Matches lifestyle and financial goals with 98% precision.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center mx-auto text-slate-900 shadow-xl"><CheckCircle2 className="w-8 h-8" /></div>
                 <h3 className="text-xl font-black uppercase tracking-tight">Direct Connections</h3>
                 <p className="text-slate-500 text-sm font-medium">Vetted communication between serious buyers and verified sellers.</p>
              </div>
           </div>
        </section>

        <footer className="bg-white border-t pt-24 pb-12">
           <div className="container px-4 mx-auto max-w-7xl">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
                 <div className="col-span-2 space-y-6">
                    <Link href="/" className="flex items-center gap-2">
                       <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg"><Sparkles className="text-white w-6 h-6" /></div>
                       <span className="text-2xl font-black font-headline tracking-tighter text-slate-900">PropNavX</span>
                    </Link>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-xs">India's smartest property ecosystem. AI-powered matching and professional end-to-end support.</p>
                    <div className="flex gap-4">
                      <Button variant="ghost" size="icon" className="rounded-xl bg-slate-50 text-[#1877F2]"><Facebook className="w-5 h-5 fill-current" /></Button>
                      <Button variant="ghost" size="icon" className="rounded-xl bg-slate-50 text-[#E4405F]"><Instagram className="w-5 h-5" /></Button>
                      <Button variant="ghost" size="icon" className="rounded-xl bg-slate-50 text-[#FF0000]"><Youtube className="w-5 h-5 fill-current" /></Button>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Search Hub</h5>
                    <ul className="space-y-3 text-sm font-bold text-slate-600">
                       <li><Link href="/search?type=buy" className="hover:text-primary transition-colors">Buy Property</Link></li>
                       <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Property</Link></li>
                    </ul>
                 </div>
                 <div className="space-y-6">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Services</h5>
                    <ul className="space-y-3 text-sm font-bold text-slate-600">
                       <li><Link href="/legal-check" className="hover:text-primary transition-colors">Legal Health</Link></li>
                       <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">AI Valuation</Link></li>
                    </ul>
                 </div>
                 <div className="space-y-6">
                    <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Platform</h5>
                    <ul className="space-y-3 text-sm font-bold text-slate-600">
                       <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Experts</Link></li>
                       <li><Link href="/insights" className="hover:text-primary transition-colors">Market Trends</Link></li>
                    </ul>
                 </div>
              </div>
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-slate-100">
                 <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">© 2024 PropNavX AI • Privacy • Terms</p>
                 <Badge variant="outline" className="border-slate-200 text-slate-400 text-[8px] font-black uppercase py-1 px-4 rounded-lg">RERA Compliant Ecosystem</Badge>
              </div>
           </div>
        </footer>
        
        <FloatingSearchInterface isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} />
        <LeadCaptureDialog isOpen={isLeadCaptureOpen} onOpenChange={setIsLeadCaptureOpen} actionType={leadActionType} />
      </TooltipProvider>
    </div>
  );
}
