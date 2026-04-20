"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { TooltipProvider } from "@/components/ui/tooltip";
import { 
  Search, 
  ShieldCheck, 
  MapPin, 
  CircleDollarSign,
  Sparkles,
  CheckCircle,
  BadgeCheck,
  ArrowRight,
  Target,
  CheckCircle2,
  Facebook,
  Instagram,
  Users
} from 'lucide-react';
import Link from 'next/link';
import HeroCarousel from '@/components/layout/HeroCarousel';
import PropertyCardLight from '@/components/property/PropertyCardLight';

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
                          placeholder="Search Mumbai, Bengaluru..." 
                          className="h-10 md:h-11 pl-9 pr-14 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-[11px] md:text-xs shadow-none focus:bg-white focus:ring-1 transition-all" 
                        />
                      </div>
                    </div>

                    <div className="space-y-1 lg:w-48">
                      <div className="flex justify-between items-center px-1">
                        <Label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Budget Hub</Label>
                        <span className="text-[9px] font-black text-primary bg-primary/5 px-1 rounded-sm">
                          {formatPrice(budgetRange[0])}-{formatPrice(budgetRange[1])}
                        </span>
                      </div>
                      <div className="h-10 md:h-11 flex items-center px-2">
                        <Slider value={budgetRange} min={0} max={1000} step={5} onValueChange={setBudgetRange} className="cursor-pointer" />
                      </div>
                    </div>

                    <Button className="h-10 md:h-11 w-full lg:w-48 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] shadow-lg shadow-primary/10 flex gap-1.5 group shrink-0">
                      <Search className="w-3 h-3" /> High Performance Search
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* HIGH PERFORMANCE DISCOVERY HUB - ZERO HEAVY MEDIA */}
        <section className="py-24 bg-slate-50/50">
          <div className="container px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-3">
                <Badge variant="outline" className="py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
                  Metadata Discovery Architecture
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight leading-none">
                  Recommended <span className="text-primary">Discoveries</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl text-lg">Lightweight, insight-first property units. Every card is optimized for decision speed, not bandwidth consumption.</p>
              </div>
              <Link href="/search">
                <Button variant="outline" className="rounded-xl border-2 font-bold gap-2 group h-14 px-8 text-sm">
                   Explore Full Lifecycle <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

        {/* VISION & CRM LAYER EXPLANATION */}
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
                          <span className="text-xl font-medium text-slate-700 leading-tight group-hover:text-primary transition-colors">{item}</span>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* UPDATED FOOTER TO MATCH DESIGN */}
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
                  <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Home</Link></li>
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
      </TooltipProvider>
    </div>
  );
}
