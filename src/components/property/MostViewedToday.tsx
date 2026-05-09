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
  Flame, 
  ArrowRight, 
  Eye, 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  Sparkles, 
  CalendarDays,
  Heart,
  Layers
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const TRENDING_PROPERTIES = [
  {
    id: 'tr1',
    name: 'Piramal Aranya',
    location: 'Byculla, Mumbai',
    price: '₹ 5.8 Cr',
    type: 'Penthouse',
    area: '1,950 sq.ft',
    viewsToday: '1,240',
    viewingNow: 5,
    toursRequested: 12,
    matchScore: 98,
    hotDeal: true,
    image: 'https://picsum.photos/seed/tr1/800/600'
  },
  {
    id: 'tr2',
    name: 'Godrej Urban Park',
    location: 'Chandivali, Mumbai',
    price: '₹ 1.8 Cr',
    type: 'Apartment',
    area: '1,150 sq.ft',
    viewsToday: '850',
    viewingNow: 3,
    toursRequested: 8,
    matchScore: 94,
    hotDeal: false,
    image: 'https://picsum.photos/seed/tr2/800/600'
  },
  {
    id: 'tr3',
    name: 'Brigade Exotica',
    location: 'Old Madras Road, Bangalore',
    price: '₹ 2.4 Cr',
    type: 'Premium Flat',
    area: '1,650 sq.ft',
    viewsToday: '920',
    viewingNow: 4,
    toursRequested: 15,
    matchScore: 91,
    hotDeal: true,
    image: 'https://picsum.photos/seed/tr3/800/600'
  },
  {
    id: 'tr4',
    name: 'Total Environment',
    location: 'Hennur, Bangalore',
    price: '₹ 4.5 Cr',
    type: 'Luxury Villa',
    area: '3,200 sq.ft',
    viewsToday: '740',
    viewingNow: 2,
    toursRequested: 5,
    matchScore: 89,
    hotDeal: false,
    image: 'https://picsum.photos/seed/tr4/800/600'
  }
];

export default function MostViewedToday() {
  return (
    <section className="space-y-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-4">
        <div className="space-y-2">
          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-100 px-4 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg">High Interest Hub</Badge>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">Most Viewed <span className="text-primary">Today</span></h2>
          <p className="text-slate-500 text-sm font-medium max-w-2xl">Trending properties attracting the highest buyer interest today.</p>
        </div>
      </div>

      <div className="relative px-2">
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent className="-ml-4">
            {TRENDING_PROPERTIES.map((prop) => (
              <CarouselItem key={prop.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="group border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                    <Image src={prop.image} fill alt={prop.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge className="bg-orange-600 text-white border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                         <Flame className="w-3 h-3" /> Trending
                      </Badge>
                      {prop.hotDeal && (
                        <Badge className="bg-red-600 text-white border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-lg">
                           Hot Deal
                        </Badge>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                       <Badge className="bg-white/90 backdrop-blur-md text-primary border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-sm">
                          {prop.viewsToday} Views Today
                       </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3">
                       <h4 className="text-white font-black text-lg leading-none">{prop.name}</h4>
                       <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-primary" /> {prop.location}
                       </p>
                    </div>
                  </div>

                  <CardContent className="p-5 flex-1 flex flex-col space-y-4">
                    <div className="flex justify-between items-end border-b border-slate-50 pb-3">
                       <div className="space-y-0.5">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Live Price</p>
                          <p className="text-lg font-black text-slate-900">{prop.price}</p>
                       </div>
                       <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] px-2 py-0.5">
                          {prop.matchScore}% AI Match
                       </Badge>
                    </div>

                    <div className="space-y-3">
                       <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                             <Users className="w-4 h-4" />
                          </div>
                          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">
                             <span className="text-emerald-600 font-black">{prop.viewingNow} people</span> viewing now
                          </p>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                             <CalendarDays className="w-4 h-4" />
                          </div>
                          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">
                             <span className="text-blue-600 font-black">{prop.toursRequested} tours</span> requested today
                          </p>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-2 border-t border-slate-50">
                       <div className="space-y-0.5">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Type</p>
                          <p className="text-[10px] font-bold text-slate-700">{prop.type}</p>
                       </div>
                       <div className="space-y-0.5 text-right">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Total Area</p>
                          <p className="text-[10px] font-bold text-slate-700">{prop.area}</p>
                       </div>
                    </div>

                    <div className="pt-2 grid grid-cols-5 gap-2">
                       <Button className="col-span-3 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-[0.2em] shadow-lg">
                          View Details <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                       </Button>
                       <Button variant="outline" size="icon" className="h-10 w-full rounded-xl border-2 hover:bg-primary/5 hover:border-primary/20 group/icon">
                          <Heart className="w-4 h-4 text-slate-300 group-hover/icon:text-primary group-hover/icon:fill-current transition-all" />
                       </Button>
                       <Button variant="outline" size="icon" className="h-10 w-full rounded-xl border-2 hover:bg-primary/5 hover:border-primary/20 group/icon">
                          <Layers className="w-4 h-4 text-slate-300 group-hover/icon:text-primary transition-all" />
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
