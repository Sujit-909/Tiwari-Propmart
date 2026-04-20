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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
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
  Mail,
  User,
  X
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import HeroCarousel from '@/components/layout/HeroCarousel';
import { Checkbox } from '@/components/ui/checkbox';
import FloatingSearchInterface from '@/components/search/FloatingSearchInterface';
import ServicePlansDialog from '@/components/services/ServicePlansDialog';
import { toast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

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
  const [isPlansOpen, setIsPlansOpen] = useState(false);

  // Office Action States
  const [isContactOptionsOpen, setIsContactOptionsOpen] = useState(false);
  const [isScheduleVisitOpen, setIsScheduleVisitOpen] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentGiven) {
      toast({
        variant: "destructive",
        title: "Consent Required",
        description: "Please agree to be contacted to proceed with scheduling."
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsScheduleVisitOpen(false);
      toast({
        title: "Visit Scheduled!",
        description: "An expert will contact you shortly to confirm your visit.",
      });
    }, 1500);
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
                    <button 
                      onClick={() => setIsPlansOpen(true)}
                      className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-accent" /> Service Plan
                    </button>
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

        {/* OUR MISSION SECTION */}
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

        {/* CRM SECTION */}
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

        {/* OFFICE PRESENCE SECTION (REDESIGNED COMPACT) */}
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <Badge className="bg-primary/5 text-primary border-primary/20 px-6 py-2 font-black text-[10px] uppercase tracking-[0.3em] rounded-xl">Our Presence</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight leading-tight">Visit Our <span className="text-primary">Offices</span></h3>
              <p className="text-slate-500 text-lg font-light">Compact, reliable, and always ready to serve you across Greater Noida.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Head Office Compact */}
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
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => setIsContactOptionsOpen(true)}>
                      <Phone className="w-3 h-3" /> Contact
                   </Button>
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => setIsScheduleVisitOpen(true)}>
                      <Calendar className="w-3 h-3" /> Schedule
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg bg-white shadow-sm border border-slate-100 hover:text-primary">
                      <Navigation className="w-3.5 h-3.5" />
                   </Button>
                </div>
              </Card>

              {/* Branch Office Compact */}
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
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => setIsContactOptionsOpen(true)}>
                      <Phone className="w-3 h-3" /> Contact
                   </Button>
                   <Button variant="outline" size="sm" className="rounded-lg h-9 text-[9px] font-black uppercase tracking-widest border-2 gap-2" onClick={() => setIsScheduleVisitOpen(true)}>
                      <Calendar className="w-3 h-3" /> Schedule
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg bg-white shadow-sm border border-slate-100 hover:text-accent">
                      <Navigation className="w-3.5 h-3.5" />
                   </Button>
                </div>
              </Card>

              {/* Support Compact */}
              <Card className="group border-none shadow-sm rounded-3xl bg-slate-50 ring-1 ring-slate-100 p-6 space-y-6 hover:shadow-xl transition-all duration-500 relative overflow-hidden">
                <div className="flex justify-between items-start">
                   <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                      <Clock className="w-5 h-5" />
                   </div>
                   <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase px-2 py-0.5 animate-pulse">24/7 Support</Badge>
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
                <Button className="w-full h-10 rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg shadow-primary/10 mt-2">
                   Call Toll Free
                </Button>
              </Card>
            </div>
          </div>
        </section>

        {/* MODALS / DIALOGS */}
        
        {/* 1. Contact Options Dialog */}
        <Dialog open={isContactOptionsOpen} onOpenChange={setIsContactOptionsOpen}>
          <DialogContent className="max-w-md rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
             <div className="bg-primary p-8 text-white text-center">
                <DialogHeader>
                   <DialogTitle className="text-2xl font-black">Choose Contact Method</DialogTitle>
                   <DialogDescription className="text-white/70 text-sm">How would you like to connect with our experts?</DialogDescription>
                </DialogHeader>
             </div>
             <div className="p-8 space-y-4">
                <Button variant="outline" className="w-full h-16 rounded-2xl border-2 flex items-center justify-between px-6 group hover:border-primary" onClick={() => { window.location.href="tel:01204456969"; setIsContactOptionsOpen(false); }}>
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-sm uppercase">Call Now</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Immediate Voice Support</p>
                      </div>
                   </div>
                   <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-all" />
                </Button>

                <Button variant="outline" className="w-full h-16 rounded-2xl border-2 flex items-center justify-between px-6 group hover:border-emerald-500" onClick={() => { window.open("https://wa.me/9101204456969", "_blank"); setIsContactOptionsOpen(false); }}>
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-sm uppercase">WhatsApp Chat</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Chat with Business Support</p>
                      </div>
                   </div>
                   <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-all" />
                </Button>
             </div>
             <div className="px-8 pb-8 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">All interactions are logged in our secure audit trail.</p>
             </div>
          </DialogContent>
        </Dialog>

        {/* 2. Schedule Visit Dialog */}
        <Dialog open={isScheduleVisitOpen} onOpenChange={setIsScheduleVisitOpen}>
          <DialogContent className="max-w-4xl rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
             <div className="bg-slate-900 p-10 text-white relative">
                {/* PROMINENT CLOSE BUTTON */}
                <button 
                  onClick={() => setIsScheduleVisitOpen(false)}
                  className="absolute right-8 top-8 w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white shadow-xl z-50 group"
                >
                  <X className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>

                <DialogHeader>
                   <div className="flex items-center gap-4 mb-2">
                      <Calendar className="w-10 h-10 text-primary" />
                      <DialogTitle className="text-4xl font-black tracking-tight">Schedule Site Visit</DialogTitle>
                   </div>
                   <DialogDescription className="text-slate-400 text-xl font-light">Coordinate a verified property tour with a dedicated relationship manager.</DialogDescription>
                </DialogHeader>
             </div>
             
             <form onSubmit={handleScheduleSubmit} className="p-12 space-y-10 max-h-[75vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-3">
                      <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400 flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-primary" /> Full Name
                      </Label>
                      <Input placeholder="Enter your name" className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 text-lg font-medium" required />
                   </div>
                   <div className="space-y-3">
                      <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400 flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-primary" /> Mobile Number
                      </Label>
                      <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 text-lg font-medium" required />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-3">
                      <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400 flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary" /> Preferred Date
                      </Label>
                      <Input type="date" className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 text-lg font-medium" required />
                   </div>
                   <div className="space-y-3">
                      <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-primary" /> Time Slot
                      </Label>
                      <Select required>
                         <SelectTrigger className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 text-lg font-medium">
                            <SelectValue placeholder="Select Window" />
                         </SelectTrigger>
                         <SelectContent className="rounded-2xl border-none shadow-3xl">
                            <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                            <SelectItem value="evening">Evening (4 PM - 7 PM)</SelectItem>
                         </SelectContent>
                      </Select>
                   </div>
                </div>

                <div className="space-y-3">
                   <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Interested In (Optional)</Label>
                   <Input placeholder="e.g. 3BHK Apartments in Greater Noida West" className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 text-lg font-medium" />
                </div>

                <div className="space-y-3">
                   <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Additional Notes</Label>
                   <Textarea placeholder="Any specific requirements for the visit..." className="rounded-2xl min-h-[120px] p-6 border-slate-100 bg-slate-50/50 text-lg font-medium" />
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex items-start space-x-4 p-8 bg-primary/5 rounded-[2rem] border border-primary/10">
                    <Checkbox id="visit-consent" className="mt-1 w-6 h-6 rounded-lg" checked={consentGiven} onCheckedChange={(c) => setConsentGiven(!!c)} />
                    <div className="grid gap-2 leading-none">
                      <label htmlFor="visit-consent" className="text-lg font-bold leading-tight text-slate-900 cursor-pointer">
                        I agree to be contacted by an expert regarding the requested services and property visits.
                      </label>
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                        Your details are <span className="text-primary font-black">सुरक्षित (safe)</span> and will not be shared with third parties.
                      </p>
                    </div>
                  </div>
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-3xl shadow-primary/30 transition-all hover:scale-[1.01] active:scale-95">
                   {isSubmitting ? <><Loader2 className="w-8 h-8 animate-spin" /> Finalizing Request...</> : <><CheckCircle2 className="w-8 h-8" /> Confirm Visit Request</>}
                </Button>
             </form>
          </DialogContent>
        </Dialog>

        {/* 3. Service Plans Dialog */}
        <ServicePlansDialog isOpen={isPlansOpen} onOpenChange={setIsPlansOpen} />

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
      </TooltipProvider>
    </div>
  );
}
