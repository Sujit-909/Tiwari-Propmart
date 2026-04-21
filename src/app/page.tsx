
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
  Mail,
  Bed,
  Filter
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
  const [budgetRange, setBudgetRange] = useState([0, 10]); // In Crores
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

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

          {/* SEARCH CONSOLE */}
          <div className="container relative z-40 mt-12 px-4 pb-12 mx-auto">
            <div className="max-w-[1200px] mx-auto">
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
                    <Link 
                      href="/plans"
                      className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-accent" /> Service Plan
                    </Link>
                  </div>
                </div>

                {/* MAIN SEARCH ROW */}
                <div className="flex flex-col lg:flex-row items-end gap-3 mb-5">
                  <div className="w-full lg:w-[35%] space-y-1">
                    <Label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-primary bg-primary/10 w-fit px-2 py-0.5 rounded">
                      <MapPin className="w-2.5 h-2.5" /> Property Location
                    </Label>
                    <div className="relative group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                      <Input 
                        placeholder="Search City, Locality, Project..." 
                        className="h-11 rounded-xl border-none bg-slate-50/50 text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-primary/10 transition-all shadow-inner pr-20 pl-10" 
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-white hover:text-primary transition-all"><Mic className="w-3 h-3" /></button>
                        <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-white hover:text-primary transition-all"><Target className="w-3 h-3" /></button>
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:flex-1 space-y-1">
                    <Label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-slate-400 px-1"><Building2 className="w-2.5 h-2.5" /> Type</Label>
                    <Select defaultValue="apartments">
                      <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-none font-bold text-xs shadow-inner">
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-none shadow-2xl ring-1 ring-slate-100">
                        <SelectItem value="apartments">Apartment</SelectItem>
                        <SelectItem value="villas">Villa</SelectItem>
                        <SelectItem value="plots">Plot</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="office">Office</SelectItem>
                        <SelectItem value="industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* BHK Rooms / Configuration */}
                  <div className="w-full lg:flex-1 space-y-1">
                    <Label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-slate-400 px-1"><Bed className="w-2.5 h-2.5" /> Rooms</Label>
                    <Select defaultValue="any">
                      <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-none font-bold text-xs shadow-inner">
                        <SelectValue placeholder="BHK" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-none shadow-2xl ring-1 ring-slate-100">
                        <SelectItem value="any">Any BHK</SelectItem>
                        <SelectItem value="1">1 BHK</SelectItem>
                        <SelectItem value="2">2 BHK</SelectItem>
                        <SelectItem value="3">3 BHK</SelectItem>
                        <SelectItem value="4">4+ BHK</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="w-full lg:flex-1 space-y-1.5">
                    <div className="flex justify-between items-center px-1">
                      <Label className="text-[9px] font-black uppercase tracking-wider text-slate-400">Budget Range</Label>
                    </div>
                    <div className="h-11 flex items-center px-4 bg-slate-50/50 rounded-xl shadow-inner">
                      <Slider value={budgetRange} min={0} max={10} step={0.5} onValueChange={setBudgetRange} className="cursor-pointer" />
                    </div>
                  </div>

                  <Button className="h-11 w-full lg:w-auto px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-[10px] uppercase tracking-widest gap-2 shadow-lg transition-transform hover:scale-[1.02] shrink-0">
                    <Search className="w-4 h-4" /> Search
                  </Button>
                </div>

                {/* INTELLIGENCE ROW */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-4 border-slate-50">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button onClick={() => setIsVerifiedOnly(!isVerifiedOnly)} className={cn("flex items-center gap-2.5 h-8 px-4 rounded-full border transition-all font-black text-[9px] uppercase tracking-widest", isVerifiedOnly ? "bg-primary/10 border-primary text-slate-900 shadow-sm" : "bg-slate-50 border-slate-100 text-slate-400")}>
                      <div className={cn("w-3.5 h-3.5 rounded-full border flex items-center justify-center", isVerifiedOnly ? "border-primary bg-primary" : "border-slate-300")}>{isVerifiedOnly && <Check className="w-2 h-2 text-white" />}</div>
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </button>

                    <button onClick={() => setIsSkipSeen(!isSkipSeen)} className={cn("flex items-center gap-2.5 h-8 px-4 rounded-full border transition-all font-black text-[9px] uppercase tracking-widest", isSkipSeen ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-slate-50 border-slate-100 text-slate-400")}>
                      <div className={cn("w-3.5 h-3.5 rounded-full border flex items-center justify-center", isSkipSeen ? "border-white bg-white" : "border-slate-300")}>{isSkipSeen && <Check className="w-2 h-2 text-slate-900" />}</div>
                      <EyeOff className="w-3.5 h-3.5" /> Skip Already Seen
                    </button>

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

                    <Select defaultValue="all">
                      <SelectTrigger className="h-8 w-40 rounded-full border-slate-100 bg-slate-50 font-black text-[9px] uppercase tracking-widest text-slate-600 focus:ring-0">
                        <div className="flex items-center gap-2">
                          <Users className="w-3 h-3 text-primary" />
                          <SelectValue placeholder="Posted By" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-none shadow-2xl">
                        <SelectItem value="all">All Sellers</SelectItem>
                        <SelectItem value="owner">By Owner</SelectItem>
                        <SelectItem value="agent">By Agent</SelectItem>
                        <SelectItem value="builder">By Builder</SelectItem>
                      </SelectContent>
                    </Select>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 px-4 rounded-full font-black text-[9px] uppercase tracking-widest text-primary border-primary/20 bg-primary/5 hover:bg-primary/10 gap-2"
                      onClick={() => setIsSearchOpen(true)}
                    >
                      <Filter className="w-3.5 h-3.5" /> Advanced Filters
                    </Button>
                  </div>
                  <p className="text-[9px] font-medium text-slate-400 text-center md:text-right">
                    <span className="text-primary font-black uppercase mr-1.5">Tip:</span> 
                    Try "3BHK near metro in Bandra" in AI Search.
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

        {/* OFFICE PRESENCE SECTION */}
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <Badge className="bg-primary/5 text-primary border-primary/20 px-6 py-2 font-black text-[10px] uppercase tracking-[0.3em] rounded-xl">Our Presence</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight leading-tight">Visit Our <span className="text-primary">Offices</span></h3>
              <p className="text-slate-500 text-lg font-light">Compact, reliable, and always ready to serve you across Greater Noida.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="group border-none shadow-sm rounded-3xl bg-slate-50 ring-1 ring-slate-100 p-6 space-y-6 hover:shadow-xl transition-all duration-500">
                <div className="flex justify-between items-start">
                   <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                      <Building2 className="w-5 h-5" />
                   </div>
                   <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase px-2 py-0.5 animate-pulse">24x7 Active</Badge>
                </div>
                <div className="space-y-2">
                   <p className="text-[10px] font-black text-primary uppercase tracking-widest">Head Office</p>
                   <h4 className="text-lg font-black text-slate-900 leading-tight">Tradex Tower-1, Alpha-1</h4>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed">F-05, Commercial Belt, Greater Noida</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => handleExpertAction('call')}>
                      <Phone className="w-3 h-3" /> Contact
                   </Button>
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => handleExpertAction('visit')}>
                      <Calendar className="w-3 h-3" /> Schedule
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg bg-white shadow-sm border border-slate-100 hover:text-primary">
                      <Navigation className="w-3.5 h-3.5" />
                   </Button>
                </div>
              </Card>

              <Card className="group border-none shadow-sm rounded-3xl bg-slate-50 ring-1 ring-slate-100 p-6 space-y-6 hover:shadow-xl transition-all duration-500">
                <div className="flex justify-between items-start">
                   <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shadow-lg">
                      <Building2 className="w-5 h-5" />
                   </div>
                   <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase px-2 py-0.5">Live Now</Badge>
                </div>
                <div className="space-y-2">
                   <p className="text-[10px] font-black text-accent uppercase tracking-widest">Branch Office</p>
                   <h4 className="text-lg font-black text-slate-900 leading-tight">C-204, Techzone - 4</h4>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed">Opp. Cherry Country, Greater Noida West</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => handleExpertAction('call')}>
                      <Phone className="w-3 h-3" /> Contact
                   </Button>
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => handleExpertAction('visit')}>
                      <Calendar className="w-3 h-3" /> Schedule
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg bg-white shadow-sm border border-slate-100 hover:text-accent">
                      <Navigation className="w-3.5 h-3.5" />
                   </Button>
                </div>
              </Card>

              <Card className="group border-none shadow-sm rounded-3xl bg-slate-50 ring-1 ring-slate-100 p-6 space-y-6 hover:shadow-xl transition-all duration-500 relative overflow-hidden">
                <div className="flex justify-between items-start">
                   <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                      <Clock className="w-5 h-5" />
                   </div>
                   <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase px-2 py-0.5 animate-pulse">24x7 Support</Badge>
                </div>
                <div className="space-y-2 relative z-10">
                   <p className="text-[10px] font-black text-primary uppercase tracking-widest">Support Line</p>
                   <h4 className="text-lg font-black text-slate-900 leading-tight">0120 4456 969</h4>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed">Always available for your property needs.</p>
                </div>
                <div className="pt-2 flex flex-col gap-2 relative z-10">
                   <a href="mailto:tiwaripropmart@gmail.com" className="text-[10px] font-bold text-slate-500 hover:text-primary transition-colors flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5" /> tiwaripropmart@gmail.com
                   </a>
                </div>
                <Button className="w-full h-10 rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg shadow-primary/10 mt-2" onClick={() => handleExpertAction('call')}>
                   Call Toll Free
                </Button>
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
                <p className="text-slate-500 text-lg font-light leading-relaxed">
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
