
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Filter, Sparkles, SlidersHorizontal, Map, Grid, Home, Building2, TrendingUp, Heart } from 'lucide-react';
import Image from 'next/image';
import { naturalLanguagePropertySearch } from '@/ai/flows/natural-language-property-search';

export default function SearchPage() {
  const [view, setView] = useState<'list' | 'map'>('list');
  const [nlQuery, setNlQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [pins, setPins] = useState<{ top: string; left: string; price: number }[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Generate pin positions only on the client to avoid hydration mismatch
    const generatedPins = [1, 2, 3, 4, 5, 6, 7, 8].map(i => ({
      top: `${15 + Math.random() * 70}%`,
      left: `${15 + Math.random() * 70}%`,
      price: i + 2
    }));
    setPins(generatedPins);
  }, []);

  const handleAiSearch = async () => {
    if (!nlQuery) return;
    setIsAiLoading(true);
    try {
      const filters = await naturalLanguagePropertySearch({ query: nlQuery });
      console.log("Extracted filters:", filters);
      // In a real app, this would update the search result set
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-background flex flex-col">
      {/* Search Header */}
      <div className="bg-white border-b py-6 sticky top-[64px] z-40">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-accent w-5 h-5" />
              <Input 
                className="pl-12 h-12 bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-primary/20" 
                placeholder="Talk to PropVerse: '3BHK under 4Cr in Juhu'..." 
                value={nlQuery}
                onChange={(e) => setNlQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
              />
              <Button 
                variant="ghost" 
                size="sm" 
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 text-xs font-bold text-primary"
                onClick={handleAiSearch}
                disabled={isAiLoading}
              >
                {isAiLoading ? 'Parsing...' : 'Apply AI Filter'}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="h-12 gap-2">
                <Filter className="w-4 h-4" /> Filters
              </Button>
              <div className="bg-slate-100 p-1 rounded-lg flex">
                <Button 
                  variant={view === 'list' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-10 px-4 ${view === 'list' ? 'bg-white shadow-sm' : ''}`}
                  onClick={() => setView('list')}
                >
                  <Grid className="w-4 h-4 mr-2" /> List
                </Button>
                <Button 
                  variant={view === 'map' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-10 px-4 ${view === 'map' ? 'bg-white shadow-sm' : ''}`}
                  onClick={() => setView('map')}
                >
                  <Map className="w-4 h-4 mr-2" /> Map
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Results Area */}
        <div className={`flex-1 overflow-y-auto p-6 ${view === 'map' ? 'hidden md:block md:max-w-xl lg:max-w-2xl' : ''}`}>
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold font-headline">842 Properties Found in Mumbai</h2>
              <SelectSort />
            </div>

            <div className="space-y-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row h-auto sm:h-64">
                  <div className="relative w-full sm:w-80 h-48 sm:h-auto overflow-hidden shrink-0">
                    <Image 
                      src={`https://picsum.photos/seed/list${i}/800/600`} 
                      alt="Property" 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-4">
                      <Badge className="bg-accent text-white border-none text-[10px] py-1 px-2 uppercase font-bold">
                        <Sparkles className="w-3 h-3 mr-1" /> 92% Lifestyle Match
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider">
                          <Building2 className="w-3 h-3" /> New Launch • RERA Approved
                        </div>
                        <div className="text-2xl font-bold text-primary">₹ {3.2 + i * 0.4} Cr</div>
                      </div>
                      <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">Kalpataru Radiance Tower B</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5 mb-4">
                        <MapPin className="w-3.5 h-3.5" /> Goregaon West, Mumbai
                      </p>
                      
                      <div className="flex items-center gap-6 text-sm text-slate-600">
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">BHK</span>
                          <span className="font-bold">3 BHK</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Area</span>
                          <span className="font-bold">{1200 + i * 150} sq.ft</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Possession</span>
                          <span className="font-bold">Dec 2025</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t mt-4">
                      <div className="flex items-center gap-2">
                        <Image src="https://picsum.photos/seed/agent/100/100" width={32} height={32} className="rounded-full" alt="Agent" />
                        <div className="text-xs">
                          <p className="font-bold">Siddharth M.</p>
                          <p className="text-muted-foreground">Premium Agent</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Contact</Button>
                        <Button size="sm">Details</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Map Area */}
        <div className={`flex-1 relative bg-slate-200 ${view === 'list' ? 'hidden' : 'block'}`}>
          <div className="absolute inset-0 flex items-center justify-center text-slate-400">
             {/* Mock Map View */}
             <div className="relative w-full h-full bg-[#EBF1F6]">
                <Image 
                  src="https://picsum.photos/seed/mapview/1200/800" 
                  alt="Map Placeholder" 
                  fill 
                  className="object-cover opacity-60 grayscale"
                />
                {/* Pins with stable positions generated on client */}
                {mounted && pins.map((pin, i) => (
                  <div 
                    key={i}
                    className="absolute bg-white px-3 py-1.5 rounded-full shadow-lg border-2 border-primary text-primary font-bold text-sm cursor-pointer hover:scale-110 transition-transform"
                    style={{ 
                      top: pin.top, 
                      left: pin.left 
                    }}
                  >
                    ₹{pin.price}Cr
                  </div>
                ))}
                
                <div className="absolute top-6 left-6 z-10 space-y-2">
                   <Button className="bg-white text-foreground hover:bg-slate-50 shadow-md border gap-2">
                     <TrendingUp className="w-4 h-4 text-primary" /> Show Heatmap
                   </Button>
                </div>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
                   <Button className="bg-white text-foreground hover:bg-slate-50 shadow-xl border rounded-full px-6 py-2 gap-2">
                     <SlidersHorizontal className="w-4 h-4" /> Draw Polygon Search
                   </Button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectSort() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">Sort by:</span>
      <select className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer">
        <option>AI Lifestyle Match</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
        <option>Most Recent</option>
      </select>
    </div>
  );
}
