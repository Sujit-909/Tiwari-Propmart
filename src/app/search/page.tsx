
"use client";

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Search, 
  MapPin, 
  X,
  Map as MapIcon,
  ChevronLeft,
  MousePointer2,
  RotateCw,
  Loader2,
  Filter,
  ArrowLeft,
  LayoutGrid,
  Table as TableIcon,
  Maximize2,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Star,
  Check,
  Settings2,
  Building2,
  Bed,
  Phone,
  Calendar,
  Layers,
  ChevronDown,
  Clock,
  ExternalLink,
  Plus,
  Brain,
  CheckCircle2
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api';
import PropertyCardPremium from '@/components/property/PropertyCardPremium';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription,
  SheetTrigger 
} from '@/components/ui/sheet';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose
} from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';

const ALL_PROPERTIES = [
  {
    id: "P1",
    name: "Ishtika Anahata",
    config: "2 BHK Flat",
    priceRange: "91.36 L – 1 Cr",
    priceValue: 9136000,
    avgPrice: "7.85 K",
    locality: "Whitefield",
    city: "Bangalore",
    possession: "Mar 2028",
    updated: "3 days ago",
    postedBy: "Owner",
    furnishing: "Semi-Furnished",
    type: "Apartment",
    area: "1,250 sq.ft",
    risk: "Low" as const,
    isNew: true,
    isRera: true,
    isVerified: true,
    matchScore: 98,
    lat: 12.9750,
    lng: 77.5890,
    image: "https://picsum.photos/seed/prop1/800/600",
    pros: ["Top Tier Builder", "Near Metro"],
    cons: ["Under Construction"]
  },
  {
    id: "P2",
    name: "Prestige Lakeside",
    config: "3 BHK Apartment",
    priceRange: "1.45 Cr – 1.85 Cr",
    priceValue: 14500000,
    avgPrice: "8.2 K",
    locality: "Varthur",
    city: "Bangalore",
    possession: "Ready to Move",
    updated: "1 day ago",
    postedBy: "Agent",
    furnishing: "Fully-Furnished",
    type: "Apartment",
    area: "1,850 sq.ft",
    risk: "Medium" as const,
    isNew: false,
    isRera: true,
    isVerified: true,
    matchScore: 94,
    lat: 12.9820,
    lng: 77.6050,
    image: "https://picsum.photos/seed/prop2/800/600",
    pros: ["Ready Possession", "Premium Amenities"],
    cons: ["Higher Maintenance"]
  },
  {
    id: "P3",
    name: "Sobha Dream Acres",
    config: "2 BHK Flat",
    priceRange: "85 L – 1.1 Cr",
    priceValue: 8500000,
    avgPrice: "6.9 K",
    locality: "Panathur",
    city: "Bangalore",
    possession: "June 2025",
    updated: "5 days ago",
    postedBy: "Builder",
    furnishing: "Unfurnished",
    type: "Apartment",
    area: "1,100 sq.ft",
    risk: "Low" as const,
    isNew: true,
    isRera: true,
    isVerified: true,
    matchScore: 91,
    lat: 12.9650,
    lng: 77.6100,
    image: "https://picsum.photos/seed/prop3/800/600",
    pros: ["Modern Design", "High ROI"],
    cons: ["Developing Locality"]
  },
  {
    id: "P4",
    name: "Lodha World View",
    config: "4 BHK Ultra",
    priceRange: "12.5 Cr – 15 Cr",
    priceValue: 125000000,
    avgPrice: "45 K",
    locality: "Lower Parel",
    city: "Mumbai",
    possession: "Ready to Move",
    updated: "Today",
    postedBy: "Builder",
    furnishing: "Fully-Furnished",
    type: "Penthouse",
    area: "4,200 sq.ft",
    risk: "Low" as const,
    isNew: false,
    isRera: true,
    isVerified: true,
    matchScore: 99,
    lat: 18.9950,
    lng: 72.8250,
    image: "https://picsum.photos/seed/prop4/800/600",
    pros: ["Sea View", "Private Pool"],
    cons: ["Premium Price"]
  }
];

const mapContainerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 12.9716, lng: 77.5946 };

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // View State
  const initialView = (searchParams.get('view') as any) || 'card';
  const [viewMode, setViewMode] = useState<'card' | 'table' | 'map'>(initialView);
  
  // Filter States
  const [activeIntent, setIntent] = useState<'buy' | 'rent'>('buy');
  const [budget, setBudget] = useState([0, 500000000]);
  const [selectedBHK, setSelectedBHK] = useState<string[]>([]);
  const [searchQuery, setSearchTerm] = useState('');
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);
  
  // Selection & Comparison State
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompareMatrix, setShowCompareMatrix] = useState(false);
  const [selectedPropId, setSelectedPropId] = useState<string | null>(null);
  
  // Lead Capture State
  const [isLeadOpen, setIsLeadOpen] = useState(false);
  const [leadAction, setLeadAction] = useState<LeadActionType>('call');
  const [activeProperty, setActiveProperty] = useState({ id: '', name: '' });

  const { isLoaded } = useJsApiLoader({ 
    id: 'google-map-script', 
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '' 
  });

  // Filtering Logic
  const filteredProperties = useMemo(() => {
    return ALL_PROPERTIES.filter(p => {
      const matchesSearch = !searchQuery || 
                            p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.locality.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBHK = selectedBHK.length === 0 || selectedBHK.some(val => p.config.includes(val));
      const matchesVerified = !isVerifiedOnly || p.isVerified;
      const matchesPrice = p.priceValue >= budget[0] && p.priceValue <= budget[1];
      
      return matchesSearch && matchesBHK && matchesVerified && matchesPrice;
    });
  }, [searchQuery, selectedBHK, isVerifiedOnly, budget]);

  const toggleCompare = (id: string) => {
    setCompareList(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id);
      if (prev.length >= 4) {
        toast({ variant: "destructive", title: "Limit Reached", description: "You can compare max 4 properties." });
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleOpenLead = (type: LeadActionType, id: string, name: string) => {
    setLeadAction(type);
    setActiveProperty({ id, name });
    setIsLeadOpen(true);
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedBHK([]);
    setIsVerifiedOnly(false);
    setBudget([0, 500000000]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      
      {/* 🔝 TOP SEARCH & FILTER CONSOLE (STICKY) */}
      <div className="pt-24 bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="container px-4 max-w-7xl mx-auto pb-4 space-y-4">
          <div className="flex flex-col lg:flex-row items-center gap-4">
             <div className="flex bg-slate-100 p-1 rounded-xl border shrink-0">
                {(['buy', 'rent'] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => setIntent(m)}
                    className={cn(
                      "px-6 h-8 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                      activeIntent === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    {m}
                  </button>
                ))}
             </div>
             <div className="relative flex-1 group w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                <Input 
                  placeholder="Search City, Locality, Project..." 
                  className="h-11 pl-11 rounded-xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white transition-all shadow-inner"
                  value={searchQuery}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <div className="flex gap-2 shrink-0">
                <button 
                  onClick={() => setViewMode('card')}
                  className={cn("w-11 h-11 rounded-xl border-2 flex items-center justify-center transition-all", viewMode === 'card' ? "bg-primary border-primary text-white shadow-lg" : "bg-white border-slate-100 text-slate-400")}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('table')}
                  className={cn("w-11 h-11 rounded-xl border-2 flex items-center justify-center transition-all", viewMode === 'table' ? "bg-primary border-primary text-white shadow-lg" : "bg-white border-slate-100 text-slate-400")}
                >
                  <TableIcon className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('map')}
                  className={cn("w-11 h-11 rounded-xl border-2 flex items-center justify-center transition-all", viewMode === 'map' ? "bg-primary border-primary text-white shadow-lg" : "bg-white border-slate-100 text-slate-400")}
                >
                  <MapIcon className="w-5 h-5" />
                </button>
             </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
             <div className="flex items-center gap-2 px-3 h-9 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">BHK:</span>
                {['1', '2', '3', '4+'].map(val => (
                   <button 
                    key={val}
                    onClick={() => setSelectedBHK(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val])}
                    className={cn(
                      "px-3 h-6 rounded-lg text-[10px] font-bold transition-all",
                      selectedBHK.includes(val) ? "bg-primary text-white" : "text-slate-400 hover:bg-white"
                    )}
                   >
                     {val}
                   </button>
                ))}
             </div>

             <Sheet>
                <SheetTrigger asChild>
                   <Button variant="outline" className="h-9 rounded-xl border-2 gap-2 font-black uppercase text-[10px] tracking-widest text-slate-500">
                      <Settings2 className="w-3.5 h-3.5" /> Advanced Filters
                   </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:max-w-md p-0 overflow-hidden border-none shadow-3xl flex flex-col">
                   <div className="bg-slate-900 p-8 text-white shrink-0">
                      <SheetHeader className="text-left">
                         <SheetTitle className="text-white text-3xl font-black uppercase">Filter Matrix</SheetTitle>
                         <SheetDescription className="text-slate-400">Deep-dive into property specifications.</SheetDescription>
                      </SheetHeader>
                   </div>
                   <ScrollArea className="flex-1 p-8">
                      <div className="space-y-10 pb-20">
                         <div className="space-y-4">
                            <Label className="text-xs font-black uppercase text-slate-400 tracking-widest">Price Range</Label>
                            <Slider defaultValue={[0, 50000000]} max={100000000} step={100000} className="py-4" />
                            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                               <span>₹ 0</span>
                               <span>₹ 10 Cr+</span>
                            </div>
                         </div>
                         <div className="space-y-4">
                            <Label className="text-xs font-black uppercase text-slate-400 tracking-widest">Property Type</Label>
                            <div className="grid grid-cols-2 gap-2">
                               {['Apartment', 'Villa', 'Plot', 'Office'].map(t => (
                                 <button key={t} className="h-10 rounded-xl border-2 border-slate-100 text-[10px] font-black uppercase text-slate-500 hover:border-primary/20 transition-all">{t}</button>
                               ))}
                            </div>
                         </div>
                         <div className="space-y-4">
                            <Label className="text-xs font-black uppercase text-slate-400 tracking-widest">Possession Status</Label>
                            <div className="grid grid-cols-1 gap-2">
                               {['Ready to Move', 'Under Construction', 'New Launch'].map(s => (
                                 <div key={s} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border cursor-pointer hover:bg-white transition-all">
                                    <span className="text-xs font-bold text-slate-700">{s}</span>
                                    <Checkbox />
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>
                   </ScrollArea>
                   <div className="p-8 bg-white border-t sticky bottom-0 z-50">
                      <Button className="w-full h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20">Apply Intelligence</Button>
                   </div>
                </SheetContent>
             </Sheet>

             <div className="flex items-center gap-2 ml-auto">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified Only</span>
                <Switch checked={isVerifiedOnly} onCheckedChange={setIsVerifiedOnly} />
             </div>
          </div>
        </div>
      </div>

      {/* 📦 MAIN CONTENT AREA */}
      <div className="flex-1">
        {viewMode === 'map' ? (
          <div className="flex h-[calc(100vh-172px)] overflow-hidden animate-in fade-in duration-500">
             {/* Left: Map List Pane */}
             <aside className="hidden lg:flex w-[400px] border-r bg-white flex-col shadow-xl z-10 shrink-0">
                <div className="p-6 border-b bg-slate-50/50">
                   <h3 className="text-lg font-black uppercase tracking-tight flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" /> Live Inventory
                   </h3>
                   <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{filteredProperties.length} Properties in View</p>
                </div>
                <ScrollArea className="flex-1">
                   <div className="p-4 space-y-4">
                      {filteredProperties.map(prop => (
                        <Card 
                          key={prop.id} 
                          className={cn(
                            "overflow-hidden border transition-all cursor-pointer group",
                            selectedPropId === prop.id ? "ring-2 ring-primary border-primary bg-primary/5" : "hover:border-primary/20 shadow-sm"
                          )}
                          onClick={() => setSelectedPropId(prop.id)}
                        >
                           <div className="flex gap-4 p-3">
                              <div className="w-20 h-20 rounded-xl overflow-hidden relative shrink-0">
                                 <Image src={prop.image} fill alt="P" className="object-cover" />
                              </div>
                              <div className="flex-1 min-w-0 space-y-1">
                                 <h4 className="font-black text-xs text-slate-900 group-hover:text-primary transition-colors truncate">{prop.name}</h4>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase">{prop.locality}</p>
                                 <p className="text-sm font-black text-primary tracking-tighter">₹ {prop.priceRange.split(' – ')[0]}</p>
                                 <div className="flex items-center gap-2">
                                    <Badge className="bg-emerald-50 text-emerald-700 border-none text-[7px] font-black uppercase px-1.5 h-auto">Verified</Badge>
                                    <span className="text-[8px] font-bold text-slate-400 uppercase">{prop.config.split(' ')[0]} BHK</span>
                                 </div>
                              </div>
                           </div>
                        </Card>
                      ))}
                   </div>
                </ScrollArea>
             </aside>
             
             {/* Right: Map Integration */}
             <main className="flex-1 relative bg-slate-100">
                {isLoaded ? (
                  <GoogleMap 
                    mapContainerStyle={mapContainerStyle} 
                    center={defaultCenter} 
                    zoom={13} 
                    options={{ disableDefaultUI: true }}
                  >
                    {filteredProperties.map(p => (
                      <OverlayView key={p.id} position={{ lat: p.lat, lng: p.lng }} mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}>
                        <button 
                          onClick={() => setSelectedPropId(p.id)}
                          className={cn(
                            "transform -translate-x-1/2 -translate-y-1/2 transition-all",
                            selectedPropId === p.id ? "scale-110 z-50" : "z-40 hover:scale-105"
                          )}
                        >
                          <div className={cn(
                            "h-9 px-4 rounded-full shadow-2xl border-2 flex items-center justify-center font-black text-[10px] tracking-tight transition-all",
                            selectedPropId === p.id ? "bg-primary text-white border-white" : "bg-white text-primary border-slate-200"
                          )}>
                             ₹ {p.priceRange.split(' – ')[0]}
                          </div>
                        </button>
                      </OverlayView>
                    ))}
                  </GoogleMap>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-slate-400">
                     <Loader2 className="w-10 h-10 animate-spin" />
                     <p className="text-[10px] font-black uppercase tracking-widest">Syncing Satellite Intel...</p>
                  </div>
                )}

                {/* Floating Map Tools */}
                <div className="absolute top-6 right-6 z-40 flex flex-col gap-2">
                   <Button variant="outline" size="icon" className="w-10 h-10 rounded-xl bg-white border-2 shadow-xl hover:bg-primary hover:text-white transition-all">
                      <MousePointer2 className="w-5 h-5" />
                   </Button>
                   <Button variant="outline" size="icon" className="w-10 h-10 rounded-xl bg-white border-2 shadow-xl hover:bg-primary hover:text-white transition-all">
                      <RotateCw className="w-5 h-5" />
                   </Button>
                </div>
             </main>
          </div>
        ) : viewMode === 'table' ? (
          <div className="container px-4 max-w-7xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                <Table>
                   <TableHeader className="bg-slate-50/50">
                      <TableRow className="border-slate-100">
                         <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Property Asset</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Market Value</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Configuration</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Possession</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Audit Status</TableHead>
                         <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {filteredProperties.map((prop) => (
                        <TableRow key={prop.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                           <TableCell className="py-6 pl-10">
                              <div className="flex items-center gap-4">
                                 <div className="w-16 h-16 rounded-xl relative overflow-hidden shrink-0 border group-hover:scale-105 transition-transform">
                                    <Image src={prop.image} fill alt="P" className="object-cover" />
                                 </div>
                                 <div>
                                    <p className="font-black text-slate-900 text-sm">{prop.name}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                                       <MapPin className="w-3 h-3 text-primary" /> {prop.locality}
                                    </p>
                                 </div>
                              </div>
                           </TableCell>
                           <TableCell className="py-6 text-center">
                              <p className="font-black text-primary text-sm">₹ {prop.priceRange}</p>
                              <p className="text-[9px] font-bold text-slate-400 uppercase">₹ {prop.avgPrice}/sq.ft</p>
                           </TableCell>
                           <TableCell className="py-6 text-center">
                              <p className="font-bold text-slate-700 text-xs">{prop.config}</p>
                              <p className="text-[10px] text-slate-400">{prop.area}</p>
                           </TableCell>
                           <TableCell className="py-6 text-center font-bold text-slate-600 text-xs">
                              {prop.possession}
                           </TableCell>
                           <TableCell className="py-6 text-center">
                              <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[9px] uppercase px-3 py-1 rounded-full">
                                 Verified
                              </Badge>
                           </TableCell>
                           <TableCell className="py-6 pr-10 text-right">
                              <div className="flex justify-end gap-2">
                                 <button 
                                   onClick={() => toggleCompare(prop.id)}
                                   className={cn(
                                     "h-9 px-4 rounded-xl border-2 font-black text-[9px] uppercase tracking-widest transition-all",
                                     compareList.includes(prop.id) ? "bg-primary border-primary text-white" : "bg-white border-slate-100 text-slate-400 hover:border-primary/20"
                                   )}
                                 >
                                    Compare
                                 </button>
                                 <Link href={`/property/${prop.id}`}>
                                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-primary/5 hover:text-primary">
                                       <ArrowRight className="w-4 h-4" />
                                    </Button>
                                 </Link>
                              </div>
                           </TableCell>
                        </TableRow>
                      ))}
                   </TableBody>
                </Table>
             </Card>
          </div>
        ) : (
          <div className="container px-4 max-w-7xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProperties.map((prop) => (
                  <PropertyCardPremium 
                    key={prop.id} 
                    property={prop as any} 
                    isCompared={compareList.includes(prop.id)} 
                    onCompareToggle={(id, c) => toggleCompare(id)} 
                  />
                ))}
             </div>
             {filteredProperties.length === 0 && (
               <div className="py-32 text-center space-y-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
                     <Search className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                     <h3 className="text-2xl font-black text-slate-900 uppercase">No Properties Found</h3>
                     <p className="text-slate-500 max-sm mx-auto">We couldn't find any results matching your current intelligence matrix.</p>
                  </div>
                  <Button variant="outline" className="rounded-xl border-2 font-black uppercase text-[10px] tracking-widest px-8" onClick={handleReset}>Clear Filter Engine</Button>
               </div>
             )}
          </div>
        )}
      </div>

      {/* 📊 STICKY COMPARE TRAY */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4 animate-in slide-in-from-bottom-10 duration-700">
           <Card className="bg-slate-900 text-white rounded-[2.5rem] p-4 sm:p-6 shadow-3xl border border-white/10 flex items-center justify-between gap-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
              
              <div className="flex-1 flex items-center gap-6 overflow-hidden">
                 <div className="hidden sm:block text-center shrink-0">
                    <p className="text-[10px] font-black uppercase text-primary tracking-widest">Compare</p>
                    <p className="text-2xl font-black text-white">{compareList.length}<span className="text-[8px] font-bold text-slate-500 ml-0.5">/ 4</span></p>
                 </div>
                 <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
                    {compareList.map(id => {
                      const p = ALL_PROPERTIES.find(x => x.id === id);
                      return (
                        <div key={id} className="relative group shrink-0">
                           <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl overflow-hidden relative border-2 border-white/10 shadow-lg group-hover:border-primary transition-all">
                              <Image src={p?.image || ''} fill alt="C" className="object-cover" />
                           </div>
                           <button 
                             onClick={() => toggleCompare(id)}
                             className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 hover:scale-110 transition-transform"
                           >
                              <X className="w-2.5 h-2.5 text-white" />
                           </button>
                        </div>
                      );
                    })}
                    <button className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-white/20 hover:border-white/40 hover:text-white/40 transition-all">
                       <Plus className="w-6 h-6" />
                       <span className="text-[6px] font-black uppercase mt-1">Add More</span>
                    </button>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                 <Button variant="ghost" className="h-10 sm:h-12 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest text-slate-400 hover:text-white" onClick={() => setCompareList([])}>Clear All</Button>
                 <Button 
                   className="h-10 sm:h-12 px-10 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[10px] tracking-[0.15em] shadow-2xl shadow-primary/30"
                   disabled={compareList.length < 2}
                   onClick={() => setShowCompareMatrix(true)}
                 >
                   Compare Matrix <ArrowRight className="w-4 h-4 ml-3" />
                 </Button>
              </div>
           </Card>
        </div>
      )}

      {/* 🚀 FULL SCREEN COMPARISON MATRIX */}
      <Dialog open={showCompareMatrix} onOpenChange={setShowCompareMatrix}>
         <DialogContent className="max-w-[95vw] w-full h-[90vh] rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl bg-white flex flex-col">
            <div className="bg-slate-900 p-8 text-white shrink-0 relative">
               <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full -mr-40 -mt-40 blur-[120px]" />
               <DialogClose className="absolute right-8 top-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
                  <X className="w-5 h-5" />
               </DialogClose>
               <div className="relative z-10">
                  <Badge className="bg-primary/20 text-primary border-none font-black text-[10px] uppercase tracking-[0.3em] px-4 py-1.5 rounded-lg mb-4">Market Intel Comparison</Badge>
                  <DialogTitle className="text-4xl font-black uppercase tracking-tight">Property Matrix Analysis</DialogTitle>
                  <DialogDescription className="text-slate-400 text-lg font-light mt-1">Side-by-side technical specification and ROI breakdown.</DialogDescription>
               </div>
            </div>

            <ScrollArea className="flex-1">
               <div className="p-10">
                  <div className="grid grid-cols-[200px_repeat(4,1fr)] gap-8">
                     {/* Column 1: Feature Labels */}
                     <div className="space-y-12 pt-[280px]">
                        {['Pricing Profile', 'Technical Specs', 'Audit Status', 'Strategic Advantage', 'Risk Factor'].map(label => (
                           <div key={label} className="h-16 flex items-center">
                              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}</span>
                           </div>
                        ))}
                     </div>

                     {/* Property Columns */}
                     {compareList.map(id => {
                        const p = ALL_PROPERTIES.find(x => x.id === id);
                        if (!p) return null;
                        return (
                           <div key={id} className="space-y-12 animate-in fade-in slide-in-from-bottom-2">
                              {/* Header Card */}
                              <div className="space-y-6">
                                 <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white ring-1 ring-slate-100">
                                    <Image src={p.image} fill alt="P" className="object-cover" />
                                    <Badge className="absolute top-4 left-4 bg-primary text-white border-none text-[8px] font-black px-2 py-1 shadow-lg">{p.matchScore}% Match</Badge>
                                 </div>
                                 <div className="space-y-1">
                                    <h5 className="font-black text-lg text-slate-900 leading-tight">{p.name}</h5>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><MapPin className="w-3 h-3 text-primary" /> {p.locality}</p>
                                 </div>
                                 <div className="flex gap-2">
                                    <Button size="sm" className="flex-1 h-9 rounded-xl font-black text-[9px] uppercase tracking-widest" onClick={() => handleOpenLead('visit', p.id, p.name)}>Book Tour</Button>
                                    <Button size="sm" variant="outline" className="h-9 rounded-xl border-2 font-black text-[9px] uppercase tracking-widest" onClick={() => handleOpenLead('call', p.id, p.name)}>Contact</Button>
                                 </div>
                              </div>

                              {/* Features Rows */}
                              <div className="h-16 flex flex-col justify-center space-y-1 bg-slate-50 p-4 rounded-2xl border">
                                 <p className="text-sm font-black text-primary">₹ {p.priceRange.split(' – ')[0]}</p>
                                 <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Avg: ₹{p.avgPrice}/sq.ft</p>
                              </div>

                              <div className="h-16 flex flex-col justify-center space-y-1">
                                 <p className="text-sm font-black text-slate-900">{p.config}</p>
                                 <p className="text-[9px] font-bold text-slate-500 uppercase">{p.area} • {p.furnishing}</p>
                              </div>

                              <div className="h-16 flex items-center gap-2">
                                 <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[9px] px-3 py-1 uppercase">Verified Asset</Badge>
                                 <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              </div>

                              <div className="h-16 space-y-1">
                                 {p.pros.map((pro, i) => (
                                    <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-emerald-600">
                                       <Check className="w-3 h-3" /> {pro}
                                    </div>
                                 ))}
                              </div>

                              <div className="h-16 flex items-center gap-2">
                                 <div className={cn("w-2.5 h-2.5 rounded-full", p.risk === 'Low' ? "bg-emerald-500" : "bg-amber-500")} />
                                 <span className="text-[10px] font-black uppercase text-slate-600">{p.risk} Market Risk</span>
                              </div>
                           </div>
                        );
                     })}
                  </div>
               </div>
            </ScrollArea>

            <div className="p-8 bg-slate-50 border-t shrink-0">
               <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex items-center gap-6">
                     <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-primary/20">
                        <Brain className="w-7 h-7" />
                     </div>
                     <div>
                        <p className="font-black text-slate-900 uppercase text-xs tracking-tight">AI Consensus Result</p>
                        <p className="text-slate-500 text-sm font-medium italic">"Based on your profile, <span className="font-black text-primary underline underline-offset-4">{ALL_PROPERTIES.find(x => x.id === compareList[0])?.name}</span> offers the best value-to-appreciation ratio."</p>
                     </div>
                  </div>
                  <Button className="h-14 px-12 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-3xl shadow-primary/30">Download Comprehensive Matrix (PDF)</Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>

      {/* LEAD CAPTURE SYSTEM */}
      <LeadCaptureDialog 
        isOpen={isLeadOpen} 
        onOpenChange={setIsLeadOpen} 
        actionType={leadAction}
        propertyId={activeProperty.id}
        propertyName={activeProperty.name}
      />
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
