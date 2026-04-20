"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  Target
} from 'lucide-react';
import Link from 'next/link';

interface PropertyCardProps {
  property: {
    id: string;
    name: string;
    locality: string;
    city: string;
    postedBy: string;
    postedTime: string;
    price: string;
    type: string;
    roi?: string;
    risk: 'Low' | 'Medium' | 'High';
    developer: string;
    demand: 'High' | 'Trending' | 'New';
    verified: boolean;
  };
}

export default function PropertyCardLight({ property }: PropertyCardProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-emerald-500';
      case 'Medium': return 'bg-amber-500';
      case 'High': return 'bg-rose-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <Card className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-white ring-1 ring-slate-100 flex flex-col h-full border-t-4 border-primary">
      <CardContent className="p-8 space-y-6 flex-1 flex flex-col justify-between">
        {/* Header: Trust & Source */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {property.verified && (
                <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase tracking-tighter">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Verified Listing
                </Badge>
              )}
              <Badge variant="outline" className="text-[8px] font-black uppercase border-slate-200 text-slate-400">
                {property.demand}
              </Badge>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {property.postedBy} • <Clock className="w-2.5 h-2.5 inline mr-1" /> {property.postedTime}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-slate-100 transition-colors">
              <Heart className="w-4 h-4 text-slate-400" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-slate-100 transition-colors">
              <Share2 className="w-4 h-4 text-slate-400" />
            </Button>
          </div>
        </div>

        {/* Identity Section */}
        <div>
          <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight mb-1">
            {property.name}
          </h4>
          <p className="text-muted-foreground font-medium text-xs flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary" /> {property.locality}, {property.city}
          </p>
          <p className="text-[10px] font-black text-slate-500 uppercase mt-2 tracking-tighter flex items-center gap-1.5">
            <Target className="w-3 h-3" /> Developer: {property.developer}
          </p>
        </div>

        {/* Metrics Strip (Chips) - NO HEAVY MEDIA LOADED HERE */}
        <div className="flex flex-wrap gap-2 py-4 border-y border-slate-50">
          <Badge className="bg-primary/5 text-primary border-primary/20 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase">
            ₹ {property.price}
          </Badge>
          <Badge className="bg-slate-50 text-slate-700 border-slate-100 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase">
            {property.type}
          </Badge>
          {property.roi && (
            <Badge className="bg-accent/5 text-accent border-accent/20 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase">
              <TrendingUp className="w-3 h-3 mr-1" /> {property.roi} ROI
            </Badge>
          )}
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-xl border border-slate-100">
            <div className={`w-2 h-2 rounded-full ${getRiskColor(property.risk)}`} />
            <span className="text-[9px] font-black text-slate-600 uppercase">{property.risk} Risk</span>
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-4 mt-auto">
          <Link href={`/property/${property.id}`}>
            <Button className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-lg shadow-primary/10 transition-all hover:scale-[1.02] active:scale-95">
              View Full Specs <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
