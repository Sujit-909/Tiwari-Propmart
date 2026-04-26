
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
      <DialogContent className="max-w-[1000px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-[85vh] flex flex-col bg-white">
        
        {/* 🔝 STICKY HEADER */}
        <div className="px-6 py-3 sm:px-10 sm:py-5 bg-white border-b sticky top-0 z-50 shrink-0">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Search className="w-4 h-4" />
               </div>
               <DialogTitle className="text-lg font-black tracking-tight text-slate-900 uppercase">Advanced Intelligence</DialogTitle>
            </div>
            
            <div className="bg-slate-100 p-0.5 rounded-xl border flex items-center gap-1 shrink-0">
               {(['buy', 'rent', 'lease'] as const).map(p => (
                 <button
                   key={p}
                   onClick={() => setIntent(p)}
                   className={cn(
                     "px-5 h-7 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
                     intent === p ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                   )}
                 >
                   {p}
                 </button>
               ))}
            </div>

            <div className="flex items-center gap-2">
               <Button variant="outline" size="sm" onClick={handleReset} className="h-7 text-[8px] font-black uppercase text-slate-400 hover:text-primary gap-1 border border-slate-100 rounded-xl px-3">
                  <RotateCcw className="w-3 h-3" /> RESET
               </Button>
               <button onClick={() => setOpen(false)} className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100">
                  <X className="w-4 h-4" />
               </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
             <div className="relative flex-1 group w-full">
                <Input 
                  placeholder="City, Locality, or Project name..." 
                  className="h-9 pl-5 pr-10 rounded-xl border-2 border-slate-100 bg-white text-xs font-medium"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
             </div>
             <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
                <div className="flex gap-1.5 min-w-max">
                  {[
                    { id: 'verified', label: 'Verified', icon: ShieldCheck, active: isVerified, action: () => setIsVerified(!isVerified) },
                    { id: 'rera', label: 'RERA', active: isRera, action: () => setIsRera(!isRera) },
                    { id: 'rtm', label: 'RTM', active: isRtm, action: () => setIsRtm(!isRtm) },
                    { id: 'skip', label: 'Skip Already Seen', active: isSkipSeen, action: () => setIsSkipSeen(!isSkipSeen) }
                  ].map(chip => (
                    <button 
                      key={chip.id}
                      onClick={chip.action}
                      className={cn(
                        "px-2.5 h-7 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all border shadow-sm flex items-center gap-1.5",
                        chip.active ? "bg-primary text-white border-primary" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                      )}
                    >
                      <div className={cn("w-2.5 h-2.5 rounded-full border flex items-center justify-center shrink-0", chip.active ? "border-white" : "border-slate-300")}>
                        {chip.active && <div className="w-1 h-1 rounded-full bg-white" />}
                      </div>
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
          <div className="px-6 py-6 sm:px-10 sm:py-6 space-y-6">
            
            {/* CORE FILTERS ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
               {/* BUDGET */}
               <div className="space-y-3">
                  <div className="flex justify-between items-center">
                     <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1.5 leading-none">
                       <Banknote className="w-3.5 h-3.5 text-primary" /> Budget
                     </Label>
                     <Badge className="bg-primary/10 text-primary border-none font-bold text-[9px] py-0.5 px-2">
                       {formatPrice(budget[0])} – {formatPrice(budget[1])}
                     </Badge>
                  </div>
                  <Slider value={budget} onValueChange={setBudget} min={5} max={2000} step={5} />
               </div>

               {/* PRICE PER SQFT */}
               <div className="space-y-3">
                  <div className="flex justify-between items-center">
                     <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1.5 leading-none">
                       <TrendingUp className="w-3.5 h-3.5 text-primary" /> Price/Sq.ft
                     </Label>
                     <Badge variant="outline" className="text-[9px] font-bold border-slate-200 py-0.5 px-2">
                       ₹{(pricePerSqft[0]/1000).toFixed(1)}k – ₹{(pricePerSqft[1]/1000).toFixed(1)}k
                     </Badge>
                  </div>
                  <Slider value={pricePerSqft} onValueChange={setPricePerSqft} min={1000} max={100000} step={500} />
               </div>

               {/* AREA */}
               <div className="space-y-3">
                  <div className="flex items-center justify-between">
                     <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1.5 leading-none">
                        <Maximize2 className="w-3.5 h-3.5 text-primary" /> Area
                     </Label>
                     <div className="flex bg-slate-100 p-0.5 rounded-lg scale-75 origin-right">
                        <button onClick={() => setAreaUnit('sqft')} className={cn("px-2 py-0.5 rounded-md text-[8px] font-black uppercase", areaUnit === 'sqft' ? "bg-white shadow-sm text-slate-900" : "text-slate-400")}>Sq.Ft</button>
                        <button onClick={() => setAreaUnit('sqm')} className={cn("px-2 py-0.5 rounded-md text-[8px] font-black uppercase", areaUnit === 'sqm' ? "bg-white shadow-sm text-slate-900" : "text-slate-400")}>Sq.M</button>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                     <Input placeholder="Min" type="number" className="h-8 text-[11px] font-bold bg-slate-50 border-none shadow-inner px-2" />
                     <Input placeholder="Max" type="number" className="h-8 text-[11px] font-bold bg-slate-50 border-none shadow-inner px-2" />
                  </div>
               </div>

               {/* BHK */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1.5 leading-none">
                     <Bed className="w-3.5 h-3.5 text-primary" /> Rooms (BHK)
                  </Label>
                  <div className="flex flex-wrap gap-1">
                     {BHK_OPTIONS.map(b => (
                        <button
                          key={b.val}
                          onClick={() => setSelectedBHK(prev => prev.includes(b.val) ? prev.filter(v => v !== b.val) : [...prev, b.val])}
                          className={cn(
                            "h-7 px-2 rounded-lg border text-[8px] font-black transition-all flex items-center justify-center min-w-[32px] uppercase",
                            selectedBHK.includes(b.val) ? "bg-primary text-white border-primary shadow-sm" : "bg-white text-slate-400 border-slate-100 hover:border-slate-300"
                          )}
                        >
                          {b.label}
                        </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* EXPANDABLE ACCORDIONS */}
            <Accordion type="multiple" defaultValue={['details']} className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <AccordionItem value="details" className="border rounded-2xl bg-slate-50/50 overflow-hidden shadow-sm">
                  <AccordionTrigger className="px-6 py-3 hover:no-underline hover:bg-slate-100/50 transition-all text-left">
                     <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
                           <Building2 className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-widest text-slate-900">Property details</span>
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 space-y-4 pt-2">
                     <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                           <Label className="text-[9px] font-black uppercase text-slate-400">Classification</Label>
                           <Select value={selectedType} onValueChange={setSelectedType}>
                              <SelectTrigger className="h-8 bg-white text-[10px] font-bold border-slate-100"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-xl border-none shadow-2xl">
                                 {PROPERTY_TYPES.map(t => <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>)}
                              </SelectContent>
                           </Select>
                        </div>
                        <div className="space-y-1.5">
                           <Label className="text-[9px] font-black uppercase text-slate-400">Facing</Label>
                           <Select defaultValue="any">
                              <SelectTrigger className="h-8 bg-white text-[10px] font-bold border-slate-100"><SelectValue /></SelectTrigger>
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
                     <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                           <Label className="text-[9px] font-black uppercase text-slate-400">Added By</Label>
                           <Select value={postedBy} onValueChange={setPostedBy}>
                              <SelectTrigger className="h-8 bg-white text-[10px] font-bold border-slate-100"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-xl border-none shadow-2xl">
                                 <SelectItem value="all">All</SelectItem>
                                 <SelectItem value="owner">Owner</SelectItem>
                                 <SelectItem value="agent">Agent</SelectItem>
                                 <SelectItem value="builder">Builder</SelectItem>
                              </SelectContent>
                           </Select>
                        </div>
                        <div className="space-y-1.5">
                           <Label className="text-[9px] font-black uppercase text-slate-400">Furnishing</Label>
                           <Select defaultValue="any">
                              <SelectTrigger className="h-8 bg-white text-[10px] font-bold border-slate-100"><SelectValue /></SelectTrigger>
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

               <AccordionItem value="lifestyle" className="border rounded-2xl bg-slate-50/50 overflow-hidden shadow-sm">
                  <AccordionTrigger className="px-6 py-3 hover:no-underline hover:bg-slate-100/50 transition-all text-left">
                     <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
                           <Zap className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-widest text-slate-900">Lifestyle Grid</span>
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2">
                     <ScrollArea className="h-32 pr-2">
                        <div className="grid grid-cols-2 gap-1.5">
                           {AMENITIES.map(a => (
                             <button
                               key={a.id}
                               onClick={() => setSelectedAmenities(prev => prev.includes(a.id) ? prev.filter(v => v !== a.id) : [...prev, a.id])}
                               className={cn(
                                 "flex items-center gap-2 p-2 rounded-lg border text-left transition-all",
                                 selectedAmenities.includes(a.id) ? "bg-primary/5 border-primary text-primary" : "bg-white border-slate-100 text-slate-500 hover:border-slate-200"
                               )}
                             >
                                <a.icon className="w-3 h-3" />
                                <span className="text-[9px] font-bold uppercase">{a.label}</span>
                             </button>
                           ))}
                        </div>
                     </ScrollArea>
                  </AccordionContent>
               </AccordionItem>
            </Accordion>

            {/* LOCATION INTEL */}
            <div className="space-y-4 pt-2">
               <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-black uppercase tracking-tight flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Geo Intel
                  </h4>
                  <Badge className="bg-slate-100 text-slate-600 border-none font-bold text-[9px] px-2 py-0.5">Radius: {radius[0]} KM</Badge>
               </div>
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                     <Slider value={radius} onValueChange={setRadius} min={1} max={25} step={1} />
                     <div className="flex flex-wrap gap-1.5">
                        {NEARBY.map(n => (
                           <button
                             key={n.id}
                             onClick={() => setSelectedNearby(prev => prev.includes(n.id) ? prev.filter(v => v !== n.id) : [...prev, n.id])}
                             className={cn(
                               "px-3 h-7 rounded-lg border flex items-center gap-2 transition-all",
                               selectedNearby.includes(n.id) ? "bg-primary/5 border-primary text-primary shadow-sm" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-100"
                             )}
                           >
                              <n.icon className="w-3 h-3" />
                              <span className="text-[8px] font-black uppercase">{n.label}</span>
                           </button>
                        ))}
                     </div>
                  </div>
                  <div className="lg:col-span-5 p-4 bg-primary/5 rounded-[1.5rem] border-2 border-dashed border-primary/20 flex gap-4 items-center">
                     <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                        <Brain className="w-4 h-4" />
                     </div>
                     <p className="text-[10px] text-slate-600 font-medium leading-relaxed italic">
                        "Optimized for real-time traffic and connectivity cycles."
                     </p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* 🔻 STICKY FOOTER */}
        <div className="px-6 py-3 sm:px-10 bg-slate-50 border-t sticky bottom-0 z-50 shrink-0 flex items-center justify-between gap-6 shadow-inner">
           <div className="flex flex-col">
              <span className="text-[6px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Data Points</span>
              <p className="text-xl font-black text-slate-900 tracking-tighter leading-none uppercase">2,482 <span className="text-[7px] font-bold text-primary ml-0.5">RESULTS</span></p>
           </div>
           
           <div className="flex items-center gap-4">
              <button 
                onClick={handleReset}
                className="hidden sm:flex text-[8px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all items-center gap-1.5 group"
              >
                <RotateCcw className="w-3 h-3 group-hover:rotate-180 transition-all duration-500" /> Clear
              </button>
              
              <Button 
                className="h-9 px-6 rounded-xl font-black uppercase text-[9px] tracking-[0.1em] shadow-lg shadow-primary/20 active:scale-95 transition-all bg-primary hover:bg-primary/95 text-white gap-2 group"
                onClick={() => setOpen(false)}
                disabled={isSearching}
              >
                {isSearching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "SEARCH"}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
