"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Heart, 
  Share2,
  CheckCircle2,
  Sparkles,
  Zap,
  Target,
  Maximize2,
  UserCheck,
  Calendar,
  Layers
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: {
    id: string;
    name: string;
    config: string;
    priceRange: string;
    avgPrice: string;
    locality: string;
    city: string;
    possession: string;
    updated: string;
    postedBy: string;
    furnishing: string;
    type: string;
    risk: 'Low' | 'Medium' | 'High';
    isNew: boolean;
    isRera: boolean;
    isVerified: boolean;
    image: string;
  };
  onCompareToggle?: (id: string, checked: boolean) => void;
  isCompared?: boolean;
}

export default function PropertyCardPremium({ property, onCompareToggle, isCompared }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-emerald-500 bg-emerald-50';
      case 'Medium': return 'text-amber-500 bg-amber-50';
      case 'High': return 'text-rose-500 bg-rose-50';
      default: return 'text-slate-400 bg-slate-50';
    }
  };

  return (
    <Card className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white ring-1 ring-slate-100 flex flex-col h-full">
      {/* 🖼️ HEADER: IMAGE & TAGS */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image 
          src={property.image} 
          fill 
          alt={property.name} 
          className="object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Floating Tags */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 max-w-[80%]">
          {property.isNew && (
            <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase px-2 py-1 shadow-lg">
               New Launch
            </Badge>
          )}
          <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-black text-[8px] uppercase px-2 py-1 shadow-sm">
             Sale
          </Badge>
          {property.isRera && (
            <Badge className="bg-emerald-600 text-white border-none font-black text-[8px] uppercase px-2 py-1 shadow-lg">
               RERA
            </Badge>
          )}
        </div>

        {/* Risk Indicator */}
        <div className="absolute top-4 right-4">
           <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[8px] font-black uppercase shadow-lg backdrop-blur-md", getRiskColor(property.risk))}>
              <div className={cn("w-1.5 h-1.5 rounded-full", property.risk === 'Low' ? 'bg-emerald-500' : property.risk === 'Medium' ? 'bg-amber-500' : 'bg-rose-500')} />
              {property.risk} Risk
           </div>
        </div>

        {/* Action Layer (Hover) */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
           <div className="flex gap-2">
              <button 
                onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
                className={cn("w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20 transition-all", isLiked ? "bg-rose-500 text-white" : "bg-black/20 text-white hover:bg-black/40")}
              >
                 <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
              </button>
              <button className="w-10 h-10 rounded-xl bg-black/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/40 transition-all">
                 <Share2 className="w-5 h-5" />
              </button>
           </div>
           <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl border border-white/20">
              <Checkbox 
                id={`compare-${property.id}`} 
                checked={isCompared} 
                onCheckedChange={(c) => onCompareToggle?.(property.id, !!c)}
                className="w-4 h-4 rounded-md border-primary"
              />
              <Label htmlFor={`compare-${property.id}`} className="text-[9px] font-black uppercase tracking-widest text-slate-900 cursor-pointer">Compare</Label>
           </div>
        </div>
      </div>

      {/* 🏷️ PROPERTY INFO */}
      <CardContent className="p-6 space-y-5 flex-1 flex flex-col">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-4">
             <h4 className="text-xl font-black text-slate-900 leading-tight truncate">{property.name}</h4>
             {property.isVerified && <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />}
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
             <MapPin className="w-3 h-3" /> {property.locality}, {property.city}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-0.5">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Configuration</p>
              <p className="text-xs font-black text-slate-700">{property.config}</p>
           </div>
           <div className="space-y-0.5 text-right">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Avg. Price</p>
              <p className="text-xs font-black text-primary">{property.avgPrice}/sq.ft</p>
           </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Price Range</p>
           <p className="text-xl font-black text-slate-900 tracking-tighter">₹ {property.priceRange}</p>
        </div>

        {/* 📍 ADDITIONAL INFO */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-6 py-4 border-t border-slate-50">
           <div className="flex items-center gap-2">
              <Calendar className="w-3 h-3 text-primary opacity-40" />
              <div className="min-w-0">
                 <p className="text-[7px] font-black text-slate-400 uppercase">Possession</p>
                 <p className="text-[9px] font-bold text-slate-700 truncate">{property.possession}</p>
              </div>
           </div>
           <div className="flex items-center gap-2">
              <UserCheck className="w-3 h-3 text-primary opacity-40" />
              <div className="min-w-0">
                 <p className="text-[7px] font-black text-slate-400 uppercase">Posted By</p>
                 <p className="text-[9px] font-bold text-slate-700 truncate">{property.postedBy}</p>
              </div>
           </div>
           <div className="flex items-center gap-2">
              <Layers className="w-3 h-3 text-primary opacity-40" />
              <div className="min-w-0">
                 <p className="text-[7px] font-black text-slate-400 uppercase">Furnishing</p>
                 <p className="text-[9px] font-bold text-slate-700 truncate">{property.furnishing}</p>
              </div>
           </div>
           <div className="flex items-center gap-2">
              <Clock className="w-3 h-3 text-primary opacity-40" />
              <div className="min-w-0">
                 <p className="text-[7px] font-black text-slate-400 uppercase">Updated</p>
                 <p className="text-[9px] font-bold text-slate-700 truncate">{property.updated}</p>
              </div>
           </div>
        </div>

        {/* 🎯 CTA BUTTONS */}
        <div className="pt-2 mt-auto space-y-2">
           <Link href={`/property/${property.id}`} className="block">
              <Button className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[10px] tracking-[0.2em] shadow-xl">
                 View Details <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Button>
           </Link>
           <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="h-10 rounded-xl font-black uppercase text-[9px] tracking-widest border-2">Contact RM</Button>
              <Button variant="outline" className="h-10 rounded-xl font-black uppercase text-[9px] tracking-widest border-2">Arrange Tour</Button>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}
