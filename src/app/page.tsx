
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
  Brain,
  Target,
  Mic,
  Headphones,
  Map as MapIcon,
  Home,
  Check,
  Clock,
  LayoutGrid,
  TrendingUp as TrendingIcon,
  CheckCircle2,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
  Users,
  Target as TargetIcon
} from 'lucide-react';
import Link from 'next/link';
import HeroCarousel from '@/components/layout/HeroCarousel';
import PropertyCardLight from '@/components/property/PropertyCardLight';

const QUICK_FILTERS = [
  { label: "Under ₹50L", icon: CircleDollarSign },
  { label: "Ready to Move", icon: CheckCircle },
  { label: "RERA Approved", icon: ShieldCheck },
  { label: "Verified Only", icon: BadgeCheck },
  { label: "No Brokerage", icon: Sparkles }
];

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

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([20, 500]);

  const formatPrice = (val: number) => {
    if (val >= 100) return `${(val / 100).toFixed(1)} Cr`;
    return `${val} L`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO & SEARCH SECTION */}
        <section className="relative w-full bg-background">
          <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative">
            <HeroCarousel />
          </div>

          {/* FLOATING SEARCH CONSOLE */}
          <div className="container relative z-40 mt-2 md:mt-4 px-4 pb-12">
            <div className="max-w-5xl mx-auto">
              <Card className="bg-white/95 backdrop-blur-xl rounded-[1.25rem] md:rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden">
                <div className="bg-white/50 border-b px-4 flex items-center justify-between">
                  <Tabs defaultValue="buy" className="w-auto" onValueChange={setActiveIntent}>
                    <TabsList className="bg-transparent p-0 h-8 md:h-9 gap-3 md:gap-6 justify-start overflow-x-auto no-scrollbar">
                      {['buy', 'rent', 'commercial', 'new-projects', 'yeida'].map((tab) => (
                        <TabsTrigger 
                          key={tab}
                          value={tab} 
                          className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 font-black capitalize text-[9px] md:text-[10px] tracking-widest transition-all text-slate-400 data-[state=active]:text-slate-900 shrink-0 uppercase"
                        >
                          {tab.replace('-', ' ')}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>

                <div className="p-3 md:p-4 space-y-2.5">
                  <div className="flex flex-col lg:flex-row items-stretch lg:items-end lg:justify-between gap-2">
                    <div className="lg:w-64 space-y-1">
                      <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Primary Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-3.5 h-3.5" />
                        <Input 
                          placeholder="Location..." 
                          className="h-10 md:h-11 pl-9 pr-14 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-[11px] md:text-xs shadow-none focus:bg-white focus:ring-1 transition-all" 
                        />
                      </div>
                    </div>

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

                    <Button className="h-10 md:h-11 w-full lg:w-48 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] shadow-lg shadow-primary/10 flex gap-1.5 group shrink-0">
                      <Search className="w-3 h-3" /> Search Discovery
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* HIGH PERFORMANCE DISCOVERY HUB */}
        <section className="py-24 bg-slate-50/50">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
                  Fast discovery Engine
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight leading-none">
                  Recommended <span className="text-primary">Discoveries</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl text-lg">Lightweight, insight-first property units. Zero heavy media loading for maximum speed.</p>
              </div>
              <Link href="/search">
                <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-14 px-8 text-sm">
                   Expand Full Network <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {LIGHTWEIGHT_PROPERTIES.map((prop) => (
                <PropertyCardLight key={prop.id} property={prop} />
              ))}
            </div>
          </div>
        </section>

        {/* VISION & MISSION SECTION */}
        <section className="py-24 bg-white">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
              <div className="flex-1 space-y-8">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-full text-primary font-black text-[10px] uppercase tracking-widest">
                  <Sparkles className="w-3 h-3" /> The PropNavX Vision
                </div>
                <h2 className="text-4xl md:text-6xl font-black font-headline text-slate-900 tracking-tight leading-[1.1]">
                  Redefining the <span className="text-primary">Decision</span> Cycle
                </h2>
                <p className="text-2xl text-slate-600 leading-relaxed font-light max-w-2xl">
                  To create a transparent, intelligent, and trust-driven ecosystem where every property decision is informed by data, not just images.
                </p>
              </div>
              <div className="flex-1 space-y-10">
                 <div className="space-y-12">
                   <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                     <TargetIcon className="w-6 h-6 text-primary" /> Our Core Pillars
                   </h3>
                   <div className="grid grid-cols-1 gap-8">
                     {[
                       "Zero Fake Listings: Every unit is verified against legal records",
                       "Insight-First Discovery: High-performance data chips vs heavy media",
                       "CRM-Integrated Tours: Complete audit trail from request to closing",
                       "AI-Driven Logic: Real-time ROI and appreciation forecasts"
                     ].map((item, i) => (
                       <div key={i} className="flex gap-6 items-start group">
                          <div className="mt-1.5 flex-shrink-0 w-8 h-8 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-sm">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <span className="text-xl font-medium text-slate-700 leading-tight group-hover:text-primary transition-colors">{item}</span>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-950 text-white py-24 border-t border-white/5">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
              <div className="space-y-8">
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-xl shadow-primary/20">
                      <Sparkles className="text-white w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black font-headline tracking-tighter">PropNavX</span>
                  </div>
                </div>
                <p className="text-slate-400 text-lg leading-relaxed font-light">
                  India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
                </p>
              </div>
              <div>
                <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-slate-500">Platform</h4>
                <ul className="space-y-4 text-slate-400 text-base font-medium">
                  <li><Link href="/search" className="hover:text-primary transition-colors">Buy Property</Link></li>
                  <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                  <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial Space</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-slate-500">Intelligence</h4>
                <ul className="space-y-4 text-slate-400 text-base font-medium">
                  <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">Price Predictor</Link></li>
                  <li><Link href="/legal-check" className="hover:text-primary transition-colors">Legal Health Scan</Link></li>
                  <li><Link href="/loan-assistance" className="hover:text-primary transition-colors">Mortgage AI</Link></li>
                </ul>
              </div>
              <div className="space-y-6">
                <h4 className="font-black text-lg mb-2 uppercase tracking-widest text-slate-500">Connect</h4>
                <div className="flex gap-4">
                  <Link href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                    <Facebook className="w-6 h-6" />
                  </Link>
                  <Link href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                    <Instagram className="w-6 h-6" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              <p>© 2024 PropNavX Real Estate. High Performance Discovery Architecture.</p>
              <div className="flex gap-8">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </footer>
      </TooltipProvider>
    </div>
  );
}
