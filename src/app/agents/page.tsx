
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  Users, 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  ShieldAlert,
  MessageSquare, 
  Phone, 
  ArrowRight,
  Award,
  AlertTriangle,
  Mail,
  Zap,
  Maximize2,
  CheckCircle2,
  Filter,
  RotateCcw,
  Target
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

const AGENTS = [
  {
    id: "E-4421",
    name: "Siddharth Malhotra",
    type: "agent",
    specialties: ["Luxury Resale", "Bandra Specialist"],
    location: "Mumbai",
    pin: "400050",
    experience: "12+ Years",
    rating: 4.9,
    deals: 48,
    customersHandled: 450,
    verified: true,
    languages: ["English", "Hindi", "Marathi"],
    image: "https://picsum.photos/seed/agent1/400/400",
    escalated: false,
    bio: "Top performing luxury consultant in South Mumbai.",
    email: "siddharth.m@propnavx.com"
  },
  {
    id: "E-4422",
    name: "Skyline Builders",
    type: "builder",
    specialties: ["New Launches", "Commercial Hubs"],
    location: "Greater Noida",
    pin: "201310",
    experience: "25+ Years",
    rating: 4.8,
    deals: 150,
    customersHandled: 2400,
    verified: true,
    languages: ["English", "Hindi", "Gujarati"],
    image: "https://picsum.photos/seed/builder1/400/400",
    escalated: true,
    attentionReason: "Pending Possession Grievance",
    bio: "Prominent developer in MMR region.",
    email: "sales@skylinebuilders.in"
  },
  {
    id: "E-4423",
    name: "Elite Property Mgmt",
    type: "manager",
    specialties: ["Rental Management", "NRIs"],
    location: "Bengaluru",
    pin: "560001",
    experience: "8+ Years",
    rating: 4.2,
    deals: 210,
    customersHandled: 890,
    verified: false,
    languages: ["English", "Hindi", "Punjabi"],
    image: "https://picsum.photos/seed/mgmt1/400/400",
    escalated: false,
    bio: "End-to-end management solutions for NRI landlords.",
    email: "admin@elitepm.com"
  },
  {
    id: "E-4424",
    name: "Vikram Singhania",
    type: "agent",
    specialties: ["Commercial Leasing", "Office Space"],
    location: "Delhi",
    pin: "110001",
    experience: "15+ Years",
    rating: 4.7,
    deals: 85,
    customersHandled: 620,
    verified: true,
    languages: ["English", "Hindi"],
    image: "https://picsum.photos/seed/agent4/400/400",
    escalated: false,
    bio: "Specialist in Grade-A office spaces in Delhi NCR.",
    email: "vikram@propnavx.com"
  }
];

const ALL_SPECIALTIES = Array.from(new Set(AGENTS.flatMap(a => a.specialties)));

export default function AgentsPage() {
  const [activeType, setActiveType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [pinFilter, setPinFilter] = useState('');
  const [minRating, setMinRating] = useState([0]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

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
      const matchesLocation = !locationFilter || agent.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesPin = !pinFilter || agent.pin.includes(pinFilter);
      const matchesRating = agent.rating >= minRating[0];
      const matchesSkills = selectedSkills.length === 0 || 
                            selectedSkills.some(s => agent.specialties.includes(s));

      return matchesType && matchesSearch && matchesLocation && matchesPin && matchesRating && matchesSkills;
    });
  }, [activeType, searchQuery, locationFilter, pinFilter, minRating, selectedSkills]);

  const handleReset = () => {
    setActiveType('all');
    setSearchQuery('');
    setLocationFilter('');
    setPinFilter('');
    setMinRating([0]);
    setSelectedSkills([]);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-3xl">
          <Badge className="mb-4 bg-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-black">
             PropNavX Verified Experts
          </Badge>
          <h1 className="text-5xl font-bold font-headline mb-4 text-slate-900 tracking-tight">Find a <span className="text-primary">Trusted Expert</span></h1>
          <p className="text-muted-foreground text-xl font-light leading-relaxed">
            Connect with pre-screened professionals vetted for transparency and high resolution rates.
          </p>
        </div>
        <div className="w-full md:w-96">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
            <Input 
              className="pl-12 h-14 rounded-2xl border-2 bg-white shadow-sm focus-visible:ring-primary/20" 
              placeholder="Search by name or keyword..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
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
              {/* Type Filter */}
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Expert Type</Label>
                <div className="grid grid-cols-2 gap-2">
                  {['all', 'agent', 'builder', 'manager'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setActiveType(t)}
                      className={cn(
                        "rounded-xl h-10 font-black uppercase text-[9px] tracking-widest transition-all border",
                        activeType === t ? "bg-slate-900 border-slate-900 text-white shadow-md" : "bg-white border-slate-100 text-slate-500 hover:bg-slate-50"
                      )}
                    >
                      {t === 'all' ? 'All' : t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Geography</Label>
                <div className="space-y-3">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <Input 
                      placeholder="City or Area" 
                      className="h-10 pl-10 text-xs rounded-xl border-slate-100 bg-slate-50/50" 
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    />
                  </div>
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

              {/* Skills/Specialties */}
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

              {/* Rating Filter */}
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

          <div className="p-6 bg-primary/5 rounded-[2rem] border-2 border-dashed border-primary/20 text-center">
            <Zap className="w-8 h-8 text-primary mx-auto mb-3 opacity-30" />
            <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed tracking-wider">
              "Need a specific match? Ask PropBot for personalized expert recommendations based on your history."
            </p>
          </div>
        </aside>

        {/* Listings Area */}
        <div className="lg:col-span-9 space-y-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Showing {filteredAgents.length} verified results</p>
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
                  <div className="flex items-start gap-4 mb-6">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-md border-2 border-white ring-1 ring-slate-100">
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

                  <div className="grid grid-cols-3 gap-2 mb-6 border-t border-b border-slate-50 py-4">
                    <div className="text-center">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest mb-1">Exp.</p>
                      <p className="font-black text-[10px] text-slate-900">{agent.experience}</p>
                    </div>
                    <div className="text-center border-x">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest mb-1">Deals</p>
                      <p className="font-black text-[10px] text-slate-900">{agent.deals}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest mb-1">Served</p>
                      <p className="font-black text-[10px] text-slate-900">{agent.customersHandled}+</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6 flex-1">
                    <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Core Specialties</p>
                    <div className="flex flex-wrap gap-1.5">
                      {agent.specialties.map(s => (
                        <Badge key={s} variant="secondary" className="rounded-lg px-2 py-0.5 bg-slate-50 text-slate-600 border-none font-bold text-[8px] uppercase tracking-tighter">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {agent.escalated && (
                    <div className="mb-6 p-3 bg-yellow-50 rounded-xl border border-yellow-100 flex items-center gap-2">
                       <AlertTriangle className="w-3.5 h-3.5 text-yellow-600 shrink-0" />
                       <span className="text-[9px] font-bold text-yellow-700 leading-tight uppercase">Attention: {agent.attentionReason}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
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
                        Profile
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
              <h3 className="text-2xl font-black mb-2 text-slate-900">No experts found</h3>
              <p className="text-muted-foreground mb-8">Try adjusting your filters or search query to find more matches.</p>
              <Button onClick={handleReset} className="rounded-xl px-10 h-12 font-black uppercase text-xs">Reset All Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
