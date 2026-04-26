
"use client";

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Search, 
  MapPin, 
  Plus, 
  Minus, 
  Bed, 
  Bath, 
  Maximize2, 
  ChevronDown, 
  X,
  Home,
  Building2,
  Sparkles,
  Map as MapIcon,
  Grid,
  Filter,
  Check,
  Brain,
  Loader2,
  ChevronLeft,
  MousePointer2,
  RotateCw
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api';
import PropertyCardPremium from '@/components/property/PropertyCardPremium';

const LIST_PROPERTIES = [
  {
    id: "P1",
    name: "Ishtika Anahata",
    config: "2 BHK Flat",
    priceRange: "91.36 L – 1 Cr",
    avgPrice: "7.85 K",
    locality: "Whitefield",
    city: "Bangalore",
    possession: "Mar 2028",
    updated: "3 days ago",
    postedBy: "Owner",
    furnishing: "Semi-Furnished",
    type: "Apartment",
    risk: "Low" as const,
    isNew: true,
    isRera: true,
    isVerified: true,
    image: "https://picsum.photos/seed/prop1/800/600"
  },
  {
    id: "P2",
    name: "Prestige Lakeside",
    config: "3 BHK Apartment",
    priceRange: "1.45 Cr – 1.85 Cr",
    avgPrice: "8.2 K",
    locality: "Varthur",
    city: "Bangalore",
    possession: "Ready to Move",
    updated: "1 day ago",
    postedBy: "Agent",
    furnishing: "Fully-Furnished",
    type: "Apartment",
    risk: "Medium" as const,
    isNew: false,
    isRera: true,
    isVerified: true,
    image: "https://picsum.photos/seed/prop2/800/600"
  },
  {
    id: "P3",
    name: "Sobha Dream Acres",
    config: "2 BHK Flat",
    priceRange: "85 L – 1.1 Cr",
    avgPrice: "6.9 K",
    locality: "Panathur",
    city: "Bangalore",
    possession: "June 2025",
    updated: "5 days ago",
    postedBy: "Builder",
    furnishing: "Unfurnished",
    type: "Apartment",
    risk: "Low" as const,
    isNew: true,
    isRera: true,
    isVerified: true,
    image: "https://picsum.photos/seed/prop3/800/600"
  }
];

const MAP_PROPERTIES = [
  { id: "P1", name: "Skyline Residency", price: "1.25 Cr", details: "3 BHK • 2 Bath • 1,650 sq.ft", lat: 12.9750, lng: 77.5890, image: "https://picsum.photos/seed/m1/400/300" },
  { id: "P2", name: "Lakeside Penthouse", price: "95 L", details: "2 BHK • 2 Bath • 1,100 sq.ft", lat: 12.9820, lng: 77.6050, image: "https://picsum.photos/seed/m2/400/300" },
  { id: "P3", name: "Indiranagar Villa", price: "2.1 Cr", details: "4 BHK • 4 Bath • 3,200 sq.ft", lat: 12.9650, lng: 77.6100, image: "https://picsum.photos/seed/m3/400/300" },
  { id: "P4", name: "Whitefield Hub", price: "1.8 Cr", details: "3 BHK • 3 Bath • 1,850 sq.ft", lat: 12.9900, lng: 77.5950, image: "https://picsum.photos/seed/m4/400/300" },
];

const mapContainerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 12.9716, lng: 77.5946 };

function SearchContent() {
  const searchParams = useSearchParams();
  const initialView = searchParams.get('view') === 'map' ? 'map' : 'list';
  
  const [viewMode, setViewMode] = useState<'list' | 'map'>(initialView);
  const [selectedPropId, setSelectedPropId] = useState<string | null>("P1");
  const [isSearching, setIsSearching] = useState(false);
  const [comparedProps, setComparedProps] = useState<string[]>([]);

  const { isLoaded } = useJsApiLoader({ id: 'google-map-script', googleMapsApiKey: '' });

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 800);
  };

  if (viewMode === 'map') {
    return (
      <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-white animate-in fade-in duration-500">
        {/* Left: Listings Pane */}
        <aside className="w-[450px] border-r flex flex-col bg-white shadow-xl z-10 shrink-0">
          <div className="p-8 border-b bg-slate-50/50 flex flex-col gap-4">
            <button onClick={() => setViewMode('list')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:opacity-70 transition-opacity">
              <ChevronLeft className="w-4 h-4" /> Close Map Search
            </button>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">Map Results</h2>
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input placeholder="Indiranagar, Bangalore" className="h-10 pl-9 rounded-xl border-slate-200 bg-white" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {LIST_PROPERTIES.map(prop => (
                <Card key={prop.id} className="overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer" onClick={() => setSelectedPropId(prop.id)}>
                   <div className="flex gap-4 p-4">
                      <div className="w-24 h-24 relative rounded-xl overflow-hidden shrink-0">
                         <Image src={prop.image} fill alt="Prop" className="object-cover" />
                      </div>
                      <div className="flex-1 space-y-1">
                         <h4 className="font-black text-sm text-slate-900">{prop.name}</h4>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prop.locality}</p>
                         <p className="text-lg font-black text-primary tracking-tight">₹ {prop.priceRange.split('–')[0]}</p>
                         <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase px-2">Verified</Badge>
                      </div>
                   </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </aside>

        {/* Right: Map with Tools */}
        <main className="flex-1 relative bg-slate-100">
          <div className="absolute top-6 left-6 z-40 flex items-center gap-3">
             <div className="bg-white/90 backdrop-blur-md px-6 h-12 rounded-2xl shadow-2xl flex items-center border border-white/20 ring-1 ring-slate-100">
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-900">GeoResults: {MAP_PROPERTIES.length} Listings</span>
             </div>
             <div className="flex gap-2">
                <Button variant="secondary" className="h-12 px-6 rounded-2xl shadow-2xl font-black text-[10px] uppercase tracking-widest gap-2 bg-white/90 backdrop-blur-md border border-white/20">
                   <MousePointer2 className="w-4 h-4 text-primary" /> Draw Area
                </Button>
                <Button variant="secondary" className="h-12 px-6 rounded-2xl shadow-2xl font-black text-[10px] uppercase tracking-widest gap-2 bg-white/90 backdrop-blur-md border border-white/20">
                   <RotateCw className="w-4 h-4 text-primary" /> Redo Search in Area
                </Button>
             </div>
          </div>

          <div className="w-full h-full bg-slate-200 flex items-center justify-center">
            {isLoaded ? (
              <GoogleMap mapContainerStyle={mapContainerStyle} center={defaultCenter} zoom={13} options={{ disableDefaultUI: true }}>
                {MAP_PROPERTIES.map(p => (
                  <OverlayView key={p.id} position={{ lat: p.lat, lng: p.lng }} mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}>
                    <button onClick={() => setSelectedPropId(p.id)} className={cn("group transform -translate-x-1/2 -translate-y-1/2 transition-all", selectedPropId === p.id ? "scale-110 z-50" : "z-40")}>
                      <div className={cn("h-10 px-4 rounded-full shadow-2xl border-2 flex items-center justify-center font-black text-xs", selectedPropId === p.id ? "bg-primary text-white border-white" : "bg-white text-primary border-slate-200")}>
                        ₹ {p.price}
                      </div>
                    </button>
                  </OverlayView>
                ))}
              </GoogleMap>
            ) : (
              <div className="flex flex-col items-center gap-3"><Loader2 className="w-10 h-10 animate-spin text-primary/20" /><p className="text-xs font-black uppercase text-slate-400">Loading Map Intelligence...</p></div>
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-[#F9FAFB]">
      <div className="container px-4 mx-auto py-12 max-w-7xl">
         <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <div className="space-y-2">
              <Badge variant="outline" className="text-primary font-black uppercase text-[10px] tracking-widest border-primary/20 bg-primary/5 px-4 py-1.5 rounded-full mb-4">Verified Marketplace</Badge>
              <h1 className="text-4xl font-black text-slate-900 font-headline uppercase tracking-tight">Search Results</h1>
              <p className="text-slate-500 font-medium">842 verified properties found in Bangalore.</p>
            </div>
            <div className="flex gap-4">
               <Button variant="outline" className="rounded-xl border-2 h-12 px-6 font-black uppercase text-[10px] tracking-widest gap-2" onClick={() => setViewMode('map')}><MapIcon className="w-4 h-4" /> Open Map View</Button>
            </div>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {LIST_PROPERTIES.map((prop) => (
              <PropertyCardPremium key={prop.id} property={prop} isCompared={comparedProps.includes(prop.id)} onCompareToggle={(id, c) => setComparedProps(p => c ? [...p, id] : p.filter(x => x !== id))} />
            ))}
         </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>}>
      <SearchContent />
    </Suspense>
  );
}
