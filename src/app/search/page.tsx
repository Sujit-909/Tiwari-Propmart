"use client";

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { 
  Search, 
  MapPin, 
  Filter, 
  Sparkles, 
  Map as MapIcon, 
  Grid, 
  TrendingUp, 
  Heart, 
  ShieldCheck, 
  AlertTriangle, 
  Train, 
  Wind, 
  Loader2, 
  Plus, 
  Phone, 
  Calendar, 
  ArrowRight, 
  Maximize2, 
  ChevronDown, 
  CheckCircle2, 
  Trash2, 
  Layers, 
  X, 
  Check,
  Brain
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { naturalLanguagePropertySearch } from '@/ai/flows/natural-language-property-search';
import { toast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';

// Mock Data representing the rich property fields required
const MOCK_PROPERTIES = [
  {
    id: "PV10241",
    name: "Oberoi Sky City - Tower B",
    type: "Apartment",
    config: "3 BHK",
    price: "4.2 Cr",
    rent: "1.2L",
    priceSqFt: "₹ 24,500",
    area: "1,450 sq.ft",
    locality: "Borivali East, Mumbai",
    postedBy: "Builder",
    postedAgo: "2 days ago",
    verified: true,
    furnishing: "Semi-furnished",
    availability: "Immediate",
    amenities: ["Pool", "Gym", "Parking", "Security"],
    matchScore: 98,
    aiNote: "Matches your budget and preferred locality with high appreciation potential.",
    lat: 19.22,
    lng: 72.86,
    image: "https://picsum.photos/seed/p1/800/600"
  },
  {
    id: "PV10242",
    name: "Lodha Park - World One",
    type: "Apartment",
    config: "4 BHK",
    price: "12.5 Cr",
    rent: "3.5L",
    priceSqFt: "₹ 48,000",
    area: "2,800 sq.ft",
    locality: "Lower Parel, Mumbai",
    postedBy: "Agent",
    postedAgo: "5 hours ago",
    verified: true,
    furnishing: "Fully-furnished",
    availability: "Dec 2024",
    amenities: ["Spa", "Concierge", "EV Charging", "Security"],
    matchScore: 94,
    aiNote: "Premium sea-view unit matching your interest in high-floor luxury residences.",
    lat: 18.99,
    lng: 72.82,
    image: "https://picsum.photos/seed/p2/800/600"
  },
  {
    id: "PV10243",
    name: "Godrej Urban Park",
    type: "Apartment",
    config: "2 BHK",
    price: "1.85 Cr",
    rent: "65K",
    priceSqFt: "₹ 18,200",
    area: "1,150 sq.ft",
    locality: "Chandivali, Mumbai",
    postedBy: "Owner",
    postedAgo: "1 day ago",
    verified: true,
    furnishing: "Unfurnished",
    availability: "Immediate",
    amenities: ["Park", "Security", "Clubhouse"],
    matchScore: 89,
    aiNote: "Best ROI in locality; fits your search for gated communities under 2 Cr.",
    lat: 19.11,
    lng: 72.90,
    image: "https://picsum.photos/seed/p3/800/600"
  }
];

export default function SearchPage() {
  const [viewMode, setViewMode] = useState<'list' | 'map' | 'split'>('list');
  const [compareList, setCompareList] = useState<typeof MOCK_PROPERTIES>([]);
  const [isComparing, setIsComparing] = useState(false);
  const [nlQuery, setNlQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [budget, setBudget] = useState([20, 500]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAiSearch = async () => {
    if (!nlQuery) return;
    setIsAiLoading(true);
    try {
      await naturalLanguagePropertySearch({ query: nlQuery });
      toast({ title: "AI Filters Applied", description: "Search results updated based on your query." });
    } catch (error) {
      console.error(error);
    } finally {
      setIsAiLoading(false);
    }
  };

  const toggleCompare = (prop: typeof MOCK_PROPERTIES[0]) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === prop.id)) {
        return prev.filter(p => p.id !== prop.id);
      }
      if (prev.length >= 4) {
        toast({ variant: "destructive", title: "Limit Reached", description: "You can compare up to 4 properties." });
        return prev;
      }
      return [...prev, prop];
    });
  };

  const renderPropertyCard = (prop: typeof MOCK_PROPERTIES[0]) => (
    <Card 
      key={prop.id} 
      className={`group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white ${hoveredId === prop.id ? 'ring-2 ring-primary' : ''} flex flex-col sm:flex-row h-auto mb-8`}
      onMouseEnter={() => setHoveredId(prop.id)}
      onMouseLeave={() => setHoveredId(null)}
    >
      <div className="relative w-full sm:w-80 h-64 sm:h-auto overflow-hidden shrink-0">
        <Image src={prop.image} alt={prop.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
        <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-lg group/heart">
          <Heart className="w-5 h-5 group-hover/heart:fill-red-500" />
        </button>
        <div className="absolute bottom-5 left-5 flex flex-col gap-2">
           <Badge className="bg-primary text-white border-none text-[10px] py-1 px-4 rounded-full font-black shadow-lg uppercase tracking-widest">
              <Sparkles className="w-3 h-3 mr-1.5" /> {prop.matchScore}% Match
           </Badge>
           <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none text-[8px] py-1 px-3 rounded-full font-black shadow-lg uppercase">
              ID: {prop.id}
           </Badge>
        </div>
      </div>

      <CardContent className="p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge className="bg-emerald-50 text-emerald-700 border-none text-[10px] font-black uppercase tracking-tighter">
                   <ShieldCheck className="w-3 h-3 mr-1" /> Verified Listing
                </Badge>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Posted {prop.postedAgo} by {prop.postedBy}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight">
                {prop.name}
              </h3>
              <p className="text-muted-foreground font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> {prop.locality}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-primary">₹ {prop.price}</div>
              <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{prop.priceSqFt} • {prop.area}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-slate-50 mb-6">
            <div className="space-y-1">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Config</p>
              <p className="font-bold text-sm">{prop.config}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Furnishing</p>
              <p className="font-bold text-sm">{prop.furnishing}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Availability</p>
              <p className="font-bold text-sm">{prop.availability}</p>
            </div>
            <div className="flex items-center gap-1 mt-auto">
               {prop.amenities.slice(0, 3).map(a => (
                 <div key={a} className="w-6 h-6 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-100" title={a}>
                   <Layers className="w-3 h-3 text-slate-400" />
                 </div>
               ))}
            </div>
          </div>

          <div className="p-4 bg-primary/5 rounded-2xl border-2 border-dashed border-primary/10 mb-6">
             <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-1 flex items-center gap-1.5">
               <Brain className="w-3 h-3" /> Why this match?
             </p>
             <p className="text-xs text-slate-600 leading-relaxed font-medium italic">"{prop.aiNote}"</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
           <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className={`rounded-xl font-bold h-10 gap-2 border-2 ${compareList.find(p => p.id === prop.id) ? 'bg-primary text-white border-primary' : ''}`}
                onClick={() => toggleCompare(prop)}
              >
                {compareList.find(p => p.id === prop.id) ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />} Compare
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 text-slate-400 hover:text-primary"><Phone className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 text-slate-400 hover:text-primary"><Calendar className="w-4 h-4" /></Button>
           </div>
           <Link href={`/property/${prop.id}`}>
             <Button className="rounded-xl h-11 px-8 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-primary/20">
               View Full Specs <ArrowRight className="w-3.5 h-3.5 ml-2" />
             </Button>
           </Link>
        </div>
      </CardContent>
    </Card>
  );

  if (!mounted) return null;

  return (
    <div className="pt-24 min-h-screen bg-background flex flex-col">
      {/* STICKY TOP FILTER BAR */}
      <div className="bg-white/95 backdrop-blur-md border-b py-6 sticky top-[64px] z-40 shadow-sm">
        <div className="container px-4 mx-auto space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Sparkles className="absolute left-5 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
              <Input 
                className="pl-14 h-14 bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-primary/10 text-lg rounded-2xl font-medium" 
                placeholder="Talk to AI: '3BHK under 4Cr with pool near metro'..." 
                value={nlQuery}
                onChange={(e) => setNlQuery(e.target.value)}
              />
              <Button 
                variant="ghost" 
                size="sm" 
                className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-[10px] uppercase text-primary hover:bg-primary/5"
                onClick={handleAiSearch}
              >
                {isAiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply Intelligence'}
              </Button>
            </div>
            
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-14 gap-2 rounded-2xl border-2 px-8 font-black uppercase text-[10px] tracking-widest">
                    <Filter className="w-4 h-4" /> Advanced Filters
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-[400px] rounded-l-[3rem] p-0 overflow-hidden border-none shadow-2xl">
                   <div className="bg-slate-900 p-8 text-white">
                      <SheetHeader>
                        <SheetTitle className="text-2xl font-black flex items-center gap-3 text-white">
                          <Filter className="w-6 h-6 text-accent" /> Intelligence Filters
                        </SheetTitle>
                      </SheetHeader>
                   </div>
                   <ScrollArea className="h-[calc(100vh-140px)] p-10">
                      <div className="space-y-10">
                         {/* Filter Group 1 */}
                         <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-2">Property Details</h4>
                            <div className="space-y-4">
                               <div className="flex justify-between items-center px-1">
                                  <Label className="font-bold">Area (sq.ft)</Label>
                                  <span className="text-[10px] font-black text-primary">500 - 5000+</span>
                               </div>
                               <Slider defaultValue={[500, 5000]} max={10000} step={100} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                               <div className="space-y-2">
                                  <Label className="text-[10px] font-black uppercase text-slate-400">Facing</Label>
                                  <Select>
                                    <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="East" /></SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="e">East</SelectItem>
                                      <SelectItem value="w">West</SelectItem>
                                    </SelectContent>
                                  </Select>
                               </div>
                               <div className="space-y-2">
                                  <Label className="text-[10px] font-black uppercase text-slate-400">Floor Level</Label>
                                  <Select>
                                    <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="High" /></SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="h">High Floor</SelectItem>
                                      <SelectItem value="m">Mid Floor</SelectItem>
                                    </SelectContent>
                                  </Select>
                               </div>
                            </div>
                         </div>

                         {/* Filter Group 2 */}
                         <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-2">Mandatory Amenities</h4>
                            <div className="grid grid-cols-2 gap-y-4">
                               {["Parking", "Gated Security", "Power Backup", "Gym/Pool", "Clubhouse", "Lift"].map(a => (
                                 <div key={a} className="flex items-center space-x-3">
                                    <Checkbox id={a} className="rounded-md h-5 w-5" />
                                    <Label htmlFor={a} className="font-bold text-sm cursor-pointer">{a}</Label>
                                 </div>
                               ))}
                            </div>
                         </div>

                         {/* Filter Group 3 */}
                         <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-2">Trust Factors</h4>
                            <div className="space-y-4">
                               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border">
                                  <Label className="font-bold">Verified Listings Only</Label>
                                  <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase">RERA Validated</Badge>
                                  <Checkbox defaultChecked className="h-5 w-5" />
                                </div>
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border">
                                  <Label className="font-bold">Zero Fake Listing Guarantee</Label>
                                  <Checkbox defaultChecked className="h-5 w-5" />
                                </div>
                            </div>
                         </div>
                      </div>
                   </ScrollArea>
                   <div className="p-8 border-t bg-slate-50">
                      <Button className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20">Apply Intelligence</Button>
                   </div>
                </SheetContent>
              </Sheet>

              <div className="bg-slate-100 p-1.5 rounded-2xl flex border-2 border-slate-100 shrink-0">
                <Button 
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-11 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest ${viewMode === 'list' ? 'bg-white shadow-md' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <Grid className="w-4 h-4 mr-2" /> List
                </Button>
                <Button 
                  variant={viewMode === 'map' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-11 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest ${viewMode === 'map' ? 'bg-white shadow-md' : ''}`}
                  onClick={() => setViewMode('map')}
                >
                  <MapIcon className="w-4 h-4 mr-2" /> Map
                </Button>
                <Button 
                  variant={viewMode === 'split' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className={`h-11 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest ${viewMode === 'split' ? 'bg-white shadow-md' : ''}`}
                  onClick={() => setViewMode('split')}
                >
                  <Maximize2 className="w-4 h-4 mr-2" /> Split
                </Button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-2 rounded-full cursor-pointer font-black text-[10px] uppercase tracking-tighter shrink-0">
               <ShieldCheck className="w-3.5 h-3.5 mr-2" /> 100% Verified Only
            </Badge>
            {["Under 2 Cr", "Near Metro", "Ready to Move", "High ROI", "Vastu Compliant"].map(f => (
               <Badge key={f} variant="outline" className="px-4 py-2 rounded-full cursor-pointer bg-white border-slate-200 text-slate-500 font-bold text-[10px] uppercase tracking-tighter shrink-0 hover:border-primary hover:text-primary transition-all">
                  {f}
               </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT / LIST SIDE */}
        <div className={`flex-1 overflow-y-auto p-8 custom-scrollbar ${viewMode === 'map' ? 'hidden' : viewMode === 'split' ? 'lg:max-w-3xl' : ''}`}>
          <div className="container mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
              <div>
                <Badge variant="secondary" className="mb-3 bg-primary/5 text-primary border-none font-bold uppercase tracking-widest text-[9px]">MMR Market Update</Badge>
                <h2 className="text-4xl font-black font-headline text-slate-900 tracking-tight">842 <span className="text-primary">Verified</span> properties</h2>
                <p className="text-muted-foreground font-medium mt-1">Personalized matching based on your searched budget of 40L - 8Cr.</p>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border">
                <span className="text-[10px] font-black text-slate-400 uppercase ml-4">Sort by:</span>
                <Select defaultValue="match">
                  <SelectTrigger className="w-[180px] rounded-xl border-none bg-transparent font-black text-[10px] uppercase tracking-widest focus:ring-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="match">AI lifestyle match</SelectItem>
                    <SelectItem value="low">Price: Low to High</SelectItem>
                    <SelectItem value="high">Price: High to Low</SelectItem>
                    <SelectItem value="new">Newest Listings</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-8 pb-32">
              {MOCK_PROPERTIES.map(renderPropertyCard)}
            </div>
          </div>
        </div>

        {/* RIGHT / MAP SIDE */}
        <div className={`flex-1 relative bg-slate-100 ${viewMode === 'list' ? 'hidden' : 'block'}`}>
           <div className="absolute inset-0 z-0">
              <Image 
                src="https://picsum.photos/seed/mapview/1600/1200" 
                alt="Interactive Map" 
                fill 
                className="object-cover opacity-80 grayscale-[40%]"
              />
              {/* Dummy Price Pins */}
              {MOCK_PROPERTIES.map((prop, i) => (
                <div 
                  key={prop.id}
                  className={`absolute p-3 rounded-2xl shadow-2xl border-2 transition-all cursor-pointer z-10 group ${hoveredId === prop.id ? 'bg-primary border-primary scale-125 z-20' : 'bg-white border-slate-200 hover:border-primary'}`}
                  style={{ top: `${20 + i * 15}%`, left: `${30 + i * 20}%` }}
                  onMouseEnter={() => setHoveredId(prop.id)}
                >
                   <p className={`font-black text-xs ${hoveredId === prop.id ? 'text-white' : 'text-primary'}`}>₹{prop.price}</p>
                   {/* Mini Card on Pin Hover */}
                   <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-56 bg-white rounded-2xl p-4 shadow-3xl border opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
                      <div className="relative h-28 rounded-xl overflow-hidden mb-2">
                         <Image src={prop.image} fill alt={prop.name} className="object-cover" />
                      </div>
                      <p className="font-black text-sm text-slate-900 leading-tight">{prop.name}</p>
                      <p className="text-[10px] text-primary font-bold">{prop.locality}</p>
                   </div>
                </div>
              ))}

              <div className="absolute top-10 right-10 flex flex-col gap-3">
                 <button className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center hover:bg-slate-50 transition-all"><TrendingUp className="w-5 h-5 text-primary" /></button>
                 <button className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center hover:bg-slate-50 transition-all"><Layers className="w-5 h-5 text-primary" /></button>
              </div>
           </div>
           
           {/* HEATMAP LEGEND OVERLAY (Premium) */}
           <div className="absolute bottom-10 left-10 p-6 bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border-2 border-white space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Price Heatmap</p>
              <div className="flex gap-2">
                 {[1,2,3,4,5].map(i => (
                    <div key={i} className={`h-2 w-8 rounded-full ${i === 1 ? 'bg-green-200' : i === 2 ? 'bg-green-400' : i === 3 ? 'bg-yellow-400' : i === 4 ? 'bg-orange-500' : 'bg-red-600'}`} />
                 ))}
              </div>
              <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
                 <span>Affordable</span>
                 <span>Premium</span>
              </div>
           </div>
        </div>
      </div>

      {/* STICKY COMPARE BAR */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6 animate-in slide-in-from-bottom-10 duration-700">
           <div className="container mx-auto">
              <Card className="bg-slate-900 text-white rounded-[2.5rem] p-6 shadow-3xl border-white/10 flex items-center justify-between gap-10">
                 <div className="flex-1 flex items-center gap-6 overflow-hidden">
                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10 shrink-0">
                       <Maximize2 className="w-6 h-6 text-accent" />
                       <p className="text-[9px] font-black uppercase text-accent mt-1">Compare Mode</p>
                    </div>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
                       {compareList.map((p) => (
                         <div key={p.id} className="relative w-48 shrink-0 group">
                            <div className="bg-white/5 rounded-2xl p-3 border border-white/10 flex items-center gap-3">
                               <div className="w-10 h-10 rounded-xl relative overflow-hidden shrink-0">
                                  <Image src={p.image} fill alt="Prop" className="object-cover" />
                               </div>
                               <div className="min-w-0">
                                  <p className="font-bold text-xs truncate">{p.name}</p>
                                  <p className="text-[9px] text-accent font-black">₹{p.price}</p>
                               </div>
                            </div>
                            <button 
                              onClick={() => toggleCompare(p)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
                            >
                               <X className="w-3 h-3" />
                            </button>
                         </div>
                       ))}
                       {Array.from({ length: 4 - compareList.length }).map((_, i) => (
                         <div key={i} className="w-48 bg-white/5 border border-dashed border-white/10 rounded-2xl flex items-center justify-center">
                            <p className="text-[8px] font-black uppercase text-white/20">Slot {compareList.length + i + 1}</p>
                         </div>
                       ))}
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <Button variant="outline" className="h-14 rounded-2xl border-white/20 text-white font-black uppercase text-[10px] tracking-widest px-8" onClick={() => setCompareList([])}>Clear All</Button>
                    <Button 
                      className="h-14 rounded-2xl bg-accent hover:bg-accent/90 text-white font-black uppercase text-[11px] tracking-widest px-12 shadow-2xl shadow-accent/20"
                      disabled={compareList.length < 2}
                      onClick={() => setIsComparing(true)}
                    >
                      Compare Now <ArrowRight className="w-4 h-4 ml-3" />
                    </Button>
                 </div>
              </Card>
           </div>
        </div>
      )}

      {/* COMPARISON MODAL */}
      <Dialog open={isComparing} onOpenChange={setIsComparing}>
         <DialogContent className="max-w-[90vw] w-[1200px] rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl">
            <div className="bg-slate-900 p-10 text-white">
               <DialogHeader>
                  <div className="flex justify-between items-center">
                     <div>
                        <DialogTitle className="text-4xl font-black font-headline text-white">Property Comparison Matrix</DialogTitle>
                        <DialogDescription className="text-slate-400 text-lg">Side-by-side analysis of your top-tier picks in Mumbai.</DialogDescription>
                     </div>
                     <Badge className="bg-accent text-white px-6 py-2 rounded-xl text-lg font-black shadow-2xl">AI Match Active</Badge>
                  </div>
               </DialogHeader>
            </div>
            
            <div className="p-12 bg-white overflow-x-auto">
               <table className="w-full">
                  <thead>
                     <tr>
                        <th className="p-6 text-left w-1/5 font-black text-xs uppercase text-slate-400 tracking-widest">Attributes</th>
                        {compareList.map(p => (
                          <th key={p.id} className="p-6 text-center w-1/4">
                             <div className="relative h-40 rounded-[2rem] overflow-hidden mb-4 shadow-xl border-4 border-slate-50">
                                <Image src={p.image} fill alt="Prop" className="object-cover" />
                             </div>
                             <p className="font-black text-lg text-slate-900 leading-tight mb-1">{p.name}</p>
                             <Badge variant="secondary" className="bg-slate-100 text-slate-500 border-none font-bold text-[8px] uppercase">ID: {p.id}</Badge>
                          </th>
                        ))}
                     </tr>
                  </thead>
                  <tbody className="divide-y border-t">
                     <tr className="bg-slate-50/50">
                        <td className="p-6 font-black text-xs uppercase tracking-widest text-slate-500">Price (Cr)</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-6 text-center text-2xl font-black text-primary">₹ {p.price}</td>
                        ))}
                     </tr>
                     <tr>
                        <td className="p-6 font-black text-xs uppercase tracking-widest text-slate-500">Configuration</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-6 text-center font-bold text-slate-700">{p.config}</td>
                        ))}
                     </tr>
                     <tr className="bg-slate-50/50">
                        <td className="p-6 font-black text-xs uppercase tracking-widest text-slate-500">Total Area</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-6 text-center font-bold text-slate-700">{p.area}</td>
                        ))}
                     </tr>
                     <tr>
                        <td className="p-6 font-black text-xs uppercase tracking-widest text-slate-500">Availability</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-6 text-center">
                             <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase">{p.availability}</Badge>
                          </td>
                        ))}
                     </tr>
                     <tr className="bg-slate-50/50">
                        <td className="p-6 font-black text-xs uppercase tracking-widest text-slate-500">Furnishing</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-6 text-center font-bold text-slate-700">{p.furnishing}</td>
                        ))}
                     </tr>
                     <tr>
                        <td className="p-6 font-black text-xs uppercase tracking-widest text-slate-500">Locality Hub</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-6 text-center text-sm font-medium text-slate-600 italic">"{p.locality}"</td>
                        ))}
                     </tr>
                  </tbody>
               </table>
            </div>
            
            <DialogFooter className="p-10 bg-slate-50 border-t">
               <div className="flex gap-4 w-full">
                  <Button variant="outline" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs" onClick={() => setIsComparing(false)}>Back to Results</Button>
                  <Button className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs shadow-2xl">Download Detailed Comparison PDF</Button>
               </div>
            </DialogFooter>
         </DialogContent>
      </Dialog>
    </div>
  );
}