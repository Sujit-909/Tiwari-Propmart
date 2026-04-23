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
  Loader2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api';

// Mock Data for Map Results with Bangalore Coordinates
const MAP_PROPERTIES = [
  {
    id: "P1",
    name: "Skyline Residency",
    price: "1.25 Cr",
    details: "3 BHK • 2 Bathrooms • 1,650 sq. ft.",
    lat: 12.9750,
    lng: 77.5890,
    image: "https://picsum.photos/seed/m1/400/300"
  },
  { 
    id: "P2", 
    name: "Lakeside Penthouse",
    price: "95 L", 
    details: "2 BHK • 2 Bathrooms • 1,100 sq. ft.",
    lat: 12.9820, 
    lng: 77.6050, 
    image: "https://picsum.photos/seed/m2/400/300" 
  },
  { 
    id: "P3", 
    name: "Indiranagar Villa",
    price: "2.1 Cr", 
    details: "4 BHK • 4 Bathrooms • 3,200 sq. ft.",
    lat: 12.9650, 
    lng: 77.6100, 
    image: "https://picsum.photos/seed/m3/400/300" 
  },
  { 
    id: "P4", 
    name: "Whitefield Hub",
    price: "1.8 Cr", 
    details: "3 BHK • 3 Bathrooms • 1,850 sq. ft.",
    lat: 12.9900, 
    lng: 77.5950, 
    image: "https://picsum.photos/seed/m4/400/300" 
  },
];

const mapContainerStyle = {
  width: '100%',
  height: '100%'
};

const defaultCenter = {
  lat: 12.9716,
  lng: 77.5946
};

function SearchContent() {
  const searchParams = useSearchParams();
  const initialView = searchParams.get('view') === 'map' ? 'map' : 'list';
  
  const [viewMode, setViewMode] = useState<'list' | 'map'>(initialView);
  const [budget, setBudget] = useState([40, 250]); // 40L to 2.5Cr
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [selectedTypes, setSelectedType] = useState<string[]>(['Apartment']);
  const [selectedPropId, setSelectedPropId] = useState<string | null>("P1");
  const [isSearching, setIsSearching] = useState(false);

  // Load Google Maps API
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '' // Ensure this is in your .env
  });

  const toggleType = (type: string) => {
    setSelectedType(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const formatPrice = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSelectedPropId("P1");
    }, 800);
  };

  if (viewMode === 'map') {
    return (
      <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-white animate-in fade-in duration-500">
        {/* LEFT SECTION: CRITERIA PANEL */}
        <aside className="w-[380px] border-r flex flex-col bg-white shadow-xl z-10 shrink-0">
          <div className="p-8 border-b bg-slate-50/50">
            <h2 className="text-2xl font-black font-headline tracking-tight text-slate-900 mb-1">GeoLiving</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-0.5">Matching Engine Active</p>
          </div>

          <ScrollArea className="flex-1 p-8">
            <div className="space-y-10">
              {/* Location */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Location</Label>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <Input placeholder="Indiranagar, Bangalore" className="h-12 pl-10 rounded-xl border-slate-200 bg-slate-50 focus:bg-white transition-all shadow-inner font-medium" />
                </div>
              </div>

              {/* Property Type */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Property Type</Label>
                <div className="flex flex-wrap gap-2">
                  {['Apartment', 'Villa', 'Independent House'].map(t => (
                    <button
                      key={t}
                      onClick={() => toggleType(t)}
                      className={cn(
                        "px-4 h-9 rounded-xl text-[10px] font-black uppercase tracking-tight transition-all border shadow-sm",
                        selectedTypes.includes(t) ? "bg-primary text-white border-primary" : "bg-white text-slate-500 border-slate-100 hover:bg-slate-50"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Price Range</Label>
                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[9px] px-2 py-0.5">
                    {formatPrice(budget[0])} – {formatPrice(budget[1])}
                  </Badge>
                </div>
                <div className="px-1 space-y-4">
                  <Slider value={budget} onValueChange={setBudget} min={10} max={500} step={5} />
                  <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
                    <span>₹10L</span>
                    <span>₹5Cr</span>
                  </div>
                </div>
              </div>

              {/* Bedrooms */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Bedrooms</Label>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border shadow-inner">
                  <span className="font-black text-slate-900">{bedrooms}+ BHK</span>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setBedrooms(Math.max(1, bedrooms - 1))} className="w-8 h-8 rounded-lg bg-white border shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Minus className="w-4 h-4" /></button>
                    <button onClick={() => setBedrooms(bedrooms + 1)} className="w-8 h-8 rounded-lg bg-white border shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>

              {/* Bathrooms */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Bathrooms</Label>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border shadow-inner">
                  <span className="font-black text-slate-900">{bathrooms}+ Units</span>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setBathrooms(Math.max(1, bathrooms - 1))} className="w-8 h-8 rounded-lg bg-white border shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Minus className="w-4 h-4" /></button>
                    <button onClick={() => setBathrooms(bathrooms + 1)} className="w-8 h-8 rounded-lg bg-white border shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>

              {/* Home Size */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Home Size (Sq.ft)</Label>
                <Select defaultValue="1500">
                  <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-bold shadow-inner">
                    <SelectValue placeholder="Select Area" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-2xl">
                    <SelectItem value="500">Under 500 sq.ft</SelectItem>
                    <SelectItem value="1000">500 - 1000 sq.ft</SelectItem>
                    <SelectItem value="1500">1000 - 2000 sq.ft</SelectItem>
                    <SelectItem value="2500">2000+ sq.ft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>

          <div className="p-8 bg-slate-50 border-t">
            <Button 
              className="w-full h-16 rounded-[1.5rem] bg-primary hover:bg-primary/90 text-white font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-95 transition-all"
              onClick={handleSearch}
              disabled={isSearching}
            >
              {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "SEARCH"}
            </Button>
          </div>
        </aside>

        {/* RIGHT SECTION: INTERACTIVE GOOGLE MAP */}
        <main className="flex-1 relative bg-slate-100">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={defaultCenter}
              zoom={13}
              options={{
                disableDefaultUI: true,
                zoomControl: false,
                styles: [
                  {
                    "featureType": "all",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#7c93a3" }, { "lightness": "-10" }]
                  },
                  {
                    "featureType": "water",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#c9d2d4" }]
                  },
                  {
                    "featureType": "landscape",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#f5f5f5" }]
                  }
                ]
              }}
            >
              {/* Markers using OverlayView for custom circular styling */}
              {MAP_PROPERTIES.map((p) => (
                <OverlayView
                  key={p.id}
                  position={{ lat: p.lat, lng: p.lng }}
                  mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                >
                  <button
                    onClick={() => setSelectedPropId(p.id)}
                    className={cn(
                      "group flex items-center justify-center transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2",
                      selectedPropId === p.id ? "scale-110 z-50" : "hover:scale-105 z-40"
                    )}
                  >
                    <div className={cn(
                      "h-10 px-4 rounded-full shadow-2xl border-2 flex items-center justify-center transition-all font-black text-xs",
                      selectedPropId === p.id 
                        ? "bg-primary border-white text-white" 
                        : "bg-white border-slate-200 text-primary hover:border-primary"
                    )}>
                      ₹ {p.price}
                    </div>
                    {/* Circle Pointer */}
                    <div className={cn(
                      "absolute -bottom-1.5 w-3 h-3 rounded-full border-2 transform rotate-45",
                      selectedPropId === p.id ? "bg-primary border-white" : "bg-white border-slate-200"
                    )} />
                  </button>
                </OverlayView>
              ))}
            </GoogleMap>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-slate-50">
               <Loader2 className="w-10 h-10 animate-spin text-primary/20" />
               <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Initializing Map Intelligence...</p>
            </div>
          )}

          {/* Floating Info Card */}
          {selectedPropId && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 sm:left-10 sm:translate-x-0 z-40 animate-in slide-in-from-bottom-5 duration-500 w-[calc(100%-40px)] sm:w-80">
              {MAP_PROPERTIES.filter(p => p.id === selectedPropId).map(p => (
                <Card key={p.id} className="border-none shadow-3xl rounded-[2.5rem] overflow-hidden bg-white/95 backdrop-blur-xl ring-1 ring-slate-100">
                   <div className="relative h-44 w-full">
                      <Image src={p.image} fill alt="Prop" className="object-cover" />
                      <button onClick={() => setSelectedPropId(null)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-slate-900 shadow-xl transition-all">
                        <X className="w-4 h-4" />
                      </button>
                   </div>
                   <div className="p-6 space-y-4">
                      <div className="space-y-1">
                         <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-xl font-black text-slate-900 tracking-tight">{p.name}</h4>
                            <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase px-2">Verified</Badge>
                         </div>
                         <div className="text-2xl font-black text-primary">₹ {p.price}</div>
                      </div>
                      <div className="pt-4 border-t border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-tighter flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-slate-300" />
                        {p.details}
                      </div>
                      <Link href={`/property/${p.id}`} className="block pt-2">
                        <Button className="w-full rounded-2xl h-11 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-primary/10">View Details</Button>
                      </Link>
                   </div>
                </Card>
              ))}
            </div>
          )}

          {/* Map Controls */}
          <div className="absolute top-8 right-8 flex flex-col gap-3">
             <button onClick={() => setViewMode('list')} className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center text-slate-400 hover:text-primary transition-all active:scale-95"><Grid className="w-6 h-6" /></button>
             <button className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center text-slate-400 hover:text-primary transition-all active:scale-95"><Brain className="w-6 h-6" /></button>
             <button className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center text-slate-400 hover:text-primary transition-all active:scale-95"><Maximize2 className="w-6 h-6" /></button>
          </div>
        </main>
      </div>
    );
  }

  // Standard List View
  return (
    <div className="pt-24 min-h-screen bg-[#F9FAFB]">
      <div className="container px-4 mx-auto py-12 max-w-7xl">
         <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-black text-slate-900 font-headline uppercase tracking-tight">Search Results</h1>
              <p className="text-slate-500 font-medium">842 verified properties matching your profile.</p>
            </div>
            <div className="flex gap-4">
               <Button variant="outline" className="rounded-xl border-2 h-12 px-6 font-bold gap-2" onClick={() => setViewMode('map')}><MapIcon className="w-4 h-4" /> Map Search</Button>
            </div>
         </div>
         
         <div className="py-24 text-center bg-white border-2 border-dashed rounded-[3rem] space-y-6">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
               <Search className="w-10 h-10 text-slate-200" />
            </div>
            <div className="space-y-2">
               <h3 className="text-2xl font-black">Refine your search in Map View</h3>
               <p className="text-slate-500 max-w-sm mx-auto">Our interactive map allows you to visualize property clusters and localized price points.</p>
            </div>
            <Button onClick={() => setViewMode('map')} className="rounded-xl h-14 px-12 font-black uppercase text-xs tracking-widest shadow-xl">Switch to Interactive Map</Button>
         </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}