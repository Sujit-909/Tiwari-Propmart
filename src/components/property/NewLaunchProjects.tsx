"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
  Sparkles, 
  ArrowRight, 
  Calendar, 
  ShieldCheck, 
  TrendingUp, 
  Download, 
  Search,
  CheckCircle2,
  Clock,
  Phone
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const NEW_LAUNCHES = [
  {
    id: 'nl1',
    name: 'Ishtika Anahata',
    builder: 'Ishtika Group',
    builderLogo: 'https://picsum.photos/seed/b1/100/100',
    location: 'Borivali East, Mumbai',
    price: '₹ 1.25 Cr',
    config: '3.5 BHK + Utility',
    area: '1,900 sq.ft',
    launchDate: 'Oct 2024',
    possession: 'Dec 2027',
    progress: 15,
    growth: '+12.4%',
    image: 'https://picsum.photos/seed/nl1/800/600'
  },
  {
    id: 'nl2',
    name: 'Godrej Woods Phase 2',
    builder: 'Godrej Properties',
    builderLogo: 'https://picsum.photos/seed/b2/100/100',
    location: 'Sector 43, Noida',
    price: '₹ 2.1 Cr',
    config: '3 BHK Luxury',
    area: '1,650 sq.ft',
    launchDate: 'Sept 2024',
    possession: 'June 2026',
    progress: 35,
    growth: '+15.8%',
    image: 'https://picsum.photos/seed/nl2/800/600'
  },
  {
    id: 'nl3',
    name: 'Piramal Aranya',
    builder: 'Piramal Realty',
    builderLogo: 'https://picsum.photos/seed/b3/100/100',
    location: 'Byculla, Mumbai',
    price: '₹ 5.8 Cr',
    config: '4 BHK Penthouse',
    area: '2,400 sq.ft',
    launchDate: 'Aug 2024',
    possession: 'Ready Soon',
    progress: 85,
    growth: '+9.2%',
    image: 'https://picsum.photos/seed/nl3/800/600'
  },
  {
    id: 'nl4',
    name: 'Prestige Kings County',
    builder: 'Prestige Group',
    builderLogo: 'https://picsum.photos/seed/b4/100/100',
    location: 'Rajapura, Bangalore',
    price: '₹ 85 L',
    config: 'Premium Plots',
    area: '1,200 - 2,400 sq.ft',
    launchDate: 'Oct 2024',
    possession: 'Immediate',
    progress: 100,
    growth: '+22.5%',
    image: 'https://picsum.photos/seed/nl4/800/600'
  }
];

export default function NewLaunchProjects() {
  return (
    <section className="space-y-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-4">
        <div className="space-y-2">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg">Exclusive Launches</Badge>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">New Launch Projects <span className="text-primary">in Your Locality</span></h2>
          <p className="text-slate-500 text-sm font-medium max-w-2xl">Explore newly launched residential and commercial projects near your preferred area.</p>
        </div>
      </div>

      {/* Section Search Controls */}
      <Card className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm ring-1 ring-slate-200">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <Select>
               <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-[10px] uppercase">
                  <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
                  <SelectValue placeholder="Select City" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="noida">Noida</SelectItem>
               </SelectContent>
            </Select>
            <Input placeholder="Locality" className="h-10 rounded-xl bg-slate-50 border-none text-[10px] font-bold uppercase" />
            <Input placeholder="Pincode" className="h-10 rounded-xl bg-slate-50 border-none text-[10px] font-bold uppercase" />
            <Select>
               <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-[10px] uppercase">
                  <SelectValue placeholder="Budget" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="1">Under 1 Cr</SelectItem>
                  <SelectItem value="2">1-2 Cr</SelectItem>
                  <SelectItem value="5">2-5 Cr</SelectItem>
               </SelectContent>
            </Select>
            <Select>
               <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-[10px] uppercase">
                  <SelectValue placeholder="Type" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="apt">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
               </SelectContent>
            </Select>
            <Button className="h-10 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2">
               <Search className="w-3.5 h-3.5" /> Search
            </Button>
         </div>
      </Card>

      <div className="relative px-2">
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent className="-ml-4">
            {NEW_LAUNCHES.map((project) => (
              <CarouselItem key={project.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="group border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                    <Image src={project.image} fill alt={project.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge className="bg-primary text-white border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-lg animate-pulse">
                         New Launch
                      </Badge>
                      <Badge className="bg-emerald-600 text-white border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-lg">
                         RERA
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-3">
                       <div className="w-8 h-8 rounded-lg bg-white p-1 relative overflow-hidden border border-white/20">
                          <Image src={project.builderLogo} fill alt="Logo" className="object-contain" />
                       </div>
                       <div className="space-y-0.5">
                          <p className="text-white font-black text-xs leading-none">{project.name}</p>
                          <p className="text-white/60 text-[8px] font-bold uppercase">{project.builder}</p>
                       </div>
                    </div>
                  </div>

                  <CardContent className="p-5 flex-1 flex flex-col space-y-4">
                    <div className="space-y-3">
                       <div className="flex justify-between items-center text-[9px] font-black uppercase">
                          <span className="text-slate-400">Construction</span>
                          <span className="text-primary">{project.progress}% Done</span>
                       </div>
                       <Progress value={project.progress} className="h-1" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-2 border-y border-slate-50">
                       <div className="space-y-0.5">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Starts From</p>
                          <p className="text-xs font-black text-slate-900">{project.price}</p>
                       </div>
                       <div className="space-y-0.5 text-right">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Possession</p>
                          <p className="text-xs font-black text-slate-700">{project.possession}</p>
                       </div>
                    </div>

                    <div className="flex items-center justify-between text-[8px] font-black uppercase text-slate-500 px-1">
                       <div className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-primary" /> Launched: {project.launchDate}</div>
                       <div className="flex items-center gap-1.5 text-emerald-600"><TrendingUp className="w-3 h-3" /> {project.growth} Growth</div>
                    </div>

                    <div className="pt-2 grid grid-cols-2 gap-2">
                       <Button variant="outline" className="h-9 rounded-xl font-black uppercase text-[8px] tracking-widest border-2">
                          Brochure <Download className="w-3 h-3 ml-1.5" />
                       </Button>
                       <Button className="h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-widest shadow-lg">
                          Site Visit <ArrowRight className="w-3 h-3 ml-1.5" />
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
