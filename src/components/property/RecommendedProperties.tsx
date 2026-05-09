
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
      'https://picsum.photos/seed/rec1_1/800/600',
      'https://picsum.photos/seed/rec1_2/800/600',
      'https://picsum.photos/seed/rec1_3/800/600',
      'https://picsum.photos/seed/rec1_4/800/600'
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
      'https://picsum.photos/seed/rec2_1/800/600',
      'https://picsum.photos/seed/rec2_2/800/600',
      'https://picsum.photos/seed/rec2_3/800/600',
      'https://picsum.photos/seed/rec2_4/800/600'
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
      'https://picsum.photos/seed/rec3_1/800/600',
      'https://picsum.photos/seed/rec3_2/800/600',
      'https://picsum.photos/seed/rec3_3/800/600',
      'https://picsum.photos/seed/rec3_4/800/600'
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
      'https://picsum.photos/seed/rec4_1/800/600',
      'https://picsum.photos/seed/rec4_2/800/600',
      'https://picsum.photos/seed/rec4_3/800/600',
      'https://picsum.photos/seed/rec4_4/800/600'
    ],
    why: 'Located in your preferred tech-hub. High rental yield area.',
    amenities: ['parking', 'gym', 'metro']
  },
  {
    id: 'rec5',
    name: 'Oberoi Sky City',
    builder: 'Oberoi Realty',
    location: 'Borivali East, Mumbai',
    price: '₹ 3.2 Cr',
    bhk: '3 BHK',
    area: '1350 sq.ft',
    match: 87,
    tag: 'Recommended',
    tagColor: 'bg-primary',
    images: [
      'https://picsum.photos/seed/rec5_1/800/600',
      'https://picsum.photos/seed/rec5_2/800/600',
      'https://picsum.photos/seed/rec5_3/800/600',
      'https://picsum.photos/seed/rec5_4/800/600'
    ],
    why: 'Best construction quality in the region with 270-degree park views.',
    amenities: ['parking', 'pool', 'gym', 'metro']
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
    <Carousel setApi={setApi} className="w-full h-full" opts={{ loop: true }}>
      <CarouselContent className="h-full ml-0">
        {images.map((img, idx) => (
          <CarouselItem key={idx} className="relative h-full w-full pl-0">
            <div className="relative w-full h-full">
              <Image 
                src={img} 
                fill 
                alt={`${propertyName} - ${idx + 1}`} 
                className="object-cover" 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      
      {/* Custom Inner Nav */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 opacity-0 group-hover/img-carousel:opacity-100 transition-opacity z-10 pointer-events-none">
         <CarouselPrevious className="relative left-0 h-7 w-7 rounded-full border-none bg-black/40 text-white hover:bg-black/60 pointer-events-auto" />
         <CarouselNext className="relative right-0 h-7 w-7 rounded-full border-none bg-black/40 text-white hover:bg-black/60 pointer-events-auto" />
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "w-1.5 h-1.5 rounded-full transition-all duration-300",
              current === i ? "bg-white w-4" : "bg-white/40"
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
    <section className="space-y-10 py-12">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">Recommended Properties</h2>
          </div>
          <p className="text-slate-500 font-medium max-w-2xl leading-relaxed">
            Handpicked properties based on trending searches, buyer preferences, and premium locations.
          </p>
        </div>
        <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest text-primary hover:bg-primary/5 gap-2 group">
          View All Recommendations <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      {/* FILTER CHIPS */}
      <div className="flex flex-wrap gap-2">
        {FILTER_CHIPS.map(chip => (
          <button
            key={chip}
            onClick={() => setActiveFilter(activeFilter === chip ? null : chip)}
            className={cn(
              "px-5 h-9 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border shadow-sm",
              activeFilter === chip ? "bg-slate-900 text-white border-slate-900 shadow-xl" : "bg-white text-slate-400 border-slate-100 hover:border-primary/20 hover:text-slate-900"
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* MAIN CAROUSEL */}
      <div className="relative group/carousel">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-6">
            {RECOMMENDATIONS.map((prop) => (
              <CarouselItem key={prop.id} className="pl-6 md:basis-1/2 lg:basis-1/4">
                <Card className="group/card border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden flex flex-col h-full">
                  
                  {/* 🖼️ IMAGE SECTION WITH INNER SLIDER */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden group/img-carousel">
                    <PropertyImageSlider images={prop.images} propertyName={prop.name} />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none z-[5]" />
                    
                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex gap-2 z-20">
                      <Badge className={cn("border-none text-white font-black text-[8px] uppercase px-2 py-0.5 shadow-lg", prop.tagColor)}>
                        {prop.tag === 'Trending' && <Flame className="w-2.5 h-2.5 mr-1 fill-current" />}
                        {prop.tag}
                      </Badge>
                      <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-black text-[8px] uppercase px-2 py-0.5 shadow-sm">
                        Sale
                      </Badge>
                    </div>

                    {/* Match Score */}
                    <div className="absolute top-4 right-4 z-20">
                      <div className="flex flex-col items-end gap-1.5">
                        <Badge className="bg-primary text-white border-none font-black text-[10px] px-2.5 py-1 shadow-xl">
                          {prop.match}% Match
                        </Badge>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition-all">
                                <Info className="w-3 h-3" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[200px] p-3 rounded-2xl bg-slate-900 text-white border-none shadow-3xl">
                              <p className="text-[10px] font-black uppercase text-primary mb-1">Why Recommended?</p>
                              <p className="text-[10px] leading-relaxed opacity-80 italic">"{prop.why}"</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>

                    {/* Save Button */}
                    <button 
                      onClick={() => toggleSave(prop.id)}
                      className={cn(
                        "absolute bottom-4 right-4 w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 transition-all z-20",
                        savedIds.includes(prop.id) ? "bg-rose-500 text-white border-rose-500 shadow-xl" : "bg-black/20 text-white hover:bg-black/40"
                      )}
                    >
                      <Heart className={cn("w-5 h-5", savedIds.includes(prop.id) && "fill-current")} />
                    </button>
                  </div>

                  {/* CONTENT SECTION */}
                  <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="text-lg font-black text-slate-900 leading-tight group-hover/card:text-primary transition-colors truncate">{prop.name}</h4>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-primary" /> {prop.location}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-50">
                      <div className="space-y-0.5">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Configuration</p>
                        <p className="text-xs font-black text-slate-700">{prop.bhk} • {prop.area}</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Starting Price</p>
                        <p className="text-sm font-black text-primary tracking-tight">{prop.price}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                       <p className="text-[9px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-primary" /> {prop.builder}
                       </p>
                       <div className="flex gap-2">
                          {prop.amenities.includes('parking') && <Car className="w-3.5 h-3.5 text-slate-300" title="Parking" />}
                          {prop.amenities.includes('pool') && <Waves className="w-3.5 h-3.5 text-slate-300" title="Pool" />}
                          {prop.amenities.includes('gym') && <Dumbbell className="w-3.5 h-3.5 text-slate-300" title="Gym" />}
                          {prop.amenities.includes('metro') && <Train className="w-3.5 h-3.5 text-slate-300" title="Metro Nearby" />}
                       </div>
                    </div>

                    <div className="pt-2">
                      <Link href={`/property/${prop.id}`} className="block">
                        <Button className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[9px] tracking-[0.2em] shadow-xl transition-all">
                          View Details <ArrowRight className="w-3.5 h-3.5 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden lg:block">
            <CarouselPrevious className="-left-12 h-12 w-12 rounded-2xl border-none bg-white shadow-2xl text-slate-400 hover:text-primary transition-all" />
            <CarouselNext className="-right-12 h-12 w-12 rounded-2xl border-none bg-white shadow-2xl text-slate-400 hover:text-primary transition-all" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
