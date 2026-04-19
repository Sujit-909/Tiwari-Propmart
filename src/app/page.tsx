
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
  FileSearch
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

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([20, 500]); // 20L to 500L (5Cr)

  const formatPrice = (val: number) => {
    if (val >= 100) {
      return `₹ ${(val / 100).toFixed(1)} Cr`;
    }
    return `₹ ${val} L`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HERO & SEARCH SECTION */}
      <section className="relative w-full bg-background">
        {/* Hero Section - Viewport Control */}
        <div className="h-[50vh] md:h-[60vh] w-full overflow-hidden relative">
          <HeroCarousel />
        </div>

        {/* FLOATING SEARCH CONSOLE */}
        <div className="container relative z-40 mt-6 md:-mt-8 lg:-mt-10 px-4 pb-20">
          <div className="max-w-5xl mx-auto">
            <Card className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.12)] border border-slate-100/50 overflow-hidden">
              {/* Intent Categorization */}
              <div className="bg-slate-50/50 border-b px-8">
                <Tabs defaultValue="buy" className="w-full" onValueChange={setActiveIntent}>
                  <TabsList className="bg-transparent p-0 h-10 gap-8 justify-start">
                    {['buy', 'rent', 'commercial', 'new-projects'].map((tab) => (
                      <TabsTrigger 
                        key={tab}
                        value={tab} 
                        className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 font-black capitalize text-[10px] tracking-widest transition-all"
                      >
                        {tab.replace('-', ' ')}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              <div className="p-6 space-y-6">
                {/* Search Parameter Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                  {/* Location Field */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Primary Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                      <Input 
                        placeholder="City, Area or Society..." 
                        className="h-11 pl-11 rounded-xl border-2 bg-white focus-visible:ring-primary/10 border-slate-100 font-bold text-sm shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Property Type Field */}
                  <div className="lg:col-span-3 space-y-1.5">
                    <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Property Type</Label>
                    <Select defaultValue="apartment">
                      <SelectTrigger className="h-11 rounded-xl border-2 bg-white border-slate-100 font-bold text-sm">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-primary" />
                          <SelectValue placeholder="Type" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="apartment">Apartment / Flat</SelectItem>
                        <SelectItem value="villa">Luxury Villa</SelectItem>
                        <SelectItem value="independent_house">Independent House</SelectItem>
                        <SelectItem value="plot">Residential Plot</SelectItem>
                        <SelectItem value="office">Commercial Office</SelectItem>
                        <SelectItem value="shop">Retail Shop</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Budget Slider */}
                  <div className="lg:col-span-3 space-y-1.5 px-1">
                    <div className="flex justify-between items-center mb-0.5">
                      <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Budget</Label>
                      <span className="text-[9px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded-lg border border-primary/10 tabular-nums">
                        {formatPrice(budgetRange[0])} - {budgetRange[1] >= 1000 ? '10 Cr+' : formatPrice(budgetRange[1])}
                      </span>
                    </div>
                    <div className="py-2">
                      <Slider 
                        value={budgetRange} 
                        min={0}
                        max={1000} 
                        step={5} 
                        onValueChange={setBudgetRange}
                        className="cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Search Button */}
                  <div className="lg:col-span-2">
                    <Button className="h-11 w-full rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 transition-all flex gap-2">
                      <Search className="w-4 h-4" /> Search
                    </Button>
                  </div>
                </div>
                
                {/* Horizontal Quick Filter Strip */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-hide flex-nowrap -mx-1 px-1">
                    {QUICK_FILTERS.map((filter) => (
                      <button 
                        key={filter.label}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-100 bg-white hover:border-primary/30 hover:bg-primary/5 transition-all group shrink-0 shadow-sm"
                      >
                        <filter.icon className="w-3 h-3 text-slate-400 group-hover:text-primary transition-colors" />
                        <span className="text-[9px] font-black text-slate-600 group-hover:text-slate-900 tracking-tight whitespace-nowrap uppercase">{filter.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
            {[
              { val: "35L+", label: "Verified Listings" },
              { val: "850+", label: "Cities Covered" },
              { val: "2.1Cr+", label: "Trusted Users" },
              { val: "100%", label: "Transparency" }
            ].map((stat, i) => (
              <div key={i} className="text-center group border-r last:border-0 border-slate-100 px-4">
                <div className="text-5xl md:text-6xl font-black font-headline text-slate-900 mb-3 group-hover:text-primary transition-colors tracking-tighter">{stat.val}</div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION SECTION */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="container px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-none shadow-2xl bg-slate-900 text-white p-12 relative overflow-hidden group rounded-[3.5rem]">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-[100px] group-hover:scale-150 transition-transform duration-1000" />
              <div className="relative z-10">
                <div className="w-24 h-24 bg-white/5 backdrop-blur-md rounded-3xl flex items-center justify-center mb-10 border border-white/10">
                  <Sparkles className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-5xl font-black font-headline mb-8 flex items-center gap-4 tracking-tight">
                  Our Vision <Sparkles className="text-accent animate-pulse" />
                </h2>
                <p className="text-3xl text-slate-300 leading-relaxed font-light">
                  To redefine real estate by creating a <span className="text-white font-medium">transparent, intelligent</span> ecosystem where every decision is secure and seamless.
                </p>
              </div>
            </Card>

            <Card className="border-none shadow-2xl bg-white p-12 rounded-[3.5rem] border border-slate-100">
              <div className="w-24 h-24 bg-primary/5 rounded-3xl flex items-center justify-center mb-10 text-primary border border-primary/10">
                <ShieldCheck className="w-12 h-12" />
              </div>
              <h2 className="text-5xl font-black font-headline mb-10 tracking-tight">
                Our Mission
              </h2>
              <ul className="space-y-8">
                {[
                  "Eliminate fake listings with fully verified marketplace",
                  "Empower users with AI-driven, data-backed decisions",
                  "Simplify property journey from search to closure",
                  "Integrate professionals on a single unified platform",
                  "Deliver a secure, technology-first experience"
                ].map((item, i) => (
                  <li key={i} className="flex gap-6 text-slate-600 group">
                    <div className="w-4 h-4 rounded-full bg-primary mt-2 shrink-0 group-hover:scale-125 transition-all shadow-lg shadow-primary/20" />
                    <span className="text-2xl font-bold tracking-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS SECTION */}
      <section className="py-32 bg-white">
        <div className="container px-4">
          <div className="text-center mb-24">
            <Badge variant="outline" className="mb-6 py-2 px-8 bg-primary/5 text-primary border-primary/20 text-xs font-black uppercase tracking-[0.3em]">
              PropNavX Edge
            </Badge>
            <h2 className="text-6xl md:text-7xl font-black font-headline mb-8 tracking-tighter">Our Key <span className="text-primary">Differentiators</span></h2>
            <p className="text-muted-foreground text-2xl max-w-3xl mx-auto font-light leading-relaxed">We leverage cutting-edge technology to bring unparalleled value to the Indian real estate market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                <Sparkles className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Intelligence First</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">AI property scoring, price trends, and demand insights based on real-time behavior.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><Sparkles className="w-5 h-5 text-primary" /> Smart Match</li>
                <li className="flex items-center gap-3"><TrendingUp className="w-5 h-5 text-primary" /> Price Trends</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-green-600 mb-10 group-hover:bg-green-600 group-hover:text-white transition-all shadow-inner">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Full Trust</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">Verified listings and sellers with advanced document validation and risk scoring.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-green-600" /> Fraud Protect</li>
                <li className="flex items-center gap-3"><FileSearch className="w-5 h-5 text-green-600" /> Doc Audit</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center text-orange-600 mb-10 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-inner">
                <TrendingUp className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Data Strategy</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">Locality insights, price history, and rental yield analytics for smart investors.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-orange-600" /> Market Data</li>
                <li className="flex items-center gap-3"><TrendingUp className="w-5 h-5 text-orange-600" /> ROI Predictor</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-purple-50 rounded-3xl flex items-center justify-center text-purple-600 mb-10 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-inner">
                <Building2 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Total Sync</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">Agents, builders, and service providers integrated on one secure platform.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><Building2 className="w-5 h-5 text-purple-600" /> 3D Tours</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-purple-600" /> Pure Support</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - FEATURES GRID */}
      <section className="py-40 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full -mr-96 -mt-96 blur-[150px]" />
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mb-24">
            <h2 className="text-6xl md:text-8xl font-black font-headline mb-10 tracking-tighter">Why Choose <span className="text-primary">PropNavX</span></h2>
            <p className="text-2xl text-slate-400 font-light leading-relaxed">Commitment to delivering a smarter, safer, and more transparent property experience for every user in the Indian market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {[
              { t: "100% Verified Listings", d: "No fake or misleading properties—only authentic and validated listings." },
              { t: "Smarter Decisions with AI", d: "Get insights on pricing, demand, and property value before making a move." },
              { t: "Faster & Easier Journey", d: "From search to site visit to closure—all managed seamlessly." },
              { t: "Transparent & Secure", d: "Clear information, verified documents, and safe communication channels." },
              { t: "Access to Verified Experts", d: "Connect with trusted agents, builders, and property managers." },
              { t: "Advanced Experience", d: "AI search, map-based exploration, and intelligent recommendations." }
            ].map((feature, i) => (
              <div key={i} className="flex gap-10 border-l-2 border-slate-800 pl-12 py-6 group hover:border-primary transition-all">
                <div className="text-primary text-4xl font-black tracking-tighter opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                <div>
                  <h4 className="text-3xl font-black mb-4 tracking-tight group-hover:text-primary transition-colors">{feature.t}</h4>
                  <p className="text-slate-400 text-xl font-light leading-relaxed">{feature.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-32">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-1 space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/20">
                  <Sparkles className="text-white w-8 h-8" />
                </div>
                <span className="text-4xl font-black font-headline tracking-tighter">
                  PropNavX
                </span>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
              </p>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 uppercase tracking-widest text-slate-500">Platform</h4>
              <ul className="space-y-5 text-slate-400 text-lg font-medium">
                <li><Link href="/search" className="hover:text-primary transition-colors">Buy Property</Link></li>
                <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Home</Link></li>
                <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial Space</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 uppercase tracking-widest text-slate-500">Solutions</h4>
              <ul className="space-y-5 text-slate-400 text-lg font-medium">
                <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Experts</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Service Marketplace</Link></li>
                <li><Link href="/insights" className="hover:text-primary transition-colors">Market Insights</Link></li>
                <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">Price Predictor</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <h4 className="font-black text-xl mb-2 uppercase tracking-widest text-slate-500">Stay Updated</h4>
              <p className="text-slate-400 text-lg font-light leading-relaxed">Join 50k+ investors receiving weekly data-driven reports on Indian real estate.</p>
              <div className="flex gap-3">
                <Input className="bg-slate-900 border-slate-800 text-white h-14 rounded-2xl text-lg px-6" placeholder="Email Address" />
                <Button className="bg-primary hover:bg-primary/90 h-14 px-8 rounded-2xl font-black">Subscribe</Button>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-8 text-slate-500 text-sm font-bold uppercase tracking-widest">
            <p>© 2024 PropNavX Real Estate. Built with Trust & Intelligence.</p>
            <div className="flex gap-12">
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
