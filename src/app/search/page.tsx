
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Filter, 
  Sparkles, 
  SlidersHorizontal, 
  Map, 
  Grid, 
  Building2, 
  TrendingUp, 
  Heart,
  ShieldCheck,
  AlertTriangle,
  School,
  Train,
  Wind
} from 'lucide-react';
import Image from 'next/image';
import { naturalLanguagePropertySearch } from '@/ai/flows/natural-language-property-search';

export default function SearchPage() {
  const [view, setView] = useState<'list' | 'map'>('list');
  const [nlQuery, setNlQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pins, setPins] = useState<{top: string, left: string, price: string}[]>([]);

  useEffect(() => {
    setMounted(true);
    // Generate pins only on the client to avoid hydration mismatch
    const generatedPins = [1, 2, 3, 4, 5, 6, 7, 8].map(i => ({
      top: `${15 + Math.random() * 70}%`,
      left: `${15 + Math.random() * 70}%`,
      price: (i + 2).toFixed(1)
    }));
    setPins(generatedPins);
  }, []);

  const handleAiSearch = async () => {
    if (!nlQuery) return;
    setIsAiLoading(true);
    try {
      const filters = await naturalLanguagePropertySearch({ query: nlQuery });
      console.log("Extracted filters:", filters);
    } finally {
      setIsAiLoading(false);
    }
  };

  if (!mounted) {
    return null; // Prevent initial flash or mismatch during hydration
  }

  return (
    <div className="pt-24 min-h-screen bg-background flex flex-col">
      {/* Dynamic Filter Header */}
      <div className="bg-white border-b py-6 sticky top-[64px] z-40 shadow-sm">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Sparkles className="absolute left-5 top-1/2 -translate-y-1/2 text-accent w-6 h-6" />
              <Input 
                className="pl-14 h-14 bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-primary/10 text-lg rounded-2xl" 
                placeholder="Talk to PropVerse: '3BHK under 4Cr in Juhu'..." 
                value={nlQuery}
                onChange={(e) => setNlQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
              />
              <Button 
                variant="ghost" 
                size="sm" 
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 text-sm font-bold text-primary hover:bg-primary/5"
                onClick={handleAiSearch}
                disabled={isAiLoading}
              >
                {isAiLoading ? 'Analyzing...' : 'Apply AI Filter'}
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="h-14 gap-2 rounded-2xl border-2 px-6 font-bold">
                <Filter className="w-5 h-5" /> Filters
              </Button>
              <div className="bg-slate-100 p-1.5 rounded-2xl flex border-2 border-slate-100">
                <Button 
                  variant={view === 'list' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-11 px-6 rounded-xl font-bold ${view === 'list' ? 'bg-white shadow-md' : ''}`}
                  onClick={() => setView('list')}
                >
                  <Grid className="w-5 h-5 mr-2" /> List
                </Button>
                <Button 
                  variant={view === 'map' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-11 px-6 rounded-xl font-bold ${view === 'map' ? 'bg-white shadow-md' : ''}`}
                  onClick={() => setView('map')}
                >
                  <Map className="w-5 h-5 mr-2" /> Map
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Filter Badges */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            <Badge className="bg-green-50 text-green-700 border-green-100 px-4 py-2 rounded-full cursor-pointer hover:bg-green-100">
               <ShieldCheck className="w-3.5 h-3.5 mr-2" /> 100% Verified
            </Badge>
            <Badge variant="outline" className="px-4 py-2 rounded-full cursor-pointer bg-blue-50/30">
               <TrendingUp className="w-3.5 h-3.5 mr-2" /> High Appreciation
            </Badge>
            <Badge variant="outline" className="px-4 py-2 rounded-full cursor-pointer bg-purple-50/30">
               <Train className="w-3.5 h-3.5 mr-2" /> Near Metro
            </Badge>
            <Badge variant="outline" className="px-4 py-2 rounded-full cursor-pointer bg-orange-50/30">
               <Wind className="w-3.5 h-3.5 mr-2" /> Vastu Compliant
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className={`flex-1 overflow-y-auto p-6 ${view === 'map' ? 'hidden md:block md:max-w-xl lg:max-w-2xl' : ''}`}>
          <div className="container mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold font-headline">842 Verified Properties</h2>
                <p className="text-muted-foreground text-sm">Showing top matches for your profile in Mumbai</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-muted-foreground whitespace-nowrap">Sort by:</span>
                <select className="bg-slate-50 border-none rounded-xl px-4 py-2 text-sm font-bold focus:outline-none cursor-pointer">
                  <option>AI Lifestyle Match</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </div>
            </div>

            <div className="space-y-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col sm:flex-row h-auto sm:h-72 rounded-3xl">
                  <div className="relative w-full sm:w-80 h-56 sm:h-auto overflow-hidden shrink-0">
                    <Image 
                      src={`https://picsum.photos/seed/list${i}/800/600`} 
                      alt="Property" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <button className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-lg group/heart">
                      <Heart className="w-6 h-6 group-hover/heart:fill-red-500" />
                    </button>
                    <div className="absolute bottom-5 left-5">
                      <Badge className="bg-primary text-white border-none text-xs py-1.5 px-4 rounded-full font-bold shadow-lg">
                        <Sparkles className="w-3.5 h-3.5 mr-2" /> {90 + i}% Match
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest">
                            <ShieldCheck className="w-3.5 h-3.5" /> Verified by Navneet Group
                          </div>
                          <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Kalpataru Radiance Tower {String.fromCharCode(64 + i)}</h3>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-black text-primary">₹ {(3.2 + i * 0.45).toFixed(2)} Cr</div>
                          <div className="text-[10px] text-muted-foreground uppercase font-bold">₹ 18,400/sq.ft</div>
                        </div>
                      </div>
                      
                      <p className="text-base text-muted-foreground flex items-center gap-2 mb-6">
                        <MapPin className="w-4 h-4 text-primary" /> Goregaon West, Mumbai
                      </p>
                      
                      <div className="grid grid-cols-3 gap-6 text-sm">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Configuration</span>
                          <span className="font-bold text-lg">3 BHK</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Total Area</span>
                          <span className="font-bold text-lg">{1150 + i * 140} sq.ft</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Possession</span>
                          <span className="font-bold text-lg">Dec 2025</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-6 border-t mt-6">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-orange-50 text-orange-700 border-orange-100 flex items-center gap-1.5 px-3 py-1">
                          <AlertTriangle className="w-3 h-3" /> Risk Score: {10 + i}%
                        </Badge>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold">
                           <School className="w-3.5 h-3.5" /> 3 Schools nearby
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl px-6 font-bold h-11">Shortlist</Button>
                        <Button className="rounded-xl px-8 font-bold h-11 shadow-lg shadow-primary/20">View Details</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className={`flex-1 relative bg-slate-100 ${view === 'list' ? 'hidden' : 'block'}`}>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="relative w-full h-full bg-[#EBF1F6]">
                <Image 
                  src="https://picsum.photos/seed/mapview/1600/1200" 
                  alt="Map Placeholder" 
                  fill 
                  className="object-cover opacity-70 grayscale-[30%]"
                />
                {pins.map((pin, i) => (
                  <div 
                    key={i}
                    className="absolute bg-white px-4 py-2 rounded-full shadow-2xl border-2 border-primary text-primary font-black text-sm cursor-pointer hover:scale-125 transition-all hover:z-50 group"
                    style={{ top: pin.top, left: pin.left }}
                  >
                    ₹{pin.price}Cr
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                       94% Match
                    </div>
                  </div>
                ))}
                
                <div className="absolute top-8 left-8 z-10 space-y-3">
                   <Button className="bg-white text-foreground hover:bg-slate-50 shadow-xl border-2 rounded-2xl h-12 gap-3 px-6 font-bold">
                     <TrendingUp className="w-5 h-5 text-primary" /> Area Heatmap
                   </Button>
                   <Button className="bg-white text-foreground hover:bg-slate-50 shadow-xl border-2 rounded-2xl h-12 gap-3 px-6 font-bold block">
                     <School className="w-5 h-5 text-primary" /> Amenities Map
                   </Button>
                </div>
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
                   <Button className="bg-primary text-white shadow-2xl rounded-full h-14 px-10 gap-3 font-bold border-4 border-white">
                     <SlidersHorizontal className="w-5 h-5" /> Draw Polygon Search
                   </Button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
