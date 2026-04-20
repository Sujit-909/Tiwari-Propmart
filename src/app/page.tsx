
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
import { cn } from '@/lib/utils';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Briefcase,
  Layers,
  Zap,
  LayoutGrid,
  Map as MapIcon,
  PlusCircle,
  Clock,
  TrendingUp,
  Target,
  FileText
} from 'lucide-react';
import Link from 'next/link';
import HeroCarousel from '@/components/layout/HeroCarousel';
import PropertyCardLight from '@/components/property/PropertyCardLight';
import { toast } from '@/hooks/use-toast';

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

const SEARCH_TABS = [
  { id: 'buy', label: 'Buy', icon: Banknote },
  { id: 'rent', label: 'Rent', icon: Zap },
  { id: 'commercial', label: 'Commercial', icon: Building2 },
  { id: 'pg', label: 'PG / Co-Living', icon: Users },
  { id: 'plot', label: 'Plot', icon: MapIcon },
  { id: 'new-projects', label: 'New Projects', icon: Home },
  { id: 'new-launch', label: 'New Launch', icon: Sparkles },
];

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budget, setBudget] = useState([500]);
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO & SEARCH SECTION */}
        <section className="relative w-full bg-background">
          <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative border-b">
            <HeroCarousel />
          </div>

          {/* FLOATING SEARCH CONSOLE - DESIGN REVISED TO MATCH IMAGE */}
          <div className="container relative z-40 mt-[-48px] px-4 pb-12">
            <div className="max-w-[1200px] mx-auto">
              <Card className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden p-6 md:p-8">
                
                {/* TABS ROW */}
                <div className="mb-10 overflow-x-auto no-scrollbar">
                  <Tabs defaultValue="buy" className="w-full" onValueChange={setActiveIntent}>
                    <TabsList className="bg-transparent p-0 h-auto gap-2 sm:gap-6 justify-start">
                      {SEARCH_TABS.map((tab) => (
                        <TabsTrigger 
                          key={tab.id}
                          value={tab.id} 
                          className={cn(
                            "flex items-center gap-2 h-11 px-5 rounded-full font-bold text-sm transition-all border border-transparent shrink-0",
                            "data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-xl",
                            "data-[state=inactive]:text-slate-500 data-[state=inactive]:hover:bg-slate-50"
                          )}
                        >
                          <tab.icon className="w-4 h-4" />
                          {tab.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>

                {/* MAIN SEARCH ROW */}
                <div className="flex flex-col lg:flex-row items-end gap-6 mb-10">
                  
                  {/* Location Area */}
                  <div className="flex-1 w-full space-y-3">
                    <Label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-primary bg-[#FFC107]/20 w-fit px-2 py-0.5 rounded">
                      <MapPin className="w-3.5 h-3.5" /> Location / Area
                    </Label>
                    <div className="relative group">
                      <Input 
                        placeholder="Enter Locality or Sector..." 
                        className="h-16 rounded-2xl border-none bg-slate-50/50 text-lg font-bold text-slate-900 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all shadow-inner" 
                      />
                    </div>
                  </div>

                  {/* Property Type Area */}
                  <div className="w-full lg:w-72 space-y-3">
                    <Label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-primary bg-[#FFC107]/20 w-fit px-2 py-0.5 rounded">
                      <Building2 className="w-3.5 h-3.5" /> Property Type
                    </Label>
                    <Select defaultValue="apartments">
                      <SelectTrigger className="h-16 rounded-2xl bg-slate-50/50 border-none font-bold text-lg shadow-inner">
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-2xl">
                        <SelectItem value="apartments">Apartments / Flats</SelectItem>
                        <SelectItem value="villas">Independent Villas</SelectItem>
                        <SelectItem value="plots">Residential Plots</SelectItem>
                        <SelectItem value="commercial">Office Spaces</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Budget Slider Area */}
                  <div className="w-full lg:w-72 space-y-5">
                    <Label className="text-[11px] font-black uppercase tracking-wider text-slate-400 block px-1">
                      Budget (Max ₹{budget[0]} L)
                    </Label>
                    <div className="h-16 flex items-center px-6 bg-slate-50/50 rounded-2xl shadow-inner">
                      <Slider 
                        value={budget} 
                        min={0} 
                        max={1000} 
                        step={10} 
                        onValueChange={setBudget} 
                        className="cursor-pointer" 
                      />
                    </div>
                  </div>

                  {/* Primary Find Results Button */}
                  <Button className="h-16 w-full lg:w-auto px-10 rounded-2xl bg-[#FFC107] hover:bg-[#FFB300] text-slate-900 font-black text-lg gap-3 shadow-[0_15px_30px_rgba(255,193,7,0.3)] transition-transform hover:scale-[1.02] active:scale-95 shrink-0">
                    <Search className="w-6 h-6" /> Find Results
                  </Button>
                </div>

                {/* BOTTOM INTELLIGENCE ROW */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t pt-8 border-slate-50">
                  <div className="flex flex-wrap items-center gap-4">
                    <button 
                      onClick={() => setIsVerifiedOnly(!isVerifiedOnly)}
                      className={cn(
                        "flex items-center gap-3 h-12 px-6 rounded-full border-2 transition-all font-bold text-xs uppercase tracking-widest",
                        isVerifiedOnly ? "bg-[#FFC107]/10 border-[#FFC107] text-[#FFC107]" : "bg-slate-50 border-slate-100 text-slate-400"
                      )}
                    >
                      <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", isVerifiedOnly ? "border-[#FFC107] bg-[#FFC107]" : "border-slate-300")}>
                        {isVerifiedOnly && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <ShieldCheck className="w-4 h-4" /> Legally Verified Only
                    </button>

                    <button 
                      onClick={() => setIsSkipSeen(!isSkipSeen)}
                      className={cn(
                        "flex items-center gap-3 h-12 px-6 rounded-full border-2 transition-all font-bold text-xs uppercase tracking-widest",
                        isSkipSeen ? "bg-slate-900 border-slate-900 text-white" : "bg-slate-50 border-slate-100 text-slate-400"
                      )}
                    >
                      <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", isSkipSeen ? "border-white bg-white" : "border-slate-300")}>
                        {isSkipSeen && <Check className="w-3 h-3 text-slate-900" />}
                      </div>
                      <EyeOff className="w-4 h-4" /> Skip Seen Properties
                    </button>
                  </div>

                  <p className="text-[11px] font-medium text-slate-400">
                    <span className="text-[#FFC107] font-black uppercase mr-2">Tip:</span> 
                    Use the "Infrastructure" filter for projects near Metro & Expressways.
                  </p>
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
                  Metadata Discovery Architecture
                </Badge>
                <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight leading-none">
                  Recommended <span className="text-primary">Discoveries</span>
                </h3>
                <p className="text-muted-foreground font-medium max-w-xl text-lg">Lightweight, insight-first property units optimized for high speed discovery.</p>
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

        {/* VISION & CRM LAYER */}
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

        {/* FOOTER */}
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

