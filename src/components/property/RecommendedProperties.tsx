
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
  CarouselPrevious,
  type CarouselApi
} from '@/components/ui/carousel';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { 
  Heart, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  Flame, 
  Info,
  Car,
  Waves,
  Dumbbell,
  Train,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';
import { cn } from '@/lib/utils';

const RECOMMENDATIONS = [
  {
    id: 'rec1',
    name: 'Piramal Aranya',
    builder: 'Piramal Realty',
    location: 'Byculla, Mumbai',
    price: '₹ 5.8 Cr',
    bhk: '3 BHK',
    area: '1650 sq.ft',
    match: 98,
    tag: 'Recommended',
    tagColor: 'bg-primary',
    images: [
      'https://picsum.photos/seed/rp1_1/800/600',
      'https://picsum.photos/seed/rp1_2/800/600',
      'https://picsum.photos/seed/rp1_3/800/600',
      'https://picsum.photos/seed/rp1_4/800/600'
    ],
    why: 'Matches your interest in sea-view properties with high appreciation potential.',
    amenities: ['parking', 'pool', 'gym', 'metro']
  },
  {
    id: 'rec2',
    name: 'Lodha Park - World One',
    builder: 'Lodha Group',
    location: 'Worli, Mumbai',
    price: '₹ 12.5 Cr',
    bhk: '4 BHK',
    area: '2400 sq.ft',
    match: 94,
    tag: 'Trending',
    tagColor: 'bg-orange-500',
    images: [
      'https://picsum.photos/seed/rp2_1/800/600',
      'https://picsum.photos/seed/rp2_2/800/600',
      'https://picsum.photos/seed/rp2_3/800/600',
      'https://picsum.photos/seed/rp2_4/800/600'
    ],
    why: 'Top trending project in South Mumbai with exclusive developer benefits.',
    amenities: ['parking', 'pool', 'gym']
  },
  {
    id: 'rec3',
    name: 'Godrej Woods',
    builder: 'Godrej Properties',
    location: 'Sector 43, Noida',
    price: '₹ 2.1 Cr',
    bhk: '3 BHK',
    area: '1450 sq.ft',
    match: 92,
    tag: 'Hot Deal',
    tagColor: 'bg-rose-500',
    images: [
      'https://picsum.photos/seed/rp3_1/800/600',
      'https://picsum.photos/seed/rp3_2/800/600',
      'https://picsum.photos/seed/rp3_3/800/600',
      'https://picsum.photos/seed/rp3_4/800/600'
    ],
    why: 'Price dropped by 8% recently. Best-in-class green community.',
    amenities: ['parking', 'pool', 'metro']
  },
  {
    id: 'rec4',
    name: 'Prestige Lakeside Habitat',
    builder: 'Prestige Group',
    location: 'Whitefield, Bangalore',
    price: '₹ 1.8 Cr',
    bhk: '2 BHK',
    area: '1200 sq.ft',
    match: 89,
    tag: 'Verified',
    tagColor: 'bg-emerald-600',
    images: [
      'https://picsum.photos/seed/rp4_1/800/600',
      'https://picsum.photos/seed/rp4_2/800/600',
      'https://picsum.photos/seed/rp4_3/800/600',
      'https://picsum.photos/seed/rp4_4/800/600'
    ],
    why: 'Located in your preferred tech-hub. High rental yield area.',
    amenities: ['parking', 'gym', 'metro']
  }
];

const FILTER_CHIPS = ["Budget", "Ready to Move", "Luxury", "Verified", "Near Metro", "New Launch"];

function PropertyImageSlider({ images, propertyName }: { images: string[], propertyName: string }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <Carousel setApi={setApi} className="w-full h-full group/inner-slider" opts={{ loop: true }}>
      <CarouselContent className="h-full ml-0">
        {images.map((img, idx) => (
          <CarouselItem key={idx} className="relative h-full w-full pl-0 min-h-full">
            <div className="relative w-full h-full bg-slate-200">
              <Image 
                src={img} 
                fill 
                alt={`${propertyName} - ${idx + 1}`} 
                className="object-cover" 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={idx === 0}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 opacity-0 group-hover/inner-slider:opacity-100 transition-opacity z-30 pointer-events-none">
         <CarouselPrevious className="relative left-0 h-6 w-6 rounded-full border-none bg-black/40 text-white hover:bg-black/60 pointer-events-auto" />
         <CarouselNext className="relative right-0 h-6 w-6 rounded-full border-none bg-black/40 text-white hover:bg-black/60 pointer-events-auto" />
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-30">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "w-1 h-1 rounded-full transition-all duration-300",
              current === i ? "bg-white w-3" : "bg-white/40"
            )}
          />
        ))}
      </div>
    </Carousel>
  );
}

export default function RecommendedProperties() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const toggleSave = (id: string) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <section className="space-y-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">Recommended Properties</h2>
          </div>
          <p className="text-slate-500 font-medium text-sm max-w-2xl leading-relaxed">
            Handpicked properties based on trending searches, buyer preferences, and premium locations.
          </p>
        </div>
        <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest text-primary hover:bg-primary/5 gap-2 group">
          View All <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTER_CHIPS.map(chip => (
          <button
            key={chip}
            onClick={() => setActiveFilter(activeFilter === chip ? null : chip)}
            className={cn(
              "px-4 h-8 rounded-full text-[9px] font-black uppercase tracking-widest transition-all border shadow-sm",
              activeFilter === chip ? "bg-slate-900 text-white border-slate-900 shadow-xl" : "bg-white text-slate-400 border-slate-100 hover:border-primary/20"
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="relative px-2">
        <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
          <CarouselContent className="-ml-4">
            {RECOMMENDATIONS.map((prop) => (
              <CarouselItem key={prop.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="group/card border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white ring-1 ring-slate-100 overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
                    <PropertyImageSlider images={prop.images} propertyName={prop.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none z-10" />
                    <div className="absolute top-3 left-3 flex gap-1.5 z-20">
                      <Badge className={cn("border-none text-white font-black text-[7px] uppercase px-2 py-0.5 shadow-lg", prop.tagColor)}>
                        {prop.tag}
                      </Badge>
                      <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-black text-[7px] uppercase px-2 py-0.5 shadow-sm">
                        Sale
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3 z-20">
                      <div className="flex flex-col items-end gap-1">
                        <Badge className="bg-primary text-white border-none font-black text-[9px] px-2 py-0.5 shadow-xl">
                          {prop.match}% Match
                        </Badge>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleSave(prop.id)}
                      className={cn(
                        "absolute bottom-3 right-3 w-9 h-9 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 transition-all z-20",
                        savedIds.includes(prop.id) ? "bg-rose-500 text-white border-rose-500" : "bg-black/20 text-white hover:bg-black/40"
                      )}
                    >
                      <Heart className={cn("w-4 h-4", savedIds.includes(prop.id) && "fill-current")} />
                    </button>
                  </div>
                  <CardContent className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-base font-black text-slate-900 truncate">{prop.name}</h4>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      </div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" /> {prop.location}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-50">
                      <div className="space-y-0.5">
                        <p className="text-[7px] font-black text-slate-400 uppercase">Config</p>
                        <p className="text-[10px] font-black text-slate-700">{prop.bhk} • {prop.area}</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <p className="text-[7px] font-black text-slate-400 uppercase">Starts From</p>
                        <p className="text-xs font-black text-primary">{prop.price}</p>
                      </div>
                    </div>
                    <div className="pt-1">
                      <Link href={`/property/${prop.id}`} className="block">
                        <Button className="w-full h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[8px] tracking-widest shadow-lg">
                          View Details <ArrowRight className="w-3 h-3 ml-1.5" />
                        </Button>
                      </Link>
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
