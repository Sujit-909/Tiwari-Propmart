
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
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
  CircleDollarSign,
  Sparkles,
  CheckCircle,
  BadgeCheck,
  ArrowRight,
  Target,
  CheckCircle2,
  Facebook,
  Instagram,
  Users,
  Mic,
  Train,
  Bus,
  School,
  Hospital,
  Briefcase,
  Check,
  ShoppingBag,
  Trees,
  Pill,
  Landmark,
  ChevronDown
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

const NEARBY_FILTERS = [
  { id: 'metro', label: 'Near Metro', icon: Train },
  { id: 'bus', label: 'Near Bus Stop', icon: Bus },
  { id: 'school', label: 'Near School', icon: School },
  { id: 'hospital', label: 'Near Hospital', icon: Hospital },
  { id: 'office', label: 'Near Office Hub', icon: Briefcase },
  { id: 'mall', label: 'Shopping Mall', icon: ShoppingBag },
  { id: 'park', label: 'Public Park', icon: Trees },
  { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
  { id: 'bank', label: 'Bank/ATM', icon: Landmark },
];

export default function LandingPage() {
  const [activeIntent, setActiveIntent] = useState('buy');
  const [budgetRange, setBudgetRange] = useState([20, 500]);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);

  const formatPrice = (val: number) => {
    if (val >= 100) return `${(val / 100).toFixed(1)} Cr`;
    return `${val} L`;
  };

  const handleNearbyToggle = (id: string) => {
    setSelectedNearby(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleGPSDetect = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(() => {
        toast({ title: "Location Detected", description: "Scanning properties near your current GPS coordinates." });
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TooltipProvider>
        {/* HERO & SEARCH SECTION */}
        <section className="relative w-full bg-background">
          <div className="h-[45vh] md:h-[55vh] w-full overflow-hidden relative border-b">
            <HeroCarousel />
          </div>

          {/* FLOATING SEARCH CONSOLE - DROPPED DOWN TO PREVENT OVERLAP */}
          <div className="container relative z-40 mt-[-32px] px-4 pb-12">
            <div className="max-w-5xl mx-auto">
              <Card className="bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden">
                {/* TABS ROW */}
                <div className="bg-white/50 border-b px-8 flex items-center justify-between h-12">
                  <Tabs defaultValue="buy" className="w-full" onValueChange={setActiveIntent}>
                    <TabsList className="bg-transparent p-0 h-full gap-8 justify-start overflow-x-auto no-scrollbar">
                      {['buy', 'rent', 'commercial', 'new-projects', 'yeida'].map((tab) => (
                        <TabsTrigger 
                          key={tab}
                          value={tab} 
                          className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 font-black capitalize text-[10px] tracking-widest transition-all text-slate-400 data-[state=active]:text-slate-900 uppercase shrink-0"
                        >
                          {tab.replace('-', ' ')}
                          {tab === 'yeida' && (
                            <span className="absolute -top-1 -right-4 bg-primary text-white text-[7px] px-1 rounded-sm animate-pulse">SPECIAL</span>
                          )}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>

                <div className="p-5 md:p-6 space-y-5">
                  {/* SEARCH & FILTERS ROW */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                    {/* Location Field with Voice & GPS */}
                    <div className="lg:col-span-5 space-y-1.5">
                      <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Property Location</Label>
                      <div className="relative group">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4 group-focus-within:scale-110 transition-transform" />
                        <Input 
                          placeholder="Search City, Locality, Project, or Landmark..." 
                          className="h-12 pl-12 pr-24 rounded-xl border-slate-100 bg-slate-50 font-bold text-sm shadow-none focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all" 
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/5" onClick={handleGPSDetect}>
                            <Target className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/5">
                            <Mic className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Property Type */}
                    <div className="lg:col-span-3 space-y-1.5">
                      <Label className="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Property Type</Label>
                      <Select defaultValue="residential">
                        <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-bold text-sm">
                          <SelectValue placeholder="Select Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="residential">Residential</SelectItem>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="plots">Plots/Land</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Budget Slider */}
                    <div className="lg:col-span-4 space-y-1.5">
                      <div className="flex justify-between items-center px-1">
                        <Label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Budget Spectrum</Label>
                        <span className="text-[9px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded-lg border border-primary/10">
                          {formatPrice(budgetRange[0])} - {formatPrice(budgetRange[1])}
                        </span>
                      </div>
                      <div className="h-12 flex items-center px-4 bg-slate-50 rounded-xl">
                        <Slider value={budgetRange} min={0} max={1000} step={5} onValueChange={setBudgetRange} className="cursor-pointer" />
                      </div>
                    </div>
                  </div>

                  {/* NEARBY INTELLIGENCE POPUP ROW */}
                  <div className="flex flex-col md:flex-row items-center gap-4 pt-1">
                    <div className="flex items-center gap-2 shrink-0">
                       <Sparkles className="w-3.5 h-3.5 text-primary" />
                       <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Proximity Intelligence:</span>
                    </div>
                    
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="h-9 rounded-lg px-4 border-2 border-slate-100 text-[10px] font-black uppercase tracking-widest gap-2 bg-white hover:bg-slate-50 shadow-sm">
                          {selectedNearby.length > 0 ? (
                            <span className="text-primary">Nearby ({selectedNearby.length}) Selected</span>
                          ) : (
                            "Select Nearby Preferences"
                          )}
                          <ChevronDown className="w-3 h-3 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80 p-5 rounded-[2rem] shadow-3xl border-slate-100" align="start">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center pb-2 border-b">
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-900">Locality Landmarks</h4>
                            <button onClick={() => setSelectedNearby([])} className="text-[9px] font-bold text-primary uppercase hover:underline">Reset</button>
                          </div>
                          <div className="grid grid-cols-1 gap-1 max-h-[250px] overflow-y-auto no-scrollbar pr-2">
                            {NEARBY_FILTERS.map((f) => (
                              <div 
                                key={f.id} 
                                className={cn(
                                  "flex items-center space-x-3 p-2.5 rounded-xl transition-colors cursor-pointer group",
                                  selectedNearby.includes(f.id) ? "bg-primary/5" : "hover:bg-slate-50"
                                )}
                                onClick={() => handleNearbyToggle(f.id)}
                              >
                                <Checkbox 
                                  id={`nearby-${f.id}`} 
                                  checked={selectedNearby.includes(f.id)}
                                  onCheckedChange={() => handleNearbyToggle(f.id)}
                                  className="rounded-md w-4 h-4 border-slate-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                />
                                <div className="flex items-center gap-2.5">
                                  <f.icon className={cn("w-3.5 h-3.5", selectedNearby.includes(f.id) ? "text-primary" : "text-slate-400 group-hover:text-primary transition-colors")} />
                                  <Label htmlFor={`nearby-${f.id}`} className="text-[10px] font-bold uppercase tracking-tight text-slate-600 cursor-pointer">{f.label}</Label>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>

                    <div className="flex gap-2">
                      <Badge variant="outline" className="h-9 px-3 rounded-lg border-2 border-slate-100 bg-white text-[9px] font-black uppercase tracking-widest text-slate-400">
                        Zero Spam Calls
                      </Badge>
                      <Badge variant="outline" className="h-9 px-3 rounded-lg border-2 border-slate-100 bg-white text-[9px] font-black uppercase tracking-widest text-slate-400">
                        100% Verified
                      </Badge>
                    </div>
                  </div>

                  {/* SEARCH CTA */}
                  <div className="pt-1">
                    <Button className="h-14 w-full rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 flex gap-3 group transition-transform hover:scale-[1.01] active:scale-95">
                      <Search className="w-4 h-4 group-hover:scale-110 transition-transform" /> 
                      Initialize High Performance Discovery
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
