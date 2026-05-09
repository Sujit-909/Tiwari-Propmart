
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
  Globe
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
    <section className="space-y-12 py-24 bg-white rounded-[4rem] shadow-sm border ring-1 ring-slate-100 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-12 relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-5 py-1.5 font-black uppercase text-[10px] tracking-[0.2em] rounded-lg">Infrastructure Intelligence</Badge>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none">Government Projects <span className="text-primary">Ongoing</span></h2>
            <p className="text-slate-500 text-lg max-w-2xl font-medium">Major infrastructure and urban development projects shaping future growth and property appreciation.</p>
          </div>
          <div className="hidden lg:flex gap-4">
             <Button variant="outline" className="rounded-xl h-12 px-8 font-black uppercase text-[10px] tracking-widest border-2">Full Infra Report</Button>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {STATS.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4 group">
              <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/20 group-hover:shadow-xl transition-all duration-500">
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{s.val}</p>
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Projects Grid - 3 COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <Card key={project.id} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
              {/* Image Section */}
              <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
                <Image src={project.image} fill alt={project.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none px-3 py-1 font-black text-[8px] uppercase tracking-widest shadow-xl">
                    {project.type}
                  </Badge>
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-white font-black text-sm uppercase leading-none truncate pr-10">{project.name}</p>
                      <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest">{project.authority}</p>
                    </div>
                    <div className={cn("w-2 h-2 rounded-full", project.progress > 80 ? "bg-emerald-500" : "bg-primary")} />
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <CardContent className="p-5 flex-1 space-y-6 flex flex-col">
                {/* Progress */}
                <div className="space-y-2">
                   <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                      <span className="text-slate-400">Current Progress</span>
                      <span className="text-primary">{project.progress}%</span>
                   </div>
                   <Progress value={project.progress} className="h-1.5" />
                </div>

                {/* Key Data */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                   <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Completion</p>
                      <div className="flex items-center gap-1.5 font-bold text-xs text-slate-700">
                        <Calendar className="w-3 h-3 text-primary" /> {project.completion}
                      </div>
                   </div>
                   <div className="space-y-1 text-right">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Investment</p>
                      <div className="flex items-center gap-1.5 font-bold text-xs text-primary justify-end">
                        <Banknote className="w-3 h-3" /> {project.investment}
                      </div>
                   </div>
                </div>

                {/* Localities & ROI */}
                <div className="space-y-4 flex-1">
                   <div className="space-y-2">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Impacted Localities</p>
                      <div className="flex flex-wrap gap-1.5">
                         {project.localities.map(l => (
                           <Badge key={l} variant="secondary" className="bg-slate-50 text-slate-600 border-none font-bold text-[8px] uppercase px-2">{l}</Badge>
                         ))}
                      </div>
                   </div>
                   <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                         <TrendingUp className="w-4 h-4 text-emerald-600" />
                         <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">Appreciation Potential</span>
                      </div>
                      <span className="text-xs font-black text-emerald-700">{project.appreciation}</span>
                   </div>
                </div>

                {/* Action Row */}
                <div className="pt-2 flex flex-col gap-2">
                   <Button className="w-full h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[9px] tracking-[0.2em] shadow-xl">
                      Explore Nearby <ArrowRight className="w-3.5 h-3.5 ml-2" />
                   </Button>
                   <Button variant="ghost" className="w-full h-9 rounded-xl font-bold text-slate-400 hover:text-primary text-[9px] uppercase tracking-widest gap-2">
                      <Download className="w-3 h-3" /> Project Report
                   </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer Trust Bar */}
        <div className="mt-20 pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
           <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                 <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                 <h5 className="font-black text-slate-900 uppercase text-sm">Official Data Sync</h5>
                 <p className="text-xs text-slate-500 font-medium">All infrastructure data is synchronized with RERA and Ministry of Urban Development portals.</p>
              </div>
           </div>
           <Button variant="outline" className="rounded-xl h-12 px-10 border-2 font-black uppercase text-[10px] tracking-widest gap-3">
              Get Investment Advice <TrendingUp className="w-4 h-4 text-emerald-600" />
           </Button>
        </div>
      </div>
    </section>
  );
}
