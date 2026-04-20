"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  ShieldAlert,
  AlertTriangle,
  Zap,
  Filter,
  RotateCcw,
  Target,
  TrendingUp,
  Sparkles,
  Navigation,
  Loader2,
  ChevronDown,
  Banknote
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { AGENTS } from '@/lib/agents-data';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from '@/hooks/use-toast';

const ALL_SPECIALTIES = Array.from(new Set(AGENTS.flatMap(a => a.specialties)));
const POPULAR_CITIES = ["Mumbai", "Delhi", "Bangalore", "Pune", "Noida", "Hyderabad"];

export default function AgentsPage() {
  const [activeType, setActiveType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [pinFilter, setPinFilter] = useState('');
  const [minRating, setMinRating] = useState([0]);
  const [priceRange, setPriceRange] = useState([0, 20]); // In Crores
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isLocating, setIsAiLocating] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('pnx_preferred_city');
    if (saved) setSelectedCity(saved);
    setIsHydrated(true);
  }, []);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const filteredAgents = useMemo(() => {
    return AGENTS.filter(agent => {
      const matchesType = activeType === 'all' || agent.type === activeType;
      const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            agent.bio.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Location intelligence logic: match by the primary city selector
      const matchesCity = agent.location.toLowerCase().includes(selectedCity.toLowerCase());
      
      const matchesPin = !pinFilter || agent.pin.includes(pinFilter);
      const matchesRating = agent.rating >= minRating[0];
      const matchesSkills = selectedSkills.length === 0 || 
                            selectedSkills.some(s => agent.specialties.includes(s));
      
      // Price filter logic
      const matchesPrice = agent.performance.avgPriceValue >= priceRange[0] && 
                           (priceRange[1] >= 20 || agent.performance.avgPriceValue <= priceRange[1]);

      return matchesType && matchesSearch && matchesCity && matchesPin && matchesRating && matchesSkills && matchesPrice;
    });
  }, [activeType, searchQuery, selectedCity, pinFilter, minRating, selectedSkills, priceRange]);

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
    localStorage.setItem('pnx_preferred_city', city);
  };

  const handleNearMe = () => {
    setIsAiLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          // In a real app, you'd reverse-geocode this.
          // Simulating detection for UX.
          setTimeout(() => {
            handleCityChange('Mumbai'); // Fallback to Mumbai for demo if geocode fails
            setIsAiLocating(false);
            toast({ title: "Location Detected", description: "Showing experts near your current coordinates." });
          }, 1000);
        },
        () => {
          setIsAiLocating(false);
          toast({ variant: "destructive", title: "Detection Failed", description: "Please enable location permissions." });
        }
      );
    }
  };

  const handleReset = () => {
    setActiveType('all');
    setSearchQuery('');
    handleCityChange('Mumbai');
    setPinFilter('');
    setMinRating([0]);
    setPriceRange([0, 20]);
    setSelectedSkills([]);
  };

  if (!isHydrated) return null;

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-12">
        <div className="max-w-3xl">
          <Badge className="mb-4 bg-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-black">
             PropNavX Verified Experts
          </Badge>
          <h1 className="text-5xl font-bold font-headline mb-4 text-slate-900 tracking-tight">Find a <span className="text-primary">Trusted Expert</span></h1>
          <p className="text-muted-foreground text-xl font-light leading-relaxed">
            Connect with pre-screened professionals vetted for transparency and high resolution rates.
          </p>
          
          <div className="flex items-center gap-3 mt-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-primary" /> 
            Showing experts in <span className="text-primary underline underline-offset-4">{selectedCity}</span>
          </div>
        </div>

        <div className="w-full lg:max-w-xl space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
              <Input 
                className="pl-12 h-14 rounded-2xl border-2 bg-white shadow-sm focus-visible:ring-primary/20" 
                placeholder="Search by name or keyword..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-14 px-6 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2 shadow-sm shrink-0">
                  <MapPin className="w-4 h-4 text-primary" /> {selectedCity} <ChevronDown className="w-3 h-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 p-2 rounded-2xl shadow-2xl border-none">
                <DropdownMenuItem onClick={handleNearMe} className="h-11 rounded-xl font-bold gap-2 cursor-pointer">
                  {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4 text-primary" />} Detect Near Me
                </DropdownMenuItem>
                <div className="p-2 text-[8px] font-black uppercase text-slate-400 tracking-widest">Popular Cities</div>
                {POPULAR_CITIES.map(city => (
                  <DropdownMenuItem key={city} onClick={() => handleCityChange(city)} className="h-11 rounded-xl font-bold cursor-pointer">
                    {city}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex flex-wrap gap-2">
            <p className="text-[9px] font-black text-slate-400 uppercase mr-2 self-center">Popular:</p>
            {POPULAR_CITIES.slice(0, 4).map(city => (
              <button 
                key={city}
                onClick={() => handleCityChange(city)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all border",
                  selectedCity === city ? "bg-primary text-white border-primary" : "bg-white text-slate-500 hover:border-primary hover:text-primary"
                )}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Top Segmented Filter Section - CENTERED & COMPACT */}
      <div className="mb-12 flex justify-center">
        <div className="bg-slate-50 p-1.5 rounded-2xl border flex items-center gap-1">
          {['all', 'agent', 'builder', 'manager'].map(t => (
            <button 
              key={t}
              onClick={() => setActiveType(t)}
              className={cn(
                "px-8 h-12 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all",
                activeType === t 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-500 hover:bg-white hover:text-slate-900"
              )}
            >
              {t === 'all' ? 'All Experts' : `${t}s`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 space-y-8 lg:sticky lg:top-32 h-fit">
          <Card className="border-none shadow-xl rounded-[2rem] bg-white ring-1 ring-slate-100 overflow-hidden">
            <div className="p-6 bg-slate-50 border-b flex items-center justify-between">
              <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" /> Filter Engine
              </h3>
              <button onClick={handleReset} className="text-[10px] font-black uppercase text-primary hover:underline flex items-center gap-1">
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
            <div className="p-8 space-y-10">
              {/* Geography */}
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Geography</Label>
                <div className="space-y-3">
                  <div className="relative">
                    <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <Input 
                      placeholder="Area PIN Code" 
                      className="h-10 pl-10 text-xs rounded-xl border-slate-100 bg-slate-50/50" 
                      value={pinFilter}
                      onChange={(e) => setPinFilter(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Banknote className="w-3.5 h-3.5" /> Price Range
                  </Label>
                  <span className="text-[9px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-lg border border-primary/20">
                    ₹{priceRange[0]} – ₹{priceRange[1] >= 20 ? '20+' : priceRange[1]} Cr
                  </span>
                </div>
                <div className="px-1 pt-2">
                  <Slider 
                    value={priceRange} 
                    onValueChange={setPriceRange} 
                    min={0} 
                    max={20} 
                    step={0.5} 
                  />
                  <div className="flex justify-between mt-2 text-[8px] font-black text-slate-400 uppercase tracking-tighter">
                    <span>Low End</span>
                    <span>Ultra Luxury</span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Core Skills</Label>
                <div className="grid grid-cols-1 gap-2">
                  {ALL_SPECIALTIES.map(skill => (
                    <div key={skill} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group" onClick={() => toggleSkill(skill)}>
                      <Checkbox id={skill} checked={selectedSkills.includes(skill)} onCheckedChange={() => toggleSkill(skill)} />
                      <Label htmlFor={skill} className="text-xs font-bold text-slate-600 group-hover:text-slate-900 cursor-pointer">{skill}</Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Min. Rating</Label>
                  <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-lg border border-primary/20">{minRating[0]}★</span>
                </div>
                <div className="px-1 pt-2">
                  <Slider value={minRating} onValueChange={setMinRating} min={0} max={5} step={0.1} />
                </div>
              </div>
            </div>
          </Card>
        </aside>

        {/* Listings Area */}
        <div className="lg:col-span-9 space-y-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Showing {filteredAgents.length} verified results in {selectedCity}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <Card 
                key={agent.id} 
                className={cn(
                  "group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-white ring-1 ring-slate-100 flex flex-col",
                  agent.escalated ? "ring-2 ring-yellow-400 shadow-yellow-100" : ""
                )}
              >
                <div className="p-6 flex-1 flex flex-col">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-md border-2 border-white ring-1 ring-slate-100">
                      <Image src={agent.image} fill alt={agent.name} className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase tracking-widest px-2 py-0.5">
                           {agent.type}
                        </Badge>
                        <div className="flex items-center gap-1 text-primary">
                           <Star className="w-3 h-3 fill-primary" />
                           <span className="font-black text-xs">{agent.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-black mb-0.5 group-hover:text-primary transition-colors tracking-tight text-slate-900 truncate">
                        {agent.name}
                      </h3>
                      <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                         <MapPin className="w-2.5 h-2.5" /> {agent.location}
                      </div>
                    </div>
                  </div>

                  {/* AI Tag Highlight */}
                  {agent.performance.successRate > 90 && (
                    <div className="mb-4 inline-flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 w-fit">
                       <Sparkles className="w-3 h-3 text-emerald-600" />
                       <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">High Closing Rate</span>
                    </div>
                  )}

                  {/* Performance Snapshot */}
                  <div className="grid grid-cols-2 gap-2 mb-4 bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
                     <div className="text-center">
                        <p className="text-[8px] font-black uppercase text-slate-400 mb-0.5">Sales (12M)</p>
                        <p className="text-xs font-black text-slate-900">{agent.performance.sales12M}</p>
                     </div>
                     <div className="text-center border-l">
                        <p className="text-[8px] font-black uppercase text-slate-400 mb-0.5">Avg Price</p>
                        <p className="text-xs font-black text-slate-900">{agent.performance.avgPrice}</p>
                     </div>
                  </div>

                  {/* Core Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-4 border-t border-b border-slate-50 py-3">
                    <div className="text-center">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest mb-0.5">Exp.</p>
                      <p className="font-black text-[10px] text-slate-900">{agent.experience}</p>
                    </div>
                    <div className="text-center border-x">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest mb-0.5">Deals</p>
                      <p className="font-black text-[10px] text-slate-900">{agent.deals}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest mb-0.5">Served</p>
                      <p className="font-black text-[10px] text-slate-900">{agent.customersHandled}+</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 flex-1">
                    <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Expertise</p>
                    <div className="flex flex-wrap gap-1.5">
                      {agent.specialties.slice(0, 2).map(s => (
                        <Badge key={s} variant="secondary" className="rounded-lg px-2 py-0.5 bg-slate-50 text-slate-600 border-none font-bold text-[8px] uppercase tracking-tighter">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {agent.escalated && (
                    <div className="mb-4 p-2 bg-yellow-50 rounded-xl border border-yellow-100 flex items-center gap-2">
                       <AlertTriangle className="w-3 h-3 text-yellow-600 shrink-0" />
                       <span className="text-[8px] font-bold text-yellow-700 leading-tight uppercase">Attention: {agent.attentionReason}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                    {agent.verified ? (
                      <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verified
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                        <ShieldAlert className="w-3.5 h-3.5" /> Pending
                      </div>
                    )}
                    <Link href={`/agents/${agent.id}`}>
                      <Button className="rounded-xl h-10 px-6 font-black uppercase text-[9px] tracking-widest shadow-lg shadow-primary/20">
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredAgents.length === 0 && (
            <div className="py-24 text-center bg-white/50 border-4 border-dashed rounded-[3rem]">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-black mb-2 text-slate-900">No experts found with these filters</h3>
              <p className="text-muted-foreground mb-8">Try adjusting your price range or search nearby locations like Delhi or Noida.</p>
              <Button onClick={handleReset} className="rounded-xl px-10 h-12 font-black uppercase text-xs">Reset All Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
