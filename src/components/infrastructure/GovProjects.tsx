"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { 
  Building2, 
  MapPin, 
  Train, 
  Plane, 
  Navigation, 
  Zap, 
  ArrowRight, 
  TrendingUp, 
  Download, 
  Info, 
  Calendar, 
  Banknote,
  ShieldCheck,
  Waves,
  Factory,
  Milestone,
  CheckCircle2,
  Globe,
  Search
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const PROJECTS = [
  {
    id: 'gov1',
    name: 'Noida International Airport (Jewar)',
    authority: 'NIA / Govt of UP',
    location: 'Jewar, Greater Noida',
    type: 'Airport',
    icon: Plane,
    progress: 85,
    completion: 'Sept 2024',
    investment: '₹ 30,000 Cr',
    impact: 'High Growth Zone',
    impactColor: 'bg-emerald-500',
    localities: ['Yamuna Expressway', 'Greater Noida West'],
    appreciation: '+25% Projected',
    status: 'Near Completion',
    image: 'https://picsum.photos/seed/airport/800/600'
  },
  {
    id: 'gov2',
    name: 'Dommasandra Metro Extension',
    authority: 'BMRCL (Phase 3)',
    location: 'Sarjapur Corridor, Bangalore',
    type: 'Metro',
    icon: Train,
    progress: 45,
    completion: 'Dec 2025',
    investment: '₹ 1,200 Cr',
    impact: 'Connectivity Boost',
    impactColor: 'bg-primary',
    localities: ['Sarjapur', 'Dommasandra', 'HSR'],
    appreciation: '+18% YoY',
    status: 'Under Construction',
    image: 'https://picsum.photos/seed/metro/800/600'
  },
  {
    id: 'gov3',
    name: 'Mumbai Coastal Road (Phase 2)',
    authority: 'BMC / Govt of Maharashtra',
    location: 'Worli to Marine Drive, Mumbai',
    type: 'Coastal Road',
    icon: Waves,
    progress: 92,
    completion: 'June 2024',
    investment: '₹ 12,000 Cr',
    impact: 'Investment Hotspot',
    impactColor: 'bg-orange-500',
    localities: ['Worli', 'Prabhadevi', 'Girgaon'],
    appreciation: '+12% Already Seen',
    status: 'Near Completion',
    image: 'https://picsum.photos/seed/coastal/800/600'
  },
  {
    id: 'gov4',
    name: 'DMIC Industrial Hub',
    authority: 'DMICDC',
    location: 'Dholera, Gujarat',
    type: 'Industrial Corridor',
    icon: Factory,
    progress: 30,
    completion: '2026',
    investment: '₹ 45,000 Cr',
    impact: 'Smart City Base',
    impactColor: 'bg-slate-900',
    localities: ['Dholera SIR', 'Sanand'],
    appreciation: '+40% Long Term',
    status: 'Under Construction',
    image: 'https://picsum.photos/seed/industrial/800/600'
  }
];

const STATS = [
  { label: "Active Megaprojects", val: "12+", icon: Globe },
  { label: "System Investment", val: "₹ 1.5L Cr+", icon: Banknote },
  { label: "Cities Covered", val: "15+", icon: MapPin },
  { label: "Upcoming Smart Zones", val: "08", icon: Building2 },
];

export default function GovProjects() {
  return (
    <section className="space-y-8 py-12 bg-white rounded-[3rem] shadow-sm border ring-1 ring-slate-100 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-10 relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
          <div className="space-y-2">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg">Infrastructure Intelligence</Badge>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">Government Projects <span className="text-primary">Ongoing</span></h2>
            <p className="text-slate-500 text-sm font-medium max-w-2xl">Infrastructure developments shaping future property appreciation.</p>
          </div>
          <Button variant="outline" className="rounded-xl h-10 px-6 font-black uppercase text-[9px] tracking-widest border-2">Full Report</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {STATS.map((s, i) => (
            <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-50 group hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-black text-slate-900 tracking-tighter leading-none">{s.val}</p>
                <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mt-1">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative px-2">
           <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
              <CarouselContent className="-ml-4">
                 {PROJECTS.map((project) => (
                   <CarouselItem key={project.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                      <Card className="group border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                         <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
                            <Image src={project.image} fill alt={project.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute top-3 left-3">
                               <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest">
                                  {project.type}
                               </Badge>
                            </div>
                            <div className="absolute bottom-3 left-3 right-3">
                               <div className="flex justify-between items-end">
                                  <div className="space-y-0.5">
                                     <p className="text-white font-black text-xs uppercase leading-none truncate pr-4">{project.name}</p>
                                     <p className="text-white/60 text-[8px] font-bold uppercase">{project.authority}</p>
                                  </div>
                               </div>
                            </div>
                         </div>
                         <CardContent className="p-4 flex-1 flex flex-col space-y-4">
                            <div className="space-y-1.5">
                               <div className="flex justify-between items-center text-[9px] font-black uppercase">
                                  <span className="text-slate-400">Progress</span>
                                  <span className="text-primary">{project.progress}%</span>
                               </div>
                               <Progress value={project.progress} className="h-1" />
                            </div>
                            <div className="grid grid-cols-2 gap-3 py-2 border-y border-slate-50">
                               <div className="space-y-0.5">
                                  <p className="text-[7px] font-black text-slate-400 uppercase">Completion</p>
                                  <p className="font-bold text-[10px] text-slate-700">{project.completion}</p>
                               </div>
                               <div className="space-y-0.5 text-right">
                                  <p className="text-[7px] font-black text-slate-400 uppercase">Investment</p>
                                  <p className="font-bold text-[10px] text-primary">{project.investment}</p>
                               </div>
                            </div>
                            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                               <span className="text-[8px] font-black text-emerald-700 uppercase tracking-widest">Appreciation Potential</span>
                               <span className="text-[10px] font-black text-emerald-700">{project.appreciation}</span>
                            </div>
                            <Button className="w-full h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-widest shadow-lg">
                               Explore Nearby <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                            </Button>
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
      </div>
    </section>
  );
}
