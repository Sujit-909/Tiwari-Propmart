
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
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Heart, 
  Smartphone, 
  Users, 
  Building2, 
  Zap, 
  Search,
  Filter,
  Layers,
  Sparkles,
  Phone,
  MessageCircle,
  Banknote,
  Maximize2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const RECENT_PROPERTIES = [
  {
    id: 'ra1',
    name: 'Godrej Woods',
    location: 'Sector 43, Noida',
    price: '₹ 2.1 Cr',
    bhk: '3 BHK',
    area: '1,650 sq.ft',
    added: 'Today',
    type: 'Apartment',
    furnishing: 'Semi-Furnished',
    postedBy: 'Godrej Properties',
    verified: true,
    rera: true,
    highlight: 'Central Green Living',
    image: 'https://picsum.photos/seed/ra1/800/600'
  },
  {
    id: 'ra2',
    name: 'Lodha Park - World View',
    location: 'Worli, Mumbai',
    price: '₹ 12.5 Cr',
    bhk: '4 BHK',
    area: '2,400 sq.ft',
    added: 'Today',
    type: 'Penthouse',
    furnishing: 'Fully Furnished',
    postedBy: 'Lodha Group',
    verified: true,
    rera: true,
    highlight: 'Iconic Sea View',
    image: 'https://picsum.photos/seed/ra2/800/600'
  },
  {
    id: 'ra3',
    name: 'Prestige Lakeside',
    location: 'Whitefield, Bangalore',
    price: '₹ 1.8 Cr',
    bhk: '2 BHK',
    area: '1,200 sq.ft',
    added: '2 Days Ago',
    type: 'Apartment',
    furnishing: 'Unfurnished',
    postedBy: 'Prestige Group',
    verified: true,
    rera: true,
    highlight: 'Modern Tech Hub',
    image: 'https://picsum.photos/seed/ra3/800/600'
  },
  {
    id: 'ra4',
    name: 'Sobha Dream Acres',
    location: 'Panathur, Bangalore',
    price: '₹ 1.2 Cr',
    bhk: '2 BHK',
    area: '950 sq.ft',
    added: 'Today',
    type: 'Apartment',
    furnishing: 'Semi-Furnished',
    postedBy: 'Sobha Ltd',
    verified: true,
    rera: true,
    highlight: 'High Demand Area',
    image: 'https://picsum.photos/seed/ra4/800/600'
  }
];

export default function RecentlyAdded() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  
  const toggleSave = (id: string) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <section className="space-y-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-4">
        <div className="space-y-2">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg">Real-time Inventory</Badge>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-none">Recently Added <span className="text-primary">at Your Location</span></h2>
          <p className="text-slate-500 text-sm font-medium max-w-2xl">Fresh property listings recently added near your selected city, locality, or pincode.</p>
        </div>
        <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest text-primary hover:bg-primary/5 group">
           View All Recently Added <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center gap-3">
         <Select defaultValue="today">
            <SelectTrigger className="w-[140px] h-9 rounded-xl bg-white border-slate-100 shadow-sm font-black text-[10px] uppercase">
               <Clock className="w-3.5 h-3.5 mr-2 text-primary" />
               <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-2xl">
               <SelectItem value="today">Today</SelectItem>
               <SelectItem value="3d">Last 3 Days</SelectItem>
               <SelectItem value="7d">Last 7 Days</SelectItem>
               <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
         </Select>
         <Select defaultValue="all">
            <SelectTrigger className="w-[140px] h-9 rounded-xl bg-white border-slate-100 shadow-sm font-black text-[10px] uppercase">
               <Building2 className="w-3.5 h-3.5 mr-2 text-primary" />
               <SelectValue placeholder="Asset Type" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-2xl">
               <SelectItem value="all">All Types</SelectItem>
               <SelectItem value="apt">Apartment</SelectItem>
               <SelectItem value="villa">Villa</SelectItem>
               <SelectItem value="plot">Plot</SelectItem>
            </SelectContent>
         </Select>
         <Select defaultValue="any">
            <SelectTrigger className="w-[140px] h-9 rounded-xl bg-white border-slate-100 shadow-sm font-black text-[10px] uppercase">
               <Banknote className="w-3.5 h-3.5 mr-2 text-primary" />
               <SelectValue placeholder="Budget" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-2xl">
               <SelectItem value="any">Any Budget</SelectItem>
               <SelectItem value="50l">Under 50L</SelectItem>
               <SelectItem value="1cr">50L - 1Cr</SelectItem>
               <SelectItem value="2cr">1Cr - 2Cr</SelectItem>
            </SelectContent>
         </Select>
      </div>

      <div className="relative px-2">
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent className="-ml-4">
            {RECENT_PROPERTIES.map((prop) => (
              <CarouselItem key={prop.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="group border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                    <Image src={prop.image} fill alt={prop.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge className="bg-primary text-white border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-lg animate-pulse">
                         Newly Added
                      </Badge>
                      <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none px-2 py-0.5 font-black text-[7px] uppercase tracking-widest shadow-sm">
                         {prop.added}
                      </Badge>
                    </div>
                    <button 
                      onClick={() => toggleSave(prop.id)}
                      className={cn(
                        "absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20 transition-all",
                        savedIds.includes(prop.id) ? "bg-rose-500 text-white border-rose-500" : "bg-black/20 text-white hover:bg-black/40"
                      )}
                    >
                      <Heart className={cn("w-4 h-4", savedIds.includes(prop.id) && "fill-current")} />
                    </button>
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
                          <p className="text-[7px] font-black text-slate-400 uppercase">Starts From</p>
                          <p className="text-lg font-black text-slate-900">{prop.price}</p>
                       </div>
                       <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] px-2 py-0.5">
                          {prop.verified ? 'Verified' : 'Pending'}
                       </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-0.5">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Config</p>
                          <p className="text-xs font-black text-slate-700">{prop.bhk} • {prop.area}</p>
                       </div>
                       <div className="space-y-0.5 text-right">
                          <p className="text-[7px] font-black text-slate-400 uppercase">Furnishing</p>
                          <p className="text-xs font-black text-slate-700">{prop.furnishing}</p>
                       </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                       <Sparkles className="w-4 h-4 text-primary shrink-0" />
                       <p className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter line-clamp-1">{prop.highlight}</p>
                    </div>

                    <div className="pt-2 grid grid-cols-2 gap-2">
                       <Button className="h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-widest shadow-lg">
                          View Details <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                       </Button>
                       <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" size="icon" className="h-10 w-full rounded-xl border-2 hover:bg-primary/5 group/icon">
                             <Phone className="w-4 h-4 text-slate-300 group-hover/icon:text-primary" />
                          </Button>
                          <Button variant="outline" size="icon" className="h-10 w-full rounded-xl border-2 hover:bg-primary/5 group/icon">
                             <MessageCircle className="w-4 h-4 text-slate-300 group-hover/icon:text-emerald-600" />
                          </Button>
                       </div>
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
