"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Heart, 
  Layers, 
  Check, 
  Train, 
  School, 
  Hospital, 
  ShoppingBag, 
  Plane, 
  TreePine, 
  Building2, 
  Users, 
  Sparkles, 
  Info,
  Maximize2,
  Waves,
  Search
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const LOCALITIES = [
  {
    id: 'loc1',
    name: 'Worli',
    city: 'Mumbai',
    state: 'Maharashtra',
    desc: 'The gold standard of luxury urban living with iconic sea-view high-rises.',
    price: '₹ 45,000/sq.ft',
    rent: '₹ 1.2L - 3.5L',
    scores: { livability: 4.8, connectivity: 4.9, safety: 4.7 },
    growth: '+12.4%',
    tag: 'Luxury Living',
    tagColor: 'bg-primary',
    advantages: ['metro', 'hospital', 'mall', 'sea'],
    image: 'https://picsum.photos/seed/worli/800/600'
  },
  {
    id: 'loc2',
    name: 'Whitefield',
    city: 'Bangalore',
    state: 'Karnataka',
    desc: 'The global tech heartbeat with premium gated communities and sprawling IT parks.',
    price: '₹ 9,500/sq.ft',
    rent: '₹ 35K - 85K',
    scores: { livability: 4.6, connectivity: 4.5, safety: 4.6 },
    growth: '+18.2%',
    tag: 'Near IT Hub',
    tagColor: 'bg-indigo-600',
    advantages: ['metro', 'school', 'itpark', 'mall'],
    image: 'https://picsum.photos/seed/whitefield/800/600'
  },
  {
    id: 'loc3',
    name: 'Sector 43',
    city: 'Noida',
    state: 'Uttar Pradesh',
    desc: 'A family-first green haven with world-class golf courses and metro access.',
    price: '₹ 11,200/sq.ft',
    rent: '₹ 25K - 65K',
    scores: { livability: 4.7, connectivity: 4.8, safety: 4.5 },
    growth: '+15.5%',
    tag: 'Family Friendly',
    tagColor: 'bg-emerald-600',
    advantages: ['metro', 'school', 'park', 'hospital'],
    image: 'https://picsum.photos/seed/noida43/800/600'
  },
  {
    id: 'loc4',
    name: 'Gachibowli',
    city: 'Hyderabad',
    state: 'Telangana',
    desc: 'Modern financial hub offering high-yield rental investments and luxury villas.',
    price: '₹ 8,800/sq.ft',
    rent: '₹ 40K - 95K',
    scores: { livability: 4.5, connectivity: 4.7, safety: 4.6 },
    growth: '+20.1%',
    tag: 'Investment Hotspot',
    tagColor: 'bg-orange-600',
    advantages: ['itpark', 'airport', 'hospital', 'mall'],
    image: 'https://picsum.photos/seed/gachibowli/800/600'
  }
];

const METRICS = [
  { label: "Top Growing City", val: "Bangalore", sub: "+22% Momentum", icon: TrendingUp },
  { label: "High Yield Area", val: "Gurgaon", sub: "5.2% Rental Yield", icon: Building2 },
  { label: "Best Family Zone", val: "Noida", sub: "92% Safety Score", icon: Users },
  { label: "Most Searched", val: "Mumbai West", sub: "1.2M Monthly hits", icon: Search },
];

const ADVANTAGE_ICONS: Record<string, any> = {
  metro: { i: Train, l: 'Metro' },
  school: { i: School, l: 'Schools' },
  hospital: { i: Hospital, l: 'Hospitals' },
  mall: { i: ShoppingBag, l: 'Malls' },
  itpark: { i: Building2, l: 'IT Parks' },
  airport: { i: Plane, l: 'Airport' },
  park: { i: TreePine, l: 'Parks' },
  sea: { i: Waves, l: 'Sea View' }
};

export default function BestPlacesToLive() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  
  const toggleSave = (id: string) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <section className="space-y-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-4">
        <div className="space-y-2">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg">Elite Discovery</Badge>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">Best Places <span className="text-primary">to Live</span></h2>
          <p className="text-slate-500 text-sm font-medium max-w-2xl">Curated residential destinations based on livability, safety, and institutional growth data.</p>
        </div>
        <Link href="/insights">
          <Button variant="outline" className="rounded-xl h-10 px-6 font-black uppercase text-[9px] tracking-widest border-2 gap-2">View Data Insights <ArrowRight className="w-3.5 h-3.5" /></Button>
        </Link>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {METRICS.map((m, i) => (
          <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-50 shadow-sm group hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
              <m.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest">{m.label}</p>
              <p className="text-sm font-black text-slate-900 tracking-tight">{m.val}</p>
              <p className="text-[7px] font-bold text-emerald-600 uppercase">{m.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="relative px-2">
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent className="-ml-4">
            {LOCALITIES.map((loc) => (
              <CarouselItem key={loc.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="group border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                  {/* Image & Tags */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                    <Image src={loc.image} fill alt={loc.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <Badge className={cn("border-none text-white font-black text-[7px] uppercase px-2 py-0.5 shadow-lg", loc.tagColor)}>
                        {loc.tag}
                      </Badge>
                    </div>
                    <button 
                      onClick={() => toggleSave(loc.id)}
                      className={cn(
                        "absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20 transition-all",
                        savedIds.includes(loc.id) ? "bg-rose-500 text-white border-rose-500" : "bg-black/20 text-white hover:bg-black/40"
                      )}
                    >
                      <Heart className={cn("w-4 h-4", savedIds.includes(loc.id) && "fill-current")} />
                    </button>
                    <div className="absolute bottom-3 left-3">
                       <h4 className="text-white font-black text-lg leading-none">{loc.name}</h4>
                       <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest mt-1">{loc.city}, {loc.state}</p>
                    </div>
                  </div>

                  <CardContent className="p-5 flex-1 flex flex-col space-y-4">
                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium italic line-clamp-2">
                       "{loc.desc}"
                    </p>

                    <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-50">
                       <div className="space-y-0.5">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Avg. Price</p>
                          <p className="text-[10px] font-black text-slate-900">{loc.price}</p>
                       </div>
                       <div className="space-y-0.5 text-right">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Rental Range</p>
                          <p className="text-[10px] font-black text-primary">{loc.rent}</p>
                       </div>
                    </div>

                    {/* Scores Section */}
                    <div className="grid grid-cols-3 gap-2">
                       {[
                         { l: 'Livability', v: loc.scores.livability, c: 'text-primary' },
                         { l: 'Connectivity', v: loc.scores.connectivity, c: 'text-blue-600' },
                         { l: 'Safety', v: loc.scores.safety, c: 'text-emerald-600' }
                       ].map((s, i) => (
                         <div key={i} className="text-center p-1.5 bg-slate-50 rounded-xl border border-slate-100">
                            <p className="text-[6px] font-black uppercase text-slate-400 mb-0.5">{s.l}</p>
                            <p className={cn("text-[10px] font-black", s.c)}>{s.v}★</p>
                         </div>
                       ))}
                    </div>

                    {/* Nearby advantages */}
                    <div className="space-y-2">
                       <p className="text-[7px] font-black text-slate-400 uppercase tracking-[0.1em]">Neighborhood Perks</p>
                       <div className="flex flex-wrap gap-1.5">
                          {loc.advantages.map(adv => {
                            const icon = ADVANTAGE_ICONS[adv];
                            return (
                              <div key={adv} className="flex items-center gap-1 bg-white border px-1.5 py-0.5 rounded-lg shadow-sm">
                                 <icon.i className="w-2.5 h-2.5 text-primary opacity-50" />
                                 <span className="text-[8px] font-bold text-slate-600 uppercase">{icon.l}</span>
                              </div>
                            )
                          })}
                       </div>
                    </div>

                    <div className="pt-2 flex gap-2">
                       <Button variant="outline" className="flex-1 h-9 rounded-xl font-black uppercase text-[8px] tracking-widest border-2">
                          Market Report
                       </Button>
                       <Button className="flex-1 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-widest shadow-lg">
                          Explore Props
                       </Button>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden lg:block">
            <CarouselPrevious className="-left-6 h-10 w-10 border-2 border-slate-100 bg-white text-slate-900 hover:bg-primary hover:text-white transition-all shadow-xl" />
            <CarouselNext className="-right-6 h-10 w-10 border-2 border-slate-100 bg-white text-slate-900 hover:bg-primary hover:text-white transition-all shadow-xl" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
