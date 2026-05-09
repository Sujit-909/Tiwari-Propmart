
"use client";

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  X,
  Map as MapIcon,
  Loader2,
  Filter,
  ArrowRight,
  LayoutGrid,
  Table as TableIcon,
  TrendingUp,
  ShieldCheck,
  Zap,
  Star,
  Check,
  Building2,
  Bed,
  Phone,
  Calendar,
  Layers,
  ChevronDown,
  Clock,
  RotateCcw,
  Smartphone,
  CreditCard,
  CheckCircle2,
  Info,
  Waves,
  Dumbbell,
  Shield,
  Maximize2,
  MoreVertical,
  Plus,
  ArrowUpRight,
  Calculator,
  Briefcase,
  Users,
  Home
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api';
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
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogClose
} from '@/components/ui/dialog';

// --- RENTAL MOCK DATA ---
const RENTAL_PROPERTIES = [
  {
    id: "R1",
    name: "Skyline Residency - Flat 4B",
    config: "3 BHK Flat",
    rent: "45,000",
    rentValue: 45000,
    deposit: "1,50,000",
    maintenance: "3,500",
    locality: "Whitefield",
    city: "Bangalore",
    availableFrom: "Immediately",
    furnishing: "Semi-Furnished",
    tenantType: "Family Preferred",
    verified: true,
    lat: 12.9698,
    lng: 77.7500,
    image: "https://picsum.photos/seed/rent1/800/600",
    amenities: ["Parking", "Gym", "Power Backup"],
    rules: ["No Smoking", "Pets Allowed"],
    matchScore: 98,
    area: "1,650 sq.ft"
  },
  {
    id: "R2",
    name: "Prestige Ferns Unit 102",
    config: "2 BHK Apartment",
    rent: "32,000",
    rentValue: 32000,
    deposit: "1,00,000",
    maintenance: "2,800",
    locality: "HSR Layout",
    city: "Bangalore",
    availableFrom: "1st Nov 2024",
    furnishing: "Fully-Furnished",
    tenantType: "Bachelors Allowed",
    verified: true,
    lat: 12.9141,
    lng: 77.6411,
    image: "https://picsum.photos/seed/rent2/800/600",
    amenities: ["Pool", "Clubhouse", "Elevator"],
    rules: ["No Alcohol", "Bachelor Friendly"],
    matchScore: 94,
    area: "1,200 sq.ft"
  },
  {
    id: "R3",
    name: "Lakeside Penthouse",
    config: "4 BHK Ultra",
    rent: "1,20,000",
    rentValue: 120000,
    deposit: "6,00,000",
    maintenance: "12,000",
    locality: "Worli",
    city: "Mumbai",
    availableFrom: "Immediately",
    furnishing: "Fully-Furnished",
    tenantType: "Family / Company Lease",
    verified: true,
    lat: 19.0176,
    lng: 72.8172,
    image: "https://picsum.photos/seed/rent3/800/600",
    amenities: ["Sea View", "Concierge", "EV Charging"],
    rules: ["Pet Friendly"],
    matchScore: 99,
    area: "2,800 sq.ft"
  }
];

const mapContainerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 12.9716, lng: 77.5946 };

function RentalSearchContent() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<'card' | 'table' | 'map'>('card');
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [selectedPropId, setSelectedPropId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Lead State
  const [isLeadOpen, setIsLeadOpen] = useState(false);
  const [leadAction, setLeadAction] = useState<LeadActionType>('visit');
  const [activeProperty, setActiveProperty] = useState({ id: '', name: '' });

  const { isLoaded } = useJsApiLoader({ 
    id: 'google-map-script', 
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '' 
  });

  const toggleCompare = (id: string) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id].slice(0, 4));
  };

  const handleOpenLead = (type: LeadActionType, id: string, name: string) => {
    setLeadAction(type);
    setActiveProperty({ id, name });
    setIsLeadOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      {/* 🔝 HEADER & SEARCH */}
      <div className="pt-24 bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="container px-4 max-w-7xl mx-auto pb-4 space-y-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
            <div className="space-y-1">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[10px] tracking-widest rounded-lg mb-2">Rental Discovery Hub</Badge>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Explore Rental Properties</h1>
              <p className="text-xs text-slate-500 font-medium">Discover your next home with verified owner profiles and move-in cost analytics.</p>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
               <div className="relative flex-1 lg:w-[400px]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                  <Input 
                    placeholder="Search by Locality, Building or Pincode..." 
                    className="h-11 pl-11 rounded-xl border-slate-100 bg-slate-50 focus:bg-white transition-all shadow-inner"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
               </div>
               <div className="flex bg-slate-100 p-1 rounded-xl border shrink-0">
                  <button onClick={() => setViewMode('card')} className={cn("px-4 h-9 rounded-lg transition-all", viewMode === 'card' ? "bg-white shadow-sm" : "text-slate-400")}><LayoutGrid className="w-4 h-4" /></button>
                  <button onClick={() => setViewMode('table')} className={cn("px-4 h-9 rounded-lg transition-all", viewMode === 'table' ? "bg-white shadow-sm" : "text-slate-400")}><TableIcon className="w-4 h-4" /></button>
                  <button onClick={() => setViewMode('map')} className={cn("px-4 h-9 rounded-lg transition-all", viewMode === 'map' ? "bg-white shadow-sm" : "text-slate-400")}><MapIcon className="w-4 h-4" /></button>
               </div>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3">
             <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">BHK:</span>
                {['1', '2', '3', '4+'].map(b => (
                   <button key={b} className="px-3 py-1 rounded-lg text-[10px] font-bold hover:bg-white transition-colors">{b}</button>
                ))}
             </div>
             <Select defaultValue="any">
                <SelectTrigger className="w-[140px] h-9 border-none bg-slate-50 font-black text-[10px] uppercase rounded-xl">
                   <SelectValue placeholder="TENANT TYPE" />
                </SelectTrigger>
                <SelectContent>
                   <SelectItem value="any">Any Tenant</SelectItem>
                   <SelectItem value="family">Family</SelectItem>
                   <SelectItem value="bachelor">Bachelor</SelectItem>
                   <SelectItem value="company">Company</SelectItem>
                </SelectContent>
             </Select>
             <Sheet>
                <SheetTrigger asChild>
                   <Button variant="outline" className="h-9 rounded-xl border-2 gap-2 font-black uppercase text-[10px] tracking-widest text-slate-500">
                      <Filter className="w-3.5 h-3.5" /> Advanced Filters
                   </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-md p-0 border-none shadow-3xl">
                   <div className="bg-slate-900 p-8 text-white">
                      <SheetHeader className="text-left">
                         <SheetTitle className="text-white text-3xl font-black uppercase tracking-tight">Rental Matrix</SheetTitle>
                         <SheetDescription className="text-slate-400">Tailor your home search with specific living constraints.</SheetDescription>
                      </SheetHeader>
                   </div>
                   <ScrollArea className="h-[calc(100vh-160px)] p-8">
                      <div className="space-y-10 pb-20">
                         <div className="space-y-4">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Monthly Rent Range (₹)</Label>
                            <Slider defaultValue={[10000, 100000]} max={250000} step={5000} />
                            <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase">
                               <span>₹ 5k</span>
                               <span>₹ 2.5L+</span>
                            </div>
                         </div>
                         <div className="space-y-4">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Policies</Label>
                            <div className="grid grid-cols-1 gap-3">
                               {['Pet Friendly', 'Family Allowed', 'Bachelor Friendly', 'Parking Available'].map(f => (
                                  <div key={f} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border cursor-pointer hover:bg-white transition-all group">
                                     <span className="text-xs font-bold text-slate-700">{f}</span>
                                     <Checkbox className="group-hover:border-primary transition-colors" />
                                  </div>
                               ))}
                            </div>
                         </div>
                      </div>
                   </ScrollArea>
                   <div className="p-8 bg-white border-t absolute bottom-0 w-full">
                      <Button className="w-full h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20">Sync Search Results</Button>
                   </div>
                </SheetContent>
             </Sheet>
          </div>
        </div>
      </div>

      {/* 📦 MAIN CONTENT */}
      <div className="flex-1">
        {viewMode === 'map' ? (
          <div className="flex h-[calc(100vh-172px)] overflow-hidden">
             <aside className="hidden lg:flex w-[400px] border-r bg-white flex-col shadow-xl z-10 shrink-0">
                <div className="p-6 border-b bg-slate-50/50">
                   <h3 className="text-lg font-black uppercase tracking-tight flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" /> Rental Inventory
                   </h3>
                </div>
                <ScrollArea className="flex-1">
                   <div className="p-4 space-y-4">
                      {RENTAL_PROPERTIES.map(prop => (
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
                                 <p className="text-sm font-black text-primary tracking-tighter">₹ {prop.rent}/mo</p>
                              </div>
                           </div>
                        </Card>
                      ))}
                   </div>
                </ScrollArea>
             </aside>
             <main className="flex-1 relative">
                {isLoaded ? (
                   <GoogleMap 
                     mapContainerStyle={mapContainerStyle} 
                     center={defaultCenter} 
                     zoom={13}
                     options={{ disableDefaultUI: true }}
                   >
                     {RENTAL_PROPERTIES.map(p => (
                        <OverlayView key={p.id} position={{ lat: p.lat, lng: p.lng }} mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}>
                           <button 
                             onClick={() => setSelectedPropId(p.id)}
                             className={cn(
                               "transform -translate-x-1/2 -translate-y-1/2 transition-all",
                               selectedPropId === p.id ? "scale-110 z-50" : "z-40"
                             )}
                           >
                              <div className={cn(
                                "h-9 px-4 rounded-full shadow-2xl border-2 flex items-center justify-center font-black text-[10px] transition-all",
                                selectedPropId === p.id ? "bg-primary text-white border-white" : "bg-white text-primary border-slate-200"
                              )}>
                                 ₹ {p.rent}
                              </div>
                           </button>
                        </OverlayView>
                     ))}
                   </GoogleMap>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-slate-300">
                     <Loader2 className="w-10 h-10 animate-spin" />
                     <p className="text-[10px] font-black uppercase tracking-widest">Satellite Sync Active...</p>
                  </div>
                )}
             </main>
          </div>
        ) : viewMode === 'table' ? (
          <div className="container px-4 max-w-7xl mx-auto py-12 animate-in fade-in duration-500">
             <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                <Table>
                   <TableHeader className="bg-slate-50/50">
                      <TableRow className="border-slate-100">
                         <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Rental Asset</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Rent (₹/mo)</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Security Deposit</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Availability</TableHead>
                         <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Tenant Policy</TableHead>
                         <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {RENTAL_PROPERTIES.map(p => (
                         <TableRow key={p.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                            <TableCell className="py-8 pl-10">
                               <div className="flex items-center gap-4">
                                  <div className="w-14 h-14 rounded-xl relative overflow-hidden shrink-0 border group-hover:scale-105 transition-transform">
                                     <Image src={p.image} fill alt="P" className="object-cover" />
                                  </div>
                                  <div>
                                     <p className="font-black text-slate-900 text-sm">{p.name}</p>
                                     <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1"><MapPin className="w-3 h-3 text-primary" /> {p.locality}</p>
                                  </div>
                               </div>
                            </TableCell>
                            <TableCell className="py-8 text-center">
                               <p className="font-black text-primary text-sm">₹ {p.rent}</p>
                               <p className="text-[9px] font-bold text-slate-400 uppercase">+ ₹ {p.maintenance} Maint.</p>
                            </TableCell>
                            <TableCell className="py-8 text-center font-bold text-slate-700 text-xs">₹ {p.deposit}</TableCell>
                            <TableCell className="py-8 text-center font-bold text-slate-600 text-xs">{p.availableFrom}</TableCell>
                            <TableCell className="py-8 text-center">
                               <Badge variant="outline" className="text-[8px] font-black uppercase border-slate-200 text-slate-500 whitespace-nowrap">{p.tenantType}</Badge>
                            </TableCell>
                            <TableCell className="py-8 pr-10 text-right">
                               <div className="flex justify-end gap-2">
                                  <button 
                                    onClick={() => toggleCompare(p.id)}
                                    className={cn(
                                      "h-8 px-3 rounded-lg border-2 font-black text-[9px] uppercase tracking-widest transition-all",
                                      compareList.includes(p.id) ? "bg-primary border-primary text-white" : "bg-white border-slate-100 text-slate-400 hover:border-primary/20"
                                    )}
                                  >
                                     Compare
                                  </button>
                                  <Link href={`/property/${p.id}`}>
                                     <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-primary/5 hover:text-primary">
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
          <div className="container px-4 max-w-7xl mx-auto py-12 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {RENTAL_PROPERTIES.map(p => (
                   <Card key={p.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white ring-1 ring-slate-100 flex flex-col h-full">
                      <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
                         <Image src={p.image} fill alt={p.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                         <div className="absolute top-4 left-4 flex gap-2">
                            <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase px-3 py-1 shadow-lg">Verified Owner</Badge>
                            <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-black text-[8px] uppercase px-3 py-1">Rent</Badge>
                         </div>
                         <div className="absolute top-4 right-4">
                            <button onClick={() => toggleCompare(p.id)} className={cn("w-10 h-10 rounded-xl backdrop-blur-md border border-white/20 transition-all flex items-center justify-center shadow-lg", compareList.includes(p.id) ? "bg-primary text-white border-primary" : "bg-black/20 text-white hover:bg-black/40")}>
                               <Layers className="w-5 h-5" />
                            </button>
                         </div>
                         <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                            <div className="space-y-0.5">
                               <p className="text-white font-black text-xl leading-none tracking-tight">₹ {p.rent}<span className="text-[10px] text-white/60 font-bold">/mo</span></p>
                               <p className="text-white/80 text-[10px] font-black uppercase tracking-widest flex items-center gap-1"><MapPin className="w-3 h-3 text-primary" /> {p.locality}</p>
                            </div>
                            <Badge className="bg-emerald-500 text-white border-none font-black text-[8px] uppercase px-2 py-0.5 shadow-xl">{p.matchScore}% Match</Badge>
                         </div>
                      </div>
                      <CardContent className="p-6 space-y-6 flex-1 flex flex-col">
                         <div className="space-y-1">
                            <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors truncate tracking-tight">{p.name}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.config} • {p.area}</p>
                         </div>

                         <div className="grid grid-cols-2 gap-3 py-4 border-y border-slate-50">
                            <div className="space-y-1">
                               <p className="text-[8px] font-black text-slate-400 uppercase">Deposit</p>
                               <p className="text-xs font-black text-slate-700">₹ {p.deposit}</p>
                            </div>
                            <div className="space-y-1 text-right">
                               <p className="text-[8px] font-black text-slate-400 uppercase">Move-in Date</p>
                               <p className="text-xs font-black text-primary">{p.availableFrom}</p>
                            </div>
                         </div>

                         <div className="space-y-3 flex-1">
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Lifestyle Attributes</p>
                            <div className="flex flex-wrap gap-1.5">
                               {p.amenities.map(a => <Badge key={a} variant="secondary" className="bg-slate-50 text-slate-600 border-none font-bold text-[8px] px-2 py-0.5 uppercase">{a}</Badge>)}
                            </div>
                         </div>

                         <div className="pt-2 grid grid-cols-2 gap-2">
                            <Link href={`/property/${p.id}`} className="block">
                               <Button className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[10px] tracking-widest">Details <ArrowRight className="w-3 h-3 ml-2" /></Button>
                            </Link>
                            <Button variant="outline" onClick={() => handleOpenLead('visit', p.id, p.name)} className="w-full h-11 rounded-xl border-2 font-black uppercase text-[10px] tracking-widest gap-2">
                               <Calendar className="w-3 h-3" /> Visit
                            </Button>
                         </div>
                      </CardContent>
                   </Card>
                ))}
             </div>
          </div>
        )}
      </div>

      {/* 📊 STICKY COMPARE TRAY */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4 animate-in slide-in-from-bottom-10 duration-700">
           <Card className="bg-slate-900 text-white rounded-[2.5rem] p-4 sm:p-6 shadow-3xl border border-white/10 flex items-center justify-between gap-6 overflow-hidden">
              <div className="flex-1 flex items-center gap-6 overflow-hidden">
                 <div className="hidden sm:block text-center shrink-0">
                    <p className="text-[10px] font-black uppercase text-primary tracking-widest">Compare</p>
                    <p className="text-2xl font-black text-white">{compareList.length}<span className="text-[8px] font-bold text-slate-500 ml-0.5">/ 4</span></p>
                 </div>
                 <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
                    {compareList.map(id => {
                      const p = RENTAL_PROPERTIES.find(x => x.id === id);
                      return (
                        <div key={id} className="relative group shrink-0">
                           <div className="w-16 h-16 rounded-2xl overflow-hidden relative border-2 border-white/10 group-hover:border-primary transition-all shadow-xl">
                              <Image src={p?.image || ''} fill alt="C" className="object-cover" />
                           </div>
                           <button onClick={() => toggleCompare(id)} className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900"><X className="w-3 h-3 text-white" /></button>
                        </div>
                      );
                    })}
                 </div>
              </div>
              <Button onClick={() => setShowCompare(true)} className="h-14 px-12 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-primary/30" disabled={compareList.length < 2}>Compare Matrix <ArrowRight className="w-4 h-4 ml-3" /></Button>
           </Card>
        </div>
      )}

      {/* 🚀 RENTAL COMPARISON DIALOG */}
      <Dialog open={showCompare} onOpenChange={setShowCompare}>
         <DialogContent className="max-w-[95vw] w-full h-[90vh] rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl bg-white flex flex-col">
            <div className="bg-slate-900 p-8 text-white shrink-0 relative">
               <DialogClose className="absolute right-8 top-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
                  <X className="w-5 h-5" />
               </DialogClose>
               <Badge className="bg-primary/20 text-primary border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-lg mb-4">Rental Intelligence Comparison</Badge>
               <DialogTitle className="text-4xl font-black uppercase tracking-tight">Rental Matrix Analysis</DialogTitle>
            </div>
            <ScrollArea className="flex-1">
               <div className="p-10">
                  <div className="grid grid-cols-[200px_repeat(4,1fr)] gap-10">
                     <div className="space-y-16 pt-[280px]">
                        {['Monthly Cost Plan', 'Move-in Capital', 'Living Standards', 'Household Policies', 'Transit Proximity'].map(l => (
                           <div key={l} className="h-20 flex items-center"><span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{l}</span></div>
                        ))}
                     </div>
                     {compareList.map(id => {
                        const p = RENTAL_PROPERTIES.find(x => x.id === id);
                        if(!p) return null;
                        return (
                           <div key={id} className="space-y-16 animate-in fade-in slide-in-from-bottom-2">
                              <div className="space-y-6">
                                 <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white ring-1 ring-slate-100">
                                    <Image src={p.image} fill alt="P" className="object-cover" />
                                    <Badge className="absolute top-4 left-4 bg-primary text-white border-none text-[8px] font-black px-2 py-1 shadow-lg">{p.matchScore}% Match</Badge>
                                 </div>
                                 <div className="space-y-1">
                                    <h5 className="font-black text-lg text-slate-900 leading-tight">{p.name}</h5>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><MapPin className="w-3 h-3 text-primary" /> {p.locality}</p>
                                 </div>
                              </div>
                              <div className="h-20 flex flex-col justify-center space-y-1 bg-slate-50 p-4 rounded-2xl border">
                                 <p className="text-sm font-black text-primary">₹ {p.rent}/mo</p>
                                 <p className="text-[9px] font-bold text-slate-500 uppercase">+ ₹ {p.maintenance} Maint.</p>
                              </div>
                              <div className="h-20 flex flex-col justify-center space-y-1">
                                 <p className="text-sm font-black text-slate-900">₹ {p.deposit}</p>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase">Security Deposit</p>
                              </div>
                              <div className="h-20 flex flex-col justify-center space-y-1">
                                 <p className="text-xs font-black text-slate-700 uppercase tracking-tight">{p.furnishing}</p>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase">{p.config} • {p.area}</p>
                              </div>
                              <div className="h-20 space-y-1">
                                 {p.rules.map(r => <div key={r} className="flex items-center gap-2 text-[10px] font-bold text-emerald-600"><Check className="w-3 h-3" /> {r}</div>)}
                              </div>
                              <div className="h-20 flex flex-col justify-center space-y-1">
                                 <p className="text-xs font-black text-slate-900">0.5 km</p>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase">Metro Access</p>
                              </div>
                              <Button className="w-full h-12 rounded-xl font-black uppercase text-[10px] tracking-widest" onClick={() => handleOpenLead('visit', p.id, p.name)}>Schedule Visit</Button>
                           </div>
                        );
                     })}
                  </div>
               </div>
            </ScrollArea>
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

export default function RentalSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>}>
      <RentalSearchContent />
    </Suspense>
  );
}
