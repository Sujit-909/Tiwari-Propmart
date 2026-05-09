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
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Home, 
  Zap, 
  CheckCircle2, 
  Key, 
  User, 
  Car, 
  Dumbbell, 
  Waves,
  Banknote
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const RTM_PROPERTIES = [
  {
    id: 'rtm1',
    name: 'Lodha Park - World One',
    builder: 'Lodha Group',
    location: 'Worli, Mumbai',
    price: '₹ 12.5 Cr',
    config: '4 BHK Luxury',
    furnishing: 'Fully Furnished',
    area: '2,400 sq.ft',
    age: 'Brand New',
    verified: true,
    image: 'https://picsum.photos/seed/rtm1/800/600'
  },
  {
    id: 'rtm2',
    name: 'Oberoi Sky City',
    builder: 'Oberoi Realty',
    location: 'Borivali East, Mumbai',
    price: '₹ 3.2 Cr',
    config: '3 BHK Premium',
    furnishing: 'Semi-Furnished',
    area: '1,350 sq.ft',
    age: '1 Year',
    verified: true,
    image: 'https://picsum.photos/seed/rtm2/800/600'
  },
  {
    id: 'rtm3',
    name: 'Prestige Lakeside',
    builder: 'Prestige Group',
    location: 'Whitefield, Bangalore',
    price: '₹ 1.8 Cr',
    config: '2 BHK Modern',
    furnishing: 'Unfurnished',
    area: '1,100 sq.ft',
    age: '2 Years',
    verified: true,
    image: 'https://picsum.photos/seed/rtm3/800/600'
  },
  {
    id: 'rtm4',
    name: 'Sobha Dream Acres',
    builder: 'Sobha Limited',
    location: 'Panathur, Bangalore',
    price: '₹ 1.2 Cr',
    config: '2 BHK Compact',
    furnishing: 'Semi-Furnished',
    area: '950 sq.ft',
    age: 'Brand New',
    verified: true,
    image: 'https://picsum.photos/seed/rtm4/800/600'
  }
];

export default function ReadyToMoveProperties() {
  return (
    <section className="space-y-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-4">
        <div className="space-y-2">
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 px-4 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg">Zero Waiting Period</Badge>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">Ready to Move <span className="text-primary">Properties</span></h2>
          <p className="text-slate-500 text-sm font-medium max-w-2xl">Find homes available for immediate possession without waiting for project completion.</p>
        </div>
        <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest text-primary hover:bg-primary/5 group">
           View All <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="relative px-2">
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent className="-ml-4">
            {RTM_PROPERTIES.map((prop) => (
              <CarouselItem key={prop.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="group border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                    <Image src={prop.image} fill alt={prop.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-emerald-600 text-white border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                         <Key className="w-3 h-3" /> Ready to Move
                      </Badge>
                    </div>
                    {prop.verified && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-white/90 backdrop-blur-md text-emerald-700 border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-sm">
                           Verified
                        </Badge>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3">
                       <h4 className="text-white font-black text-lg leading-none">{prop.name}</h4>
                       <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-primary" /> {prop.location}
                       </p>
                    </div>
                  </div>

                  <CardContent className="p-5 flex-1 flex flex-col space-y-4">
                    <div className="grid grid-cols-2 gap-4 py-2 border-b border-slate-50">
                       <div className="space-y-0.5">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Fixed Price</p>
                          <p className="text-sm font-black text-primary">{prop.price}</p>
                       </div>
                       <div className="space-y-0.5 text-right">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Config</p>
                          <p className="text-[10px] font-black text-slate-700">{prop.config}</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                       <div className="p-2 bg-slate-50 rounded-xl border border-slate-100 text-center">
                          <p className="text-[6px] font-black uppercase text-slate-400">Furnishing</p>
                          <p className="text-[9px] font-bold text-slate-700">{prop.furnishing}</p>
                       </div>
                       <div className="p-2 bg-slate-50 rounded-xl border border-slate-100 text-center">
                          <p className="text-[6px] font-black uppercase text-slate-400">Property Age</p>
                          <p className="text-[9px] font-bold text-slate-700">{prop.age}</p>
                       </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                       <div className="flex gap-2">
                          <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 border"><Car className="w-3.5 h-3.5" /></div>
                          <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 border"><Dumbbell className="w-3.5 h-3.5" /></div>
                          <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 border"><Waves className="w-3.5 h-3.5" /></div>
                       </div>
                       <p className="text-[10px] font-black text-slate-400 uppercase">{prop.area}</p>
                    </div>

                    <div className="pt-2 space-y-2">
                       <Button className="w-full h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-[0.2em] shadow-lg">
                          View Details <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                       </Button>
                       <Button variant="outline" className="w-full h-9 rounded-xl border-primary/20 bg-primary/5 text-primary font-black uppercase text-[8px] tracking-widest gap-2">
                          <Banknote className="w-3.5 h-3.5" /> Get Loan Assistance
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
