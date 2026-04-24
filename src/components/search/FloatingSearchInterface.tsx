"use client";

import { useState } from 'react';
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
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
  Bed,
  MapPin,
  Banknote,
  ShieldCheck,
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
  ShieldAlert,
  TrendingUp,
  Palette,
  HardHat,
  Loader2,
  Plane,
  Leaf,
  Trash2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface FloatingSearchInterfaceProps {
  trigger?: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const PROPERTY_TYPES = [
  { id: 'apt', label: 'Apartment', icon: Home },
  { id: 'villa', label: 'Villa', icon: Sparkles },
  { id: 'plot', label: 'Plot', icon: MapPin },
  { id: 'independent', label: 'Independent House', icon: Home },
  { id: 'comm', label: 'Commercial Property', icon: Building2 },
  { id: 'office', label: 'Office', icon: Briefcase },
  { id: 'ind', label: 'Industrial', icon: Factory },
  { id: 'agri', label: 'Agricultural', icon: Leaf }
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
  { id: 'airport', label: 'Airport', icon: Plane },
  { id: 'school', label: 'School', icon: School },
  { id: 'hospital', label: 'Hospital', icon: Hospital },
  { id: 'mall', label: 'Mall', icon: ShoppingBag },
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'bank', label: 'Bank/ATM', icon: Landmark }
];

const BHK_OPTIONS = [
  { val: "1", label: "1 BHK" },
  { val: "2", label: "2 BHK" },
  { val: "3", label: "3 BHK" },
  { val: "4", label: "4 BHK" },
  { val: "5+", label: "5+ BHK" },
  { val: "Studio", label: "Studio" },
  { val: "Duplex", label: "Duplex" }
];

export default function FloatingSearchInterface({ trigger, isOpen: controlledOpen, onOpenChange }: FloatingSearchInterfaceProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  
  // States
  const [intent, setIntent] = useState<'buy' | 'rent' | 'lease'>('buy');
  const [budget, setBudget] = useState([50, 500]);
  const [pricePerSqft, setPricePerSqft] = useState([5000, 25000]);
  const [selectedBHK, setSelectedBHK] = useState<string[]>(['3']);
  const [areaUnit, setAreaUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [radius, setRadius] = useState([5]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  const [isRera, setIsRera] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isRtm, setIsRtm] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [selectedType, setSelectedType] = useState('apt');
  const [postedBy, setPostedBy] = useState('all');
  const [isSearching, setIsSearching] = useState(false);

  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const handleReset = () => {
    setBudget([50, 500]);
    setPricePerSqft([5000, 25000]);
    setSelectedBHK(['3']);
    setSelectedAmenities([]);
    setSelectedNearby([]);
    setIsRera(false);
    setIsVerified(false);
    setIsRtm(false);
    setIsSkipSeen(false);
    setSelectedType('apt');
    setPostedBy('all');
  };

  const formatPrice = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[1000px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-[90vh] flex flex-col bg-white">
        
        {/* 🔝 STICKY HEADER */}
        <div className="px-6 py-4 sm:px-10 sm:py-6 bg-white border-b sticky top-0 z-50 shrink-0">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Search className="w-4 h-4" />
               </div>
               <DialogTitle className="text-lg font-black tracking-tight text-slate-900">Advanced Search</DialogTitle>
            </div>
            
            <div className="bg-slate-100 p-1 rounded-xl border flex items-center gap-1 shrink-0">
               {(['buy', 'rent', 'lease'] as const).map(p => (
                 <button
                   key={p}
                   onClick={() => setIntent(p)}
                   className={cn(
                     "px-6 h-8 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
                     intent === p ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                   )}
                 >
                   {p}
                 </button>
               ))}
            </div>

            <div className="flex items-center gap-2">
               <Button variant="ghost" size="sm" onClick={handleReset} className="h-8 text-[9px] font-black uppercase text-slate-400 hover:text-primary gap-1.5 border border-slate-100 rounded-xl px-4">
                  <RotateCcw className="w-3.5 h-3.5" /> RESET ALL
               </Button>
               <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100">
                  <X className="w-4 h-4" />
               </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
             <div className="relative flex-1 group w-full">
                <Input 
                  placeholder="City, Locality, or Project name..." 
                  className="h-10 pl-6 pr-12 rounded-xl border-2 border-slate-100 bg-white text-sm font-medium"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
             </div>
             <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
                <div className="flex gap-2 min-w-max">
                  {[
                    { id: 'verified', label: 'Verified Only', icon: ShieldCheck, active: isVerified, action: () => setIsVerified(!isVerified) },
                    { id: 'rera', label: 'RERA Compliant', active: isRera, action: () => setIsRera(!isRera) },
                    { id: 'rtm', label: 'Ready to Move', active: isRtm, action: () => setIsRtm(!isRtm) },
                    { id: 'skip', label: 'Skip Already Seen', active: isSkipSeen, action: () => setIsSkipSeen(!isSkipSeen) }
                  ].map(chip => (
                    <button 
                      key={chip.id}
                      onClick={chip.action}
                      className={cn(
                        "px-3 h-8 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border shadow-sm flex items-center gap-2",
                        chip.active ? "bg-primary text-white border-primary shadow-md" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                      )}
                    >
                      {chip.icon && <chip.icon className="w-3 h-3" />}
                      {chip.label}
                    </button>
                  ))}
                </div>
             </div>
          </div>
        </div>

        {/* 📊 SCROLLABLE CONTENT BODY */}
        <div 
          className="flex-1 overflow-y-auto bg-white overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="px-6 py-6 sm:px-10 sm:py-8 space-y-8">
            
            {/* CORE FILTERS ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
               {/* BUDGET */}
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                     <Label className="text-[12px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2">
                       <Banknote className="w-4 h-4 text-primary" /> Total Budget
                     </Label>
                     <Badge className="bg-primary/10 text-primary border-none font-bold text-[10px]">
                       {formatPrice(budget[0])} – {formatPrice(budget[1])}
                     </Badge>
                  </div>
                  <Slider value={budget} onValueChange={setBudget} min={5} max={2000} step={5} />
               </div>

               {/* PRICE PER SQFT */}
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                     <Label className="text-[12px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2">
                       <TrendingUp className="w-4 h-4 text-primary" /> Price / Sq.ft
                     </Label>
                     <Badge variant="outline" className="text-[10px] font-bold border-slate-200">
                       ₹{(pricePerSqft[0]/1000).toFixed(1)}k – ₹{(pricePerSqft[1]/1000).toFixed(1)}k
                     </Badge>
                  </div>
                  <Slider value={pricePerSqft} onValueChange={setPricePerSqft} min={1000} max={100000} step={500} />
               </div>

               {/* AREA */}
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                     <Label className="text-[12px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2">
                        <Maximize2 className="w-4 h-4 text-primary" /> Area ({areaUnit === 'sqft' ? 'Sq.ft' : 'Sq.m'})
                     </Label>
                     <div className="flex bg-slate-100 p-0.5 rounded-lg scale-90">
                        <button onClick={() => setAreaUnit('sqft')} className={cn("px-2 py-0.5 rounded-md text-[8px] font-black uppercase", areaUnit === 'sqft' ? "bg-white shadow-sm text-slate-900" : "text-slate-400")}>Sq.Ft</button>
                        <button onClick={() => setAreaUnit('sqm')} className={cn("px-2 py-0.5 rounded-md text-[8px] font-black uppercase", areaUnit === 'sqm' ? "bg-white shadow-sm text-slate-900" : "text-slate-400")}>Sq.M</button>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                     <Input placeholder="Min" type="number" className="h-10 text-xs font-bold bg-slate-50 border-none shadow-inner" />
                     <Input placeholder="Max" type="number" className="h-10 text-xs font-bold bg-slate-50 border-none shadow-inner" />
                  </div>
               </div>

               {/* BHK */}
               <div className="space-y-4">
                  <Label className="text-[12px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2">
                     <Bed className="w-4 h-4 text-primary" /> Rooms (BHK)
                  </Label>
                  <TooltipProvider>
                    <div className="flex flex-wrap gap-1.5">
                       {BHK_OPTIONS.map(b => (
                         <Tooltip key={b.val}>
                           <TooltipTrigger asChild>
                             <button
                               onClick={() => setSelectedBHK(prev => prev.includes(b.val) ? prev.filter(v => v !== b.val) : [...prev, b.val])}
                               className={cn(
                                 "h-9 px-3 rounded-full border-2 text-[10px] font-black transition-all flex items-center justify-center min-w-[36px]",
                                 selectedBHK.includes(b.val) ? "bg-primary text-white border-primary shadow-lg" : "bg-white text-slate-400 border-slate-100 hover:border-slate-300"
                               )}
                             >
                               {b.val}
                             </button>
                           </TooltipTrigger>
                           <TooltipContent className="rounded-lg bg-slate-900 text-white text-[10px] font-bold uppercase border-none px-2 py-1">
                             {b.label}
                           </TooltipContent>
                         </Tooltip>
                       ))}
                    </div>
                  </TooltipProvider>
               </div>
            </div>

            {/* EXPANDABLE ACCORDIONS */}
            <Accordion type="multiple" defaultValue={['details']} className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <AccordionItem value="details" className="border rounded-3xl bg-slate-50/50 overflow-hidden shadow-sm">
                  <AccordionTrigger className="px-8 py-5 hover:no-underline hover:bg-slate-100/50 transition-all">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
                           <Building2 className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] font-black uppercase tracking-widest text-slate-900">Property Details</span>
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-8 pb-8 space-y-6">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <Label className="text-[10px] font-black uppercase text-slate-400">Classification</Label>
                           <Select value={selectedType} onValueChange={setSelectedType}>
                              <SelectTrigger className="h-10 bg-white text-xs font-bold border-slate-100"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-xl border-none shadow-2xl">
                                 {PROPERTY_TYPES.map(t => <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>)}
                              </SelectContent>
                           </Select>
                        </div>
                        <div className="space-y-2">
                           <Label className="text-[10px] font-black uppercase text-slate-400">Facing</Label>
                           <Select defaultValue="any">
                              <SelectTrigger className="h-10 bg-white text-xs font-bold border-slate-100"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-xl border-none shadow-2xl">
                                 <SelectItem value="any">Any</SelectItem>
                                 <SelectItem value="East">East</SelectItem>
                                 <SelectItem value="West">West</SelectItem>
                                 <SelectItem value="North">North</SelectItem>
                                 <SelectItem value="South">South</SelectItem>
                              </SelectContent>
                           </Select>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <Label className="text-[10px] font-black uppercase text-slate-400">Added By</Label>
                           <Select value={postedBy} onValueChange={setPostedBy}>
                              <SelectTrigger className="h-10 bg-white text-xs font-bold border-slate-100"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-xl border-none shadow-2xl">
                                 <SelectItem value="all">All</SelectItem>
                                 <SelectItem value="owner">Owner</SelectItem>
                                 <SelectItem value="agent">Agent</SelectItem>
                                 <SelectItem value="builder">Builder</SelectItem>
                              </SelectContent>
                           </Select>
                        </div>
                        <div className="space-y-2">
                           <Label className="text-[10px] font-black uppercase text-slate-400">Furnishing</Label>
                           <Select defaultValue="any">
                              <SelectTrigger className="h-10 bg-white text-xs font-bold border-slate-100"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-xl border-none shadow-2xl">
                                 <SelectItem value="any">Any</SelectItem>
                                 <SelectItem value="un">Unfurnished</SelectItem>
                                 <SelectItem value="semi">Semi</SelectItem>
                                 <SelectItem value="fully">Fully</SelectItem>
                              </SelectContent>
                           </Select>
                        </div>
                     </div>
                  </AccordionContent>
               </AccordionItem>

               <AccordionItem value="lifestyle" className="border rounded-3xl bg-slate-50/50 overflow-hidden shadow-sm">
                  <AccordionTrigger className="px-8 py-5 hover:no-underline hover:bg-slate-100/50 transition-all">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
                           <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] font-black uppercase tracking-widest text-slate-900">Lifestyle Grid</span>
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-8 pb-8">
                     <ScrollArea className="h-48 pr-4">
                        <div className="grid grid-cols-2 gap-2">
                           {AMENITIES.map(a => (
                             <button
                               key={a.id}
                               onClick={() => setSelectedAmenities(prev => prev.includes(a.id) ? prev.filter(v => v !== a.id) : [...prev, a.id])}
                               className={cn(
                                 "flex items-center gap-3 p-3 rounded-xl border text-left transition-all",
                                 selectedAmenities.includes(a.id) ? "bg-primary/5 border-primary text-primary" : "bg-white border-slate-100 text-slate-500 hover:border-slate-200"
                               )}
                             >
                                <a.icon className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase">{a.label}</span>
                             </button>
                           ))}
                        </div>
                     </ScrollArea>
                  </AccordionContent>
               </AccordionItem>
            </Accordion>

            {/* LOCATION INTEL */}
            <div className="space-y-6 pt-4">
               <div className="flex items-center justify-between">
                  <h4 className="text-[13px] font-black uppercase tracking-tight flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" /> Neighborhood Intelligence
                  </h4>
                  <Badge className="bg-slate-100 text-slate-600 border-none font-bold text-[10px] px-3">Sync Radius: {radius[0]} KM</Badge>
               </div>
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                     <Slider value={radius} onValueChange={setRadius} min={1} max={25} step={1} />
                     <div className="flex flex-wrap gap-2">
                        {NEARBY.map(n => (
                           <button
                             key={n.id}
                             onClick={() => setSelectedNearby(prev => prev.includes(n.id) ? prev.filter(v => v !== n.id) : [...prev, n.id])}
                             className={cn(
                               "px-4 h-9 rounded-xl border flex items-center gap-3 transition-all",
                               selectedNearby.includes(n.id) ? "bg-primary/5 border-primary text-primary shadow-sm" : "bg-white border-slate-100 text-slate-400 hover:bg-slate-100"
                             )}
                           >
                              <n.icon className="w-3.5 h-3.5" />
                              <span className="text-[9px] font-black uppercase">{n.label}</span>
                           </button>
                        ))}
                     </div>
                  </div>
                  <div className="p-8 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/20 flex gap-6 items-center">
                     <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                        <Brain className="w-6 h-6" />
                     </div>
                     <p className="text-xs text-slate-600 font-medium leading-relaxed italic">
                        "Location matching considers real-time traffic data, airport connectivity, and peak-hour commute cycles to major employment centers."
                     </p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* 🔻 STICKY FOOTER */}
        <div className="px-6 py-4 sm:px-10 bg-slate-50 border-t sticky bottom-0 z-50 shrink-0 flex items-center justify-between gap-6 shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
           <div className="flex flex-col">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Data Points Synced</span>
              <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter leading-none">2,482 <span className="text-[10px] font-bold text-primary ml-1 uppercase">RESULTS</span></p>
           </div>
           
           <div className="flex items-center gap-6">
              <button 
                onClick={handleReset}
                className="hidden sm:flex text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all items-center gap-2 group"
              >
                <RotateCcw className="w-3.5 h-3.5 group-hover:rotate-180 transition-all duration-500" /> Clear Filters
              </button>
              
              <Button 
                className="h-10 px-8 rounded-xl font-black uppercase text-[10px] tracking-[0.1em] shadow-lg shadow-primary/20 active:scale-95 transition-all bg-primary hover:bg-primary/95 text-white gap-3 group"
                onClick={() => setOpen(false)}
                disabled={isSearching}
              >
                {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : "APPLY INTELLIGENCE"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
