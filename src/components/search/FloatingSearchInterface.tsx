
"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Search,
  Mic,
  RotateCcw,
  Sparkles,
  Check,
  Building2,
  ArrowRight,
  Home,
  Briefcase,
  Factory,
  Compass,
  Bed,
  Bath,
  MapPin,
  Banknote,
  Layers,
  ShieldCheck,
  EyeOff,
  Zap,
  Users,
  Maximize2,
  Car,
  Brain,
  Waves,
  Dumbbell,
  Shield,
  TreePine,
  Phone,
  Train,
  School,
  Hospital,
  ShoppingBag,
  Bus,
  Landmark,
  Wrench,
  Info,
  X,
  Clock,
  History,
  DoorOpen,
  Scale,
  FileCheck,
  ShieldAlert,
  TrendingUp,
  Palette,
  HardHat,
  Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingSearchInterfaceProps {
  trigger?: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const PROPERTY_TYPES = [
  { id: 'apt', label: 'Apartment', icon: Home },
  { id: 'villa', label: 'Villa', icon: Sparkles },
  { id: 'plot', label: 'Plot', icon: MapPin },
  { id: 'comm', label: 'Commercial', icon: Building2 },
  { id: 'office', label: 'Office', icon: Briefcase },
  { id: 'ind', label: 'Industrial', icon: Factory }
];

const AMENITIES = [
  { id: 'pool', label: 'Pool', icon: Waves },
  { id: 'gym', label: 'Gym', icon: Dumbbell },
  { id: 'security', label: 'Gated Security', icon: Shield },
  { id: 'backup', label: 'Power Backup', icon: Zap },
  { id: 'park', label: 'Park', icon: TreePine },
  { id: 'parking', label: 'Reserved Parking', icon: Car },
  { id: 'club', label: 'Clubhouse', icon: Users },
  { id: 'ev', label: 'EV Charging', icon: Zap },
  { id: 'water', label: 'Water Storage', icon: Wrench },
  { id: 'fire', label: 'Fire Alarm', icon: ShieldAlert }
];

const NEARBY = [
  { id: 'metro', label: 'Metro', icon: Train },
  { id: 'school', label: 'School', icon: School },
  { id: 'hospital', label: 'Hospital', icon: Hospital },
  { id: 'mall', label: 'Mall', icon: ShoppingBag },
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'bank', label: 'Bank/ATM', icon: Landmark }
];

const BHK_OPTIONS = ["1", "2", "3", "4", "5+", "Studio", "Duplex"];

export default function FloatingSearchInterface({ trigger, isOpen: controlledOpen, onOpenChange }: FloatingSearchInterfaceProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  
  // Tab State
  const [intent, setIntent] = useState<'buy' | 'rent' | 'lease'>('buy');

  // Filter States
  const [budget, setBudget] = useState([5, 2000]); // In Lakhs: 5L to 20Cr
  const [pricePerSqft, setPricePerSqft] = useState([1000, 100000]); // 1K to 1L
  const [selectedBHK, setSelectedBHK] = useState<string[]>(['3']);
  const [area, setArea] = useState({ min: '', max: '' });
  const [areaUnit, setAreaUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [radius, setRadius] = useState([5]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  
  // Quick Filters
  const [isRtm, setIsRtm] = useState(false);
  const [isUc, setIsUc] = useState(false);
  const [isRera, setIsRera] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [isAuthorityApproved, setIsAuthorityApproved] = useState(false);

  // Property Details State
  const [selectedType, setSelectedType] = useState('apt');
  const [propAge, setPropAge] = useState('any');
  const [furnishing, setFurnishing] = useState('any');
  const [facing, setFacing] = useState('any');
  const [floorPref, setFloorPref] = useState('any');

  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const toggleBHK = (val: string) => {
    setSelectedBHK(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };

  const toggleAmenity = (id: string) => {
    setSelectedAmenities(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]);
  };

  const handleReset = () => {
    setBudget([5, 2000]);
    setPricePerSqft([1000, 100000]);
    setSelectedBHK(['3']);
    setArea({ min: '', max: '' });
    setSelectedAmenities([]);
    setSelectedNearby([]);
    setIsRtm(false);
    setIsUc(false);
    setIsRera(false);
    setIsVerified(false);
    setIsSkipSeen(false);
    setIsAuthorityApproved(false);
    setSelectedType('apt');
    setPropAge('any');
    setFurnishing('any');
    setFacing('any');
    setFloorPref('any');
    setRadius([5]);
  };

  const formatPrice = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[1200px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-auto max-h-screen sm:max-h-[92vh] flex flex-col bg-white">
        
        {/* 🔝 STICKY HEADER: TITLE & TABS */}
        <div className="p-8 sm:px-14 sm:py-10 bg-white border-b sticky top-0 z-30 shrink-0">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <Search className="w-5 h-5" />
               </div>
               <DialogTitle className="text-3xl font-black tracking-tight text-slate-900">Advanced Search</DialogTitle>
            </div>
            
            {/* INTENT TABS */}
            <div className="bg-slate-100 p-1.5 rounded-2xl border flex items-center gap-1 shrink-0">
               {(['buy', 'rent', 'lease'] as const).map(p => (
                 <button
                   key={p}
                   onClick={() => setIntent(p)}
                   className={cn(
                     "px-8 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                     intent === p 
                       ? "bg-white text-slate-900 shadow-md" 
                       : "text-slate-400 hover:text-slate-600"
                   )}
                 >
                   {p}
                 </button>
               ))}
            </div>

            <div className="flex items-center gap-4">
               <Button variant="ghost" onClick={handleReset} className="text-[10px] font-black uppercase text-slate-400 hover:text-primary tracking-widest gap-2">
                  <RotateCcw className="w-4 h-4" /> Reset All
               </Button>
               <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all">
                  <X className="w-5 h-5" />
               </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8">
             <div className="relative flex-1 group w-full">
                <Input 
                  placeholder="City, Locality, or Project name..." 
                  className="h-16 pl-8 pr-14 rounded-[2rem] border-2 border-slate-100 bg-white shadow-sm text-xl font-medium text-slate-900 placeholder:text-slate-300 focus-visible:ring-primary/10 focus-visible:border-primary transition-all"
                />
                <button className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-colors">
                  <Mic className="w-6 h-6" />
                </button>
             </div>
             <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
                <div className="flex gap-3 min-w-max">
                  {[
                    { id: 'verified', label: 'Verified Only', icon: ShieldCheck, active: isVerified, action: () => setIsVerified(!isVerified) },
                    { id: 'rera', label: 'RERA Compliant', active: isRera, action: () => setIsRera(!isRera) },
                    { id: 'rtm', label: 'Ready Move', active: isRtm, action: () => setIsRtm(!isRtm) },
                    { id: 'skip', label: 'Skip Seen', active: isSkipSeen, action: () => setIsSkipSeen(!isSkipSeen) }
                  ].map(chip => (
                    <button 
                      key={chip.id}
                      onClick={chip.action}
                      className={cn(
                        "px-6 h-12 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border shadow-sm flex items-center gap-3",
                        chip.active 
                          ? "bg-primary text-white border-primary shadow-xl" 
                          : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                      )}
                    >
                      {chip.icon && <chip.icon className="w-4 h-4" />}
                      {chip.label}
                    </button>
                  ))}
                </div>
             </div>
          </div>
        </div>

        {/* 🟡 FILTERS BODY: NEUMORPHIC LAYERS */}
        <ScrollArea className="flex-1 bg-white">
          <div className="p-8 sm:px-14 sm:py-12 space-y-16">
            
            {/* CORE FILTERS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               
               {/* COLUMN 1: FINANCIALS */}
               <div className="space-y-12 p-10 bg-slate-50/50 rounded-[3rem] border border-slate-100 shadow-inner">
                  <div className="space-y-8">
                     <div className="flex justify-between items-center">
                        <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
                          <Banknote className="w-5 h-5 text-primary" /> Total Budget
                        </Label>
                        <Badge className="bg-primary text-white border-none font-black text-[11px] px-3 py-1 rounded-lg shadow-lg">
                          {formatPrice(budget[0])} – {formatPrice(budget[1])}
                        </Badge>
                     </div>
                     <Slider value={budget} onValueChange={setBudget} min={5} max={2000} step={5} />
                     <div className="flex gap-2">
                        {[
                          { l: "₹25L–50L", v: [25, 50] },
                          { l: "₹50L–1Cr", v: [50, 100] },
                          { l: "₹1Cr+", v: [100, 2000] }
                        ].map(p => (
                          <button key={p.l} onClick={() => setBudget(p.v)} className="px-3 py-1.5 bg-white border border-slate-100 rounded-lg text-[9px] font-black uppercase text-slate-500 hover:border-primary transition-all">{p.l}</button>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-8">
                     <div className="flex justify-between items-center">
                        <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
                          <TrendingUp className="w-5 h-5 text-primary" /> Price / Sq.ft
                        </Label>
                        <Badge variant="outline" className="bg-white border-slate-200 text-slate-900 font-black text-[11px] px-3 py-1 rounded-lg">
                          ₹{pricePerSqft[0]} – ₹{pricePerSqft[1]}
                        </Badge>
                     </div>
                     <Slider value={pricePerSqft} onValueChange={setPricePerSqft} min={1000} max={100000} step={500} />
                     <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-3">
                           <Brain className="w-5 h-5 text-primary" />
                           <span className="text-[10px] font-black uppercase tracking-tight text-slate-600">Show Undervalued Assets</span>
                        </div>
                        <Switch />
                     </div>
                  </div>
               </div>

               {/* COLUMN 2: SPECS & UNIT CONFIG */}
               <div className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-6">
                        <div className="flex items-center justify-between">
                           <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
                              <Maximize2 className="w-5 h-5 text-primary" /> Area
                           </Label>
                           <div className="flex bg-slate-100 p-1 rounded-lg scale-90">
                              <button onClick={() => setAreaUnit('sqft')} className={cn("px-3 py-1 rounded-md text-[8px] font-black uppercase tracking-widest", areaUnit === 'sqft' ? "bg-white shadow-sm" : "text-slate-400")}>Sq.Ft</button>
                              <button onClick={() => setAreaUnit('sqm')} className={cn("px-3 py-1 rounded-md text-[8px] font-black uppercase tracking-widest", areaUnit === 'sqm' ? "bg-white shadow-sm" : "text-slate-400")}>Sq.M</button>
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                           <Input placeholder="Min" type="number" className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
                           <Input placeholder="Max" type="number" className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
                        </div>
                     </div>

                     <div className="space-y-6">
                        <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
                           <Bed className="w-5 h-5 text-primary" /> Rooms (BHK)
                        </Label>
                        <div className="flex flex-wrap gap-2">
                           {BHK_OPTIONS.map(b => (
                             <button
                               key={b}
                               onClick={() => toggleBHK(b)}
                               className={cn(
                                 "w-11 h-11 rounded-xl border-2 transition-all flex items-center justify-center font-black text-xs",
                                 selectedBHK.includes(b) 
                                  ? "bg-primary border-primary text-white shadow-xl scale-110" 
                                  : "bg-white text-slate-400 border-slate-100"
                               )}
                             >
                               {b}
                             </button>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="p-10 bg-primary/5 rounded-[3rem] border-2 border-dashed border-primary/20 space-y-4">
                     <div className="flex items-center gap-3 text-primary mb-2">
                        <Sparkles className="w-6 h-6" />
                        <h4 className="text-lg font-black uppercase tracking-tight">AI Smart Signals</h4>
                     </div>
                     <div className="flex flex-wrap gap-2">
                        {['Best Value', 'Price Drop', 'Newly Listed', 'High ROI', 'Urgent Sale'].map(s => (
                          <Badge key={s} variant="outline" className="bg-white border-primary/20 text-primary font-black text-[9px] px-3 py-1.5 rounded-full cursor-pointer hover:bg-primary hover:text-white transition-all">
                             {s}
                          </Badge>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* ACCORDION SECTIONS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
               <Accordion type="multiple" className="space-y-6">
                  <AccordionItem value="details" className="border-none">
                     <AccordionTrigger className="p-8 bg-slate-50 rounded-[2rem] border hover:no-underline group">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-all shadow-sm">
                              <Building2 className="w-5 h-5" />
                           </div>
                           <div className="text-left">
                              <p className="font-black text-sm uppercase tracking-widest text-slate-900 leading-none">Property Artifacts</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Type, Age, Facing & Floor</p>
                           </div>
                        </div>
                     </AccordionTrigger>
                     <AccordionContent className="p-8 space-y-10">
                        <div className="grid grid-cols-2 gap-8">
                           <div className="space-y-3">
                              <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Property Type</Label>
                              <Select value={selectedType} onValueChange={setSelectedType}>
                                 <SelectTrigger className="h-11 rounded-xl bg-white border-slate-200 font-bold"><SelectValue /></SelectTrigger>
                                 <SelectContent className="rounded-xl border-none shadow-2xl">
                                    {PROPERTY_TYPES.map(t => (
                                      <SelectItem key={t.id} value={t.id} className="font-bold">{t.label}</SelectItem>
                                    ))}
                                 </SelectContent>
                              </Select>
                           </div>
                           <div className="space-y-3">
                              <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Furnishing</Label>
                              <Select value={furnishing} onValueChange={setFurnishing}>
                                 <SelectTrigger className="h-11 rounded-xl bg-white border-slate-200 font-bold"><SelectValue /></SelectTrigger>
                                 <SelectContent className="rounded-xl border-none shadow-2xl">
                                    <SelectItem value="any">Any Status</SelectItem>
                                    <SelectItem value="un">Unfurnished</SelectItem>
                                    <SelectItem value="semi">Semi-furnished</SelectItem>
                                    <SelectItem value="fully">Fully-furnished</SelectItem>
                                 </SelectContent>
                              </Select>
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                           <div className="space-y-3">
                              <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Asset Age</Label>
                              <Select value={propAge} onValueChange={setPropAge}>
                                 <SelectTrigger className="h-11 rounded-xl bg-white border-slate-200 font-bold"><SelectValue /></SelectTrigger>
                                 <SelectContent>
                                    <SelectItem value="any">New & Resale</SelectItem>
                                    <SelectItem value="new">Brand New</SelectItem>
                                    <SelectItem value="1-5">1-5 Years</SelectItem>
                                    <SelectItem value="5-10">5-10 Years</SelectItem>
                                    <SelectItem value="10+">10+ Years</SelectItem>
                                 </SelectContent>
                              </Select>
                           </div>
                           <div className="space-y-3">
                              <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Facing Hub</Label>
                              <Select value={facing} onValueChange={setFacing}>
                                 <SelectTrigger className="h-11 rounded-xl bg-white border-slate-200 font-bold"><SelectValue /></SelectTrigger>
                                 <SelectContent>
                                    <SelectItem value="any">Any Direction</SelectItem>
                                    <SelectItem value="East">East (Recommended)</SelectItem>
                                    <SelectItem value="West">West</SelectItem>
                                    <SelectItem value="North">North</SelectItem>
                                    <SelectItem value="South">South</SelectItem>
                                 </SelectContent>
                              </Select>
                           </div>
                        </div>
                     </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="status" className="border-none">
                     <AccordionTrigger className="p-8 bg-slate-50 rounded-[2rem] border hover:no-underline group">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-all shadow-sm">
                              <HardHat className="w-5 h-5" />
                           </div>
                           <div className="text-left">
                              <p className="font-black text-sm uppercase tracking-widest text-slate-900 leading-none">Project Lifecycle</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Status & Possession Date</p>
                           </div>
                        </div>
                     </AccordionTrigger>
                     <AccordionContent className="p-8 space-y-8">
                        <div className="grid grid-cols-1 gap-4">
                           {['Ready to Move', 'Under Construction', 'New Launch'].map(s => (
                             <div key={s} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border hover:border-primary transition-all group">
                                <Label className="font-black text-xs uppercase text-slate-700">{s}</Label>
                                <Checkbox className="w-5 h-5 rounded-md" />
                             </div>
                           ))}
                        </div>
                        <div className="space-y-3">
                           <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Max Possession Date</Label>
                           <Input type="date" className="h-12 rounded-xl" />
                        </div>
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>

               <Accordion type="multiple" className="space-y-6">
                  <AccordionItem value="amenities" className="border-none">
                     <AccordionTrigger className="p-8 bg-slate-50 rounded-[2rem] border hover:no-underline group">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-all shadow-sm">
                              <Zap className="w-5 h-5" />
                           </div>
                           <div className="text-left">
                              <p className="font-black text-sm uppercase tracking-widest text-slate-900 leading-none">Lifestyle & Comfort</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">10+ Premium Amenities</p>
                           </div>
                        </div>
                     </AccordionTrigger>
                     <AccordionContent className="p-8">
                        <div className="grid grid-cols-2 gap-3">
                           {AMENITIES.map(a => (
                             <button
                               key={a.id}
                               onClick={() => toggleAmenity(a.id)}
                               className={cn(
                                 "flex items-center gap-3 p-4 rounded-2xl border transition-all text-left",
                                 selectedAmenities.includes(a.id) ? "bg-primary/5 border-primary text-primary" : "bg-white border-slate-100 text-slate-500"
                               )}
                             >
                                <a.icon className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase">{a.label}</span>
                             </button>
                           ))}
                        </div>
                     </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="location" className="border-none">
                     <AccordionTrigger className="p-8 bg-slate-50 rounded-[2rem] border hover:no-underline group">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-all shadow-sm">
                              <MapPin className="w-5 h-5" />
                           </div>
                           <div className="text-left">
                              <p className="font-black text-sm uppercase tracking-widest text-slate-900 leading-none">Spatial Intelligence</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Search Radius & Connect Hubs</p>
                           </div>
                        </div>
                     </AccordionTrigger>
                     <AccordionContent className="p-8 space-y-10">
                        <div className="space-y-6">
                           <div className="flex justify-between items-center">
                              <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Search Radius (KM)</Label>
                              <Badge className="bg-primary text-white border-none font-black text-xs px-3 py-1 rounded-lg shadow-md">{radius[0]} KM</Badge>
                           </div>
                           <Slider value={radius} onValueChange={setRadius} min={1} max={25} step={1} />
                        </div>
                        <div className="space-y-4">
                           <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Neighborhood Proximity</Label>
                           <div className="grid grid-cols-2 gap-3">
                              {NEARBY.map(n => (
                                <button
                                  key={n.id}
                                  onClick={() => toggleNearby(n.id)}
                                  className={cn(
                                    "flex items-center gap-3 p-4 rounded-2xl border transition-all text-left",
                                    selectedNearby.includes(n.id) ? "bg-primary/5 border-primary text-primary" : "bg-white border-slate-100 text-slate-500"
                                  )}
                                >
                                   <n.icon className="w-4 h-4" />
                                   <span className="text-[10px] font-bold uppercase">{n.label}</span>
                                </button>
                              ))}
                           </div>
                        </div>
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>
            </div>

            {/* TRUST & LEGAL BAND */}
            <div className="p-10 bg-slate-50 border-2 border-dashed rounded-[3rem] flex flex-col md:flex-row items-center gap-10">
               <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center text-emerald-600 shadow-xl border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-10 h-10" />
               </div>
               <div className="flex-1 text-center md:text-left space-y-2">
                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">Legal & Compliance Hub</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">
                    By default, results include RERA-approved projects and verified ownership documents. Our technical panel performs 24-point audits on all featured listings.
                  </p>
               </div>
               <div className="flex flex-col gap-3 shrink-0">
                  <div className="flex items-center justify-between w-48 p-3 bg-white rounded-xl border border-slate-100">
                     <span className="text-[9px] font-black text-slate-400 uppercase">Bank Approved</span>
                     <Checkbox className="w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between w-48 p-3 bg-white rounded-xl border border-slate-100">
                     <span className="text-[9px] font-black text-slate-400 uppercase">Title Clear</span>
                     <Checkbox className="w-4 h-4" />
                  </div>
               </div>
            </div>

          </div>
        </ScrollArea>

        {/* 🔵 STICKY FOOTER: RESULTS & PRIMARY ACTION */}
        <div className="p-10 sm:px-14 sm:py-12 bg-white border-t relative z-20 flex flex-col sm:flex-row items-center justify-between gap-16 shrink-0 shadow-[0_-30px_60px_rgba(0,0,0,0.04)]">
           <div className="flex flex-col items-center sm:items-start space-y-2 group">
              <span className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em]">Intelligence Matrix Match</span>
              <div className="flex items-baseline gap-4">
                 <p className="text-7xl font-black text-slate-900 tracking-tighter leading-none animate-in fade-in slide-in-from-bottom-2">2,482</p>
                 <span className="text-3xl font-black text-primary uppercase tracking-[0.1em]">Results</span>
              </div>
           </div>
           
           <div className="flex items-center gap-16 w-full sm:w-auto">
              <button 
                onClick={handleReset}
                className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-all flex items-center gap-4 group"
              >
                <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" /> CLEAR ALL
              </button>
              
              <Button 
                className="flex-1 sm:flex-initial h-24 px-20 rounded-[3.5rem] font-black uppercase text-xl tracking-[0.25em] shadow-3xl shadow-primary/40 active:scale-[0.98] transition-all bg-primary hover:bg-primary/95 text-white gap-8 group"
                onClick={() => setOpen(false)}
              >
                APPLY INTELLIGENCE <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
