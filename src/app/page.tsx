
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
  FileSearch,
  ArrowRight,
  ShieldAlert,
  Zap,
  Globe,
  Fingerprint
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

const DIFFERENTIATORS = [
  { 
    id: "01",
    title: "Zero Fake Listings", 
    desc: "Every property is cross-verified with RERA and IGRS records before it goes live. No more 'ghost' properties or outdated data.",
    icon: ShieldCheck,
    tag: "Integrity"
  },
  { 
    id: "02",
    title: "AI Lifestyle Matching", 
    desc: "Our engine doesn't just look at BHKs; it analyzes your commute, school proximity, and community vibe to find your 'true' match.",
    icon: Sparkles,
    tag: "Intelligence"
  },
  { 
    id: "03",
    title: "Strict No-Spam Policy", 
    desc: "Your data is encrypted. We only share your contact with a provider when you explicitly request a connection. No random calls.",
    icon: ShieldAlert,
    tag: "Privacy"
  },
  { 
    id: "04",
    title: "Verified Buyer Leads", 
    desc: "For sellers, we provide pre-qualified leads with verified financial eligibility, cutting down closure time by 40%.",
    icon: BadgeCheck,
    tag: "Conversion"
  },
  { 
    id: "05",
    title: "End-to-End Synergy", 
    desc: "From legal audits and home loans to interior design and property management—everything is integrated on one unified ID.",
    icon: Zap,
    tag: "Ecosystem"
  }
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
        <div className="h-[50vh] md:h-[60vh] w-full overflow-hidden relative">
          <HeroCarousel />
        </div>

        {/* FLOATING SEARCH CONSOLE */}
        <div className="container relative z-40 -mt-8 px-4 pb-20">
          <div className="max-w-5xl mx-auto">
            <Card className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-100/50 overflow-hidden">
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
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                  <div className="lg:col-span-4 space-y-1.5">
                    <Label className="text-[9px] font-black uppercase text-muted-foreground ml-1 tracking-[0.15em]">Primary Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                      <Input 
                        placeholder="City, Area or Society..." 
                        className="h-11 pl-11 rounded-xl border-2 bg-white border-slate-100 font-bold text-sm shadow-sm"
                      />
                    </div>
                  </div>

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

                  <div className="lg:col-span-2">
                    <Button className="h-11 w-full rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 transition-all flex gap-2">
                      <Search className="w-4 h-4" /> Search
                    </Button>
                  </div>
                </div>
                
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

      {/* VISION SECTION: THE IMMERSIVE STATEMENT */}
      <section className="py-40 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/20 rounded-full blur-[160px] opacity-40 animate-pulse" />
        <div className="container px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            <Badge variant="outline" className="py-2 px-8 border-white/10 text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">
              The PropNavX Vision
            </Badge>
            <h2 className="text-6xl md:text-8xl font-black font-headline text-white tracking-tighter leading-[0.9]">
              The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Real Estate</span> is Intelligent.
            </h2>
            <p className="text-2xl md:text-3xl text-slate-400 font-light leading-relaxed max-w-3xl mx-auto italic">
              "We envision a world where property transactions are as fluid as a digital handshake, anchored by legacy trust and powered by artificial intelligence."
            </p>
            <div className="pt-8">
              <div className="h-20 w-[1px] bg-gradient-to-b from-primary to-transparent mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* MISSION SECTION: THE FLUID PILLARS */}
      <section className="py-40 bg-white relative">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row gap-24 items-start">
            <div className="lg:w-1/3 sticky top-40">
              <Badge className="bg-primary/5 text-primary border-none mb-6 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">Our Mission</Badge>
              <h3 className="text-6xl font-black font-headline tracking-tighter leading-none mb-8 text-slate-900">
                Architecting <br/><span className="text-primary">New Norms.</span>
              </h3>
              <p className="text-xl text-slate-500 font-medium leading-relaxed">
                We are on a journey to dismantle the complexity of the Indian property market through three core strategic pillars.
              </p>
            </div>
            
            <div className="lg:w-2/3 space-y-32 relative">
              {/* Vertical Path Line */}
              <div className="absolute left-6 top-10 bottom-10 w-[2px] bg-slate-100 hidden md:block" />
              
              {[
                { 
                  title: "Radical Verification", 
                  desc: "Dismantling the fake listing epidemic by mandating 5-layer document verification for every digital asset in our ecosystem.",
                  icon: Fingerprint,
                  color: "text-blue-600 bg-blue-50"
                },
                { 
                  title: "Cognitive Empowerment", 
                  desc: "Equipping every buyer and investor with institutional-grade data, AI price modeling, and hyper-local sentiment analytics.",
                  icon: Globe,
                  color: "text-emerald-600 bg-emerald-50"
                },
                { 
                  title: "Unified Ecosystem", 
                  desc: "Closing the gap between search and ownership by integrating legal, finance, and design services into one seamless flow.",
                  icon: Zap,
                  color: "text-orange-600 bg-orange-50"
                }
              ].map((pillar, i) => (
                <div key={i} className="relative pl-0 md:pl-20 group">
                  {/* Floating Node */}
                  <div className="absolute left-[18px] top-2 w-3 h-3 rounded-full bg-white border-2 border-primary hidden md:block group-hover:scale-150 transition-transform shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
                  
                  <div className="space-y-6">
                    <div className={`w-20 h-20 ${pillar.color} rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl`}>
                      <pillar.icon className="w-10 h-10" />
                    </div>
                    <h4 className="text-4xl font-black font-headline text-slate-900 tracking-tight">{pillar.title}</h4>
                    <p className="text-2xl text-slate-500 font-light leading-relaxed max-w-2xl">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS SECTION: THE HORIZONTAL STORY */}
      <section className="py-40 bg-slate-50 overflow-hidden">
        <div className="container px-4 mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <Badge variant="outline" className="mb-6 py-2 px-6 border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest bg-white">
                The PropNavX Edge
              </Badge>
              <h2 className="text-6xl md:text-7xl font-black font-headline text-slate-900 tracking-tighter leading-[0.9]">
                Why we are <br/><span className="text-primary text-outline">Distant Second to None.</span>
              </h2>
            </div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs flex items-center gap-3">
              Scroll horizontally <ArrowRight className="w-4 h-4 animate-bounce-x" />
            </p>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-12 px-4 md:px-[10%] pb-20 snap-x snap-mandatory scrollbar-hide">
          {DIFFERENTIATORS.map((item, i) => (
            <div key={i} className="min-w-[85vw] md:min-w-[500px] snap-center">
              <div className="space-y-10 group">
                <div className="flex items-baseline gap-4">
                  <span className="text-8xl font-black text-slate-200 group-hover:text-primary/10 transition-colors duration-500">{item.id}</span>
                  <Badge className="bg-slate-900 text-white border-none py-1 px-4 font-black uppercase text-[10px] tracking-widest">
                    {item.tag}
                  </Badge>
                </div>
                
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl border border-slate-100 group-hover:scale-110 transition-transform">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-4xl font-black font-headline text-slate-900 tracking-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xl text-slate-500 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                
                <div className="pt-6">
                  <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-1000 ease-out" />
                  </div>
                </div>
              </div>
            </div>
          ))}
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
