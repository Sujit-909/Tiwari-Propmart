"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  ArrowRight,
  TrendingUp,
  Award,
  Globe,
  AlertTriangle,
  History,
  FileText,
  Mail,
  Zap,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import Image from 'next/image';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const AGENTS = [
  {
    id: 1,
    name: "Siddharth Malhotra",
    type: "Individual Agent",
    specialties: ["Luxury Resale", "Bandra Specialist"],
    experience: "12+ Years",
    rating: 4.9,
    deals: 48,
    verified: true,
    languages: ["English", "Hindi", "Marathi"],
    image: "https://picsum.photos/seed/agent1/400/400",
    escalated: false,
    bio: "Top performing luxury consultant in South Mumbai. Known for zero-spam communication and transparent legal handling.",
    email: "siddharth.m@propnavx.com"
  },
  {
    id: 2,
    name: "Skyline Builders",
    type: "Developer",
    specialties: ["New Launches", "Commercial Hubs"],
    experience: "25+ Years",
    rating: 4.8,
    deals: 150,
    verified: true,
    languages: ["English", "Hindi", "Gujarati"],
    image: "https://picsum.photos/seed/builder1/400/400",
    escalated: true,
    attentionReason: "Pending Possession Grievance",
    bio: "Prominent developer in MMR region with focus on high-rise residential projects and mixed-use commercial centers.",
    email: "sales@skylinebuilders.in"
  },
  {
    id: 3,
    name: "Elite Property Mgmt",
    type: "Property Manager",
    specialties: ["Rental Management", "NRIs"],
    experience: "8+ Years",
    rating: 4.7,
    deals: 210,
    verified: true,
    languages: ["English", "Hindi", "Punjabi"],
    image: "https://picsum.photos/seed/mgmt1/400/400",
    escalated: false,
    bio: "End-to-end management solutions for NRI landlords and corporate housing needs across Bengaluru and Mumbai.",
    email: "admin@elitepm.com"
  }
];

export default function AgentsPage() {
  const [activeType, setActiveType] = useState('all');
  const [selectedAgent, setSelectedAgent] = useState<typeof AGENTS[0] | null>(null);

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-3xl">
          <Badge className="mb-4 bg-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">PropNavX Verified Experts</Badge>
          <h1 className="text-5xl font-bold font-headline mb-4">Find a <span className="text-primary">Trusted Expert</span></h1>
          <p className="text-muted-foreground text-xl font-light leading-relaxed">
            With over a million agents from top brokerages, our local experts help you navigate your real estate journey with absolute transparency.
          </p>
        </div>
        <div className="w-full md:w-96">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
            <Input className="pl-12 h-14 rounded-2xl border-2 bg-white shadow-sm focus-visible:ring-primary/20" placeholder="Search by name or locality..." />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar - Desktop Only */}
        <aside className="hidden lg:block lg:w-72 space-y-8 shrink-0">
          <Card className="border-none shadow-xl rounded-3xl p-6 space-y-8 bg-white ring-1 ring-slate-100">
            <div className="space-y-4">
              <h4 className="font-black text-[10px] uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary" /> Location
              </h4>
              <Input placeholder="City or Pincode" className="rounded-xl h-11" />
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-[10px] uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-primary" /> Experience
              </h4>
              <div className="space-y-3">
                {["0-5 Years", "5-10 Years", "10+ Years"].map(e => (
                   <label key={e} className="flex items-center gap-3 text-sm font-bold text-slate-600 cursor-pointer hover:text-primary transition-colors">
                     <input type="checkbox" className="rounded border-slate-300 w-4 h-4 text-primary focus:ring-primary" /> {e}
                   </label>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-[10px] uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-primary" /> Rating
              </h4>
              <div className="space-y-3">
                {[4, 3, 2].map(r => (
                   <label key={r} className="flex items-center gap-3 text-sm font-bold text-slate-600 cursor-pointer hover:text-primary transition-colors">
                     <input type="checkbox" className="rounded border-slate-300 w-4 h-4 text-primary focus:ring-primary" /> {r}+ Stars
                   </label>
                ))}
              </div>
            </div>
            <Button className="w-full rounded-xl h-12 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-primary/20">Apply Filters</Button>
          </Card>

          <Card className="bg-slate-900 text-white border-none shadow-xl rounded-3xl p-8 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <h4 className="text-xl font-black mb-3 relative z-10">Premium Visibility</h4>
            <p className="text-white/60 text-sm mb-6 relative z-10 leading-relaxed">Are you an agent? List with PropNavX to get 10x more verified leads.</p>
            <Button variant="outline" className="w-full bg-white/5 border-white/10 text-white hover:bg-white hover:text-slate-900 rounded-xl font-black uppercase text-[10px] tracking-widest relative z-10">Register as Agent</Button>
          </Card>
        </aside>

        {/* Listings Area */}
        <div className="flex-1 space-y-8">
          <div className="bg-slate-100 p-1.5 rounded-2xl w-full md:w-fit border-2 border-slate-100 gap-2 mb-8 flex overflow-x-auto no-scrollbar">
            {['all', 'agent', 'builder', 'manager'].map(t => (
              <button 
                key={t}
                onClick={() => setActiveType(t)}
                className={cn(
                  "rounded-xl px-8 h-11 font-black uppercase text-[10px] tracking-widest whitespace-nowrap transition-all",
                  activeType === t ? "bg-white shadow-md text-primary" : "text-slate-500 hover:text-slate-700"
                )}
              >
                {t === 'all' ? 'All Experts' : t + 's'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {AGENTS.map((agent) => (
              <Card 
                key={agent.id} 
                className={cn(
                  "group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white ring-1 ring-slate-100",
                  agent.escalated ? "ring-2 ring-yellow-400" : ""
                )}
              >
                <div className="p-8">
                  <div className="flex items-start gap-6 mb-8">
                    <div className="relative w-28 h-28 rounded-3xl overflow-hidden shrink-0 shadow-lg border-4 border-white ring-1 ring-slate-100">
                      <Image src={agent.image} fill alt={agent.name} className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase tracking-widest">{agent.type}</Badge>
                        <div className="flex items-center gap-1 text-primary">
                           <Star className="w-3.5 h-3.5 fill-primary" />
                           <span className="font-black text-lg">{agent.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-black mb-1 group-hover:text-primary transition-colors tracking-tight">{agent.name}</h3>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-bold uppercase tracking-tighter">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        PropNavX Verified Partner
                      </div>
                      
                      {agent.escalated && (
                        <Badge className="mt-3 bg-yellow-50 text-yellow-700 border border-yellow-200 text-[8px] font-black uppercase tracking-widest gap-1.5 py-1 px-3">
                           <AlertTriangle className="w-3 h-3" /> Attention: {agent.attentionReason}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8 border-t border-b border-slate-50 py-6">
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Experience</p>
                      <p className="font-black text-slate-900">{agent.experience}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Deals Closed</p>
                      <p className="font-black text-slate-900">{agent.deals}+ This Year</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Core Specialties</p>
                    <div className="flex flex-wrap gap-2">
                      {agent.specialties.map(s => (
                        <Badge key={s} variant="secondary" className="rounded-lg px-3 py-1 bg-slate-50 text-slate-700 border-none font-bold text-[9px] uppercase">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Sheet onOpenChange={(open) => !open && setSelectedAgent(null)}>
                      <SheetTrigger asChild>
                        <Button 
                          className="flex-1 rounded-xl h-12 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-primary/20"
                          onClick={() => setSelectedAgent(agent)}
                        >
                          <Users className="w-4 h-4 mr-2" /> View Profile
                        </Button>
                      </SheetTrigger>
                      <SheetContent className="w-full sm:max-w-lg rounded-t-[2.5rem] sm:rounded-t-none sm:rounded-l-[2.5rem] p-0 overflow-hidden border-none shadow-3xl">
                        {selectedAgent && (
                          <div className="h-full flex flex-col bg-white">
                            {/* Profile Header */}
                            <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-2xl" />
                              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                                <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white/10 shadow-2xl relative">
                                  <Image src={selectedAgent.image} fill alt={selectedAgent.name} className="object-cover" />
                                </div>
                                <div className="space-y-1">
                                  <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase">{selectedAgent.type}</Badge>
                                  <h2 className="text-3xl font-black tracking-tight">{selectedAgent.name}</h2>
                                  <div className="flex items-center justify-center gap-4 text-[10px] font-black uppercase text-slate-400">
                                    <span className="flex items-center gap-1.5"><Star className="w-3 h-3 text-primary fill-primary" /> {selectedAgent.rating}</span>
                                    <span className="flex items-center gap-1.5 text-emerald-500"><ShieldCheck className="w-3 h-3" /> Verified</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <ScrollArea className="flex-1 p-8">
                               <div className="space-y-10">
                                  {/* BIO */}
                                  <section className="space-y-4">
                                     <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">About Expert</h4>
                                     <p className="text-slate-600 leading-relaxed font-medium">
                                        {selectedAgent.bio}
                                     </p>
                                  </section>

                                  <Separator className="opacity-50" />

                                  {/* GRIEVANCE / ATTENTION LAYER */}
                                  <section className="space-y-4">
                                     <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <History className="w-3.5 h-3.5" /> Performance & Grievances
                                     </h4>
                                     <div className={cn(
                                       "p-6 rounded-3xl border-2 transition-all",
                                       selectedAgent.escalated ? "bg-yellow-50/50 border-yellow-200" : "bg-emerald-50/30 border-emerald-100"
                                     )}>
                                        <div className="flex justify-between items-start mb-4">
                                           <p className="text-xs font-black uppercase tracking-widest">Platform Audit</p>
                                           <Badge className={selectedAgent.escalated ? "bg-yellow-100 text-yellow-700" : "bg-emerald-100 text-emerald-700"}>
                                              {selectedAgent.escalated ? "Attention Required" : "Clean Record"}
                                           </Badge>
                                        </div>
                                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                                           {selectedAgent.escalated 
                                             ? `This expert has an active escalation: "${selectedAgent.attentionReason}". Our mediation panel is currently reviewing the case.` 
                                             : "This expert maintains an impeccable record with 100% resolution rate on all client queries."}
                                        </p>
                                     </div>
                                  </section>

                                  {/* STATS GRID */}
                                  <section className="grid grid-cols-2 gap-4">
                                     <Card className="p-5 border shadow-none rounded-2xl bg-slate-50">
                                        <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Languages</p>
                                        <div className="flex flex-wrap gap-1.5">
                                          {selectedAgent.languages.map(l => (
                                            <span key={l} className="text-[10px] font-bold text-slate-700">{l}</span>
                                          ))}
                                        </div>
                                     </Card>
                                     <Card className="p-5 border shadow-none rounded-2xl bg-slate-50">
                                        <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Response Time</p>
                                        <p className="text-sm font-black text-primary flex items-center gap-1.5">
                                           <Zap className="w-3 h-3" /> Under 2 Hours
                                        </p>
                                     </Card>
                                  </section>

                                  {/* CONTACT CTA */}
                                  <section className="pt-4 space-y-4">
                                     <Button className="w-full h-14 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl shadow-primary/20">
                                        Start Secure Discussion
                                     </Button>
                                     <div className="grid grid-cols-2 gap-3">
                                        <Button variant="outline" className="h-12 rounded-xl border-2 font-black uppercase text-[9px] tracking-widest gap-2">
                                           <Mail className="w-3.5 h-3.5" /> Email
                                        </Button>
                                        <Button variant="outline" className="h-12 rounded-xl border-2 font-black uppercase text-[9px] tracking-widest gap-2">
                                           <Phone className="w-3.5 h-3.5" /> Direct Call
                                        </Button>
                                     </div>
                                  </section>
                               </div>
                            </ScrollArea>
                            
                            <div className="p-6 bg-slate-50 border-t text-center">
                               <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic">
                                  All profile interactions are recorded for quality and compliance.
                               </p>
                            </div>
                          </div>
                        )}
                      </SheetContent>
                    </Sheet>
                    <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl border-2 hover:bg-slate-50 text-slate-400 hover:text-primary">
                       <MessageSquare className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
