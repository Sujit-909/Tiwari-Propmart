
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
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
  Globe
} from 'lucide-react';
import Image from 'next/image';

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
    image: "https://picsum.photos/seed/agent1/400/400"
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
    image: "https://picsum.photos/seed/builder1/400/400"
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
    image: "https://picsum.photos/seed/mgmt1/400/400"
  }
];

export default function AgentsPage() {
  const [activeType, setActiveType] = useState('all');

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-3xl">
          <Badge className="mb-4 bg-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">Navneet Verified Experts</Badge>
          <h1 className="text-5xl font-bold font-headline mb-4">Find a <span className="text-primary">Trusted Expert</span></h1>
          <p className="text-muted-foreground text-xl font-light">
            With over a million agents from top brokerages, a local expert helps you navigate your real estate journey from start to finish.
          </p>
        </div>
        <div className="w-full md:w-96">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input className="pl-12 h-14 rounded-2xl border-2 bg-white" placeholder="Search by name or locality..." />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className="lg:w-72 space-y-8 shrink-0">
          <Card className="border-none shadow-xl rounded-3xl p-6 space-y-6">
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Location</h4>
              <Input placeholder="City or Pincode" className="rounded-xl" />
            </div>
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2"><Award className="w-4 h-4 text-primary" /> Experience</h4>
              <div className="space-y-2">
                {["0-5 Years", "5-10 Years", "10+ Years"].map(e => (
                   <label key={e} className="flex items-center gap-3 text-sm cursor-pointer hover:text-primary transition-colors">
                     <input type="checkbox" className="rounded border-slate-300" /> {e}
                   </label>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2"><Star className="w-4 h-4 text-primary" /> Rating</h4>
              <div className="space-y-2">
                {[4, 3, 2].map(r => (
                   <label key={r} className="flex items-center gap-3 text-sm cursor-pointer">
                     <input type="checkbox" className="rounded border-slate-300" /> {r}+ Stars
                   </label>
                ))}
              </div>
            </div>
            <Button className="w-full rounded-xl h-12 font-bold">Apply Filters</Button>
          </Card>

          <Card className="bg-primary text-white border-none shadow-xl rounded-3xl p-8 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform" />
            <h4 className="text-xl font-bold mb-3 relative z-10">Premium Visibility</h4>
            <p className="text-white/80 text-sm mb-6 relative z-10 leading-relaxed">Are you an agent? List with Navneet Group to get 10x more leads.</p>
            <Button variant="outline" className="w-full bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary rounded-xl font-bold relative z-10 transition-colors">Register as Agent</Button>
          </Card>
        </aside>

        {/* Listings Area */}
        <div className="flex-1 space-y-8">
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveType}>
            <TabsList className="bg-slate-100 p-1.5 rounded-2xl h-14 w-full md:w-auto justify-start border-2 border-slate-100 gap-2 mb-8">
              <TabsTrigger value="all" className="rounded-xl px-8 h-11 data-[state=active]:bg-white data-[state=active]:shadow-md font-bold">All Experts</TabsTrigger>
              <TabsTrigger value="agent" className="rounded-xl px-8 h-11 data-[state=active]:bg-white data-[state=active]:shadow-md font-bold">Agents</TabsTrigger>
              <TabsTrigger value="builder" className="rounded-xl px-8 h-11 data-[state=active]:bg-white data-[state=active]:shadow-md font-bold">Builders</TabsTrigger>
              <TabsTrigger value="manager" className="rounded-xl px-8 h-11 data-[state=active]:bg-white data-[state=active]:shadow-md font-bold">Managers</TabsTrigger>
            </TabsList>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {AGENTS.map((agent) => (
                <Card key={agent.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white">
                  <div className="p-8">
                    <div className="flex items-start gap-6 mb-8">
                      <div className="relative w-28 h-28 rounded-3xl overflow-hidden shrink-0 shadow-lg border-4 border-white">
                        <Image src={agent.image} fill alt={agent.name} className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold uppercase tracking-widest">{agent.type}</Badge>
                          <div className="flex items-center gap-1 text-primary">
                             <Star className="w-4 h-4 fill-primary" />
                             <span className="font-bold text-lg">{agent.rating}</span>
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{agent.name}</h3>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                          <ShieldCheck className="w-4 h-4 text-green-600" />
                          <span className="font-medium">Navneet Verified Partner</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-8 border-t border-b py-6">
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">Experience</p>
                        <p className="font-bold text-lg">{agent.experience}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">Deals Closed</p>
                        <p className="font-bold text-lg">{agent.deals}+ This Year</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">Specialties</p>
                      <div className="flex flex-wrap gap-2">
                        {agent.specialties.map(s => (
                          <Badge key={s} variant="secondary" className="rounded-lg px-3 py-1 bg-slate-100 text-slate-700 border-none font-medium">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button className="flex-1 rounded-xl h-12 font-bold shadow-lg shadow-primary/20">
                        <Phone className="w-4 h-4 mr-2" /> Contact
                      </Button>
                      <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold">
                         View Profile
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
