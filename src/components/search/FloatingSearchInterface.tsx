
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
  TrendingUp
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

const BHK_OPTIONS = ["1", "2", "3", "4", "5+"];
const BATH_OPTIONS = ["1", "2", "3", "4+"];
const AGE_OPTIONS = ["New Launch", "0-1 Years", "1-5 Years", "5-10 Years", "10+ Years"];

export default function FloatingSearchInterface({ trigger, isOpen: controlledOpen, onOpenChange }: FloatingSearchInterfaceProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  
  // Filter States
  const [budget, setBudget] = useState([10, 1000]); // In Lakhs
  const [pricePerSqft, setPricePerSqft] = useState([2000, 50000]);
  const [selectedBHK, setSelectedBHK] = useState<string[]>(['3']);
  const [selectedBath, setSelectedBath] = useState<string>('');
  const [selectedType, setSelectedType] = useState('apt');
  const [area, setArea] = useState({ min: '', max: '' });
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  
  // Quick Filters
  const [isRtm, setIsRtm] = useState(false);
  const [isUc, setIsUc] = useState(false);
  const [isRera, setIsRera] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);
  const [isAuthorityApproved, setIsAuthorityApproved] = useState(false);

  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const toggleBHK = (val: string) => {
    setSelectedBHK(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };

  const toggleAmenity = (id: string) => {
    setSelectedAmenities(prev => prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]);
  };

  const toggleNearby = (id: string) => {
    setSelectedNearby(prev => prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]);
  };

  const handleReset = () => {
    setBudget([10, 1000]);
    setPricePerSqft([2000, 50000]);
    setSelectedBHK(['3']);
    setSelectedBath('');
    setSelectedType('apt');
    setArea({ min: '', max: '' });
    setSelectedAmenities([]);
    setSelectedNearby([]);
    setIsRtm(false);
    setIsUc(false);
    setIsRera(false);
    setIsVerified(false);
    setIsSkipSeen(false);
    setIsAuthorityApproved(false);
  };

  const formatPrice = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  const formatSqft = (val: number) => {
    return `${val}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[1200px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-auto max-h-screen sm:max-h-[92vh] flex flex-col bg-white">
        
        {/* 🟢 HEADER: SEARCH & RESET (MIRRORING IMAGE) */}
        <div className="p-8 sm:p-12 bg-white space-y-10 shrink-0">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
             <div className="relative w-full md:w-[65%] group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center justify-center">
                   <Search className="w-6 h-6 text-primary group-focus-within:scale-110 transition-transform" />
                </div>
                <Input 
                  placeholder="City, Locality, or Project name..." 
                  className="h-16 pl-16 pr-14 rounded-[2rem] border-2 border-slate-100 bg-white shadow-sm text-xl font-medium text-slate-400 placeholder:text-slate-300 focus-visible:ring-primary/20 focus-visible:border-primary transition-all"
                />
                <button className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-colors">
                  <Mic className="w-6 h-6" />
                </button>
             </div>
             <Button 
                variant="outline" 
                onClick={handleReset} 
                className="h-14 px-8 rounded-2xl border-2 border-slate-100 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-primary hover:bg-primary/5 transition-all group"
              >
                <RotateCcw className="w-4 h-4 mr-3 group-hover:rotate-180 transition-transform duration-500" /> RESET ALL
              </Button>
          </div>

          <div className="space-y-6">
             <p className="text-[10px] font-black uppercase text-slate-300 tracking-[0.3em] px-1">Quick Intelligence Filters</p>
             <div className="flex flex-wrap gap-4">
                {[
                  { id: 'verified', label: 'Verified Only', icon: ShieldCheck, active: isVerified, action: () => setIsVerified(!isVerified) },
                  { id: 'rera', label: 'RERA Compliant', active: isRera, action: () => setIsRera(!isRera) },
                  { id: 'rtm', label: 'Ready Move', active: isRtm, action: () => setIsRtm(!isRtm) },
                  { id: 'uc', label: 'Under Const.', active: isUc, action: () => setIsUc(!isUc) },
                  { id: 'auth', label: 'Authority Approved', active: isAuthorityApproved, action: () => setIsAuthorityApproved(!isAuthorityApproved) },
                  { id: 'skip', label: 'Skip Seen', active: isSkipSeen, action: () => setIsSkipSeen(!isSkipSeen) }
                ].map(chip => (
                  <button 
                    key={chip.id}
                    onClick={chip.action}
                    className={cn(
                      "px-8 h-12 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] transition-all border shadow-sm flex items-center gap-3",
                      chip.active 
                        ? "bg-primary text-white border-primary shadow-xl" 
                        : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50 hover:border-slate-200"
                    )}
                  >
                    {chip.icon && <chip.icon className="w-4 h-4" />}
                    {chip.label}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* 🟡 FILTERS BODY: HIGH DENSITY MATRIX (MIRRORING IMAGE) */}
        <ScrollArea className="flex-1 px-8 sm:px-14 py-12 bg-white min-h-0 border-t border-slate-50">
          <div className="space-y-20 pb-20">
            
            {/* ROW 1: PRIMARY MATRIX */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 items-start">
               
               {/* TOTAL BUDGET */}
               <div className="space-y-8">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
                      <Banknote className="w-5 h-5 text-primary" /> Total Budget
                    </Label>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[10px] px-3 py-1.5 rounded-lg">
                      {formatPrice(budget[0])} – {formatPrice(budget[1])}
                    </Badge>
                  </div>
                  <div className="px-1 space-y-6">
                    <Slider value={budget} onValueChange={setBudget} min={5} max={2000} step={5} className="py-2" />
                    <div className="flex justify-between text-[9px] font-black text-slate-300 uppercase tracking-tighter">
                      <span>₹5L</span>
                      <span>₹20Cr</span>
                    </div>
                  </div>
               </div>

               {/* PRICE PER SQFT */}
               <div className="space-y-8">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-primary" /> Price / Sq.ft
                    </Label>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[10px] px-3 py-1.5 rounded-lg">
                      {formatSqft(pricePerSqft[0])} – {formatSqft(pricePerSqft[1])}
                    </Badge>
                  </div>
                  <div className="px-1 space-y-6">
                    <Slider value={pricePerSqft} onValueChange={setPricePerSqft} min={1000} max={100000} step={500} className="py-2" />
                    <div className="flex justify-between text-[9px] font-black text-slate-300 uppercase tracking-tighter">
                      <span>₹1K</span>
                      <span>₹1L</span>
                    </div>
                  </div>
               </div>

               {/* AREA RANGE (SOFT INPUTS) */}
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3 px-1">
                     <Maximize2 className="w-5 h-5 text-primary" /> Area (Sq.ft)
                  </Label>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="relative group">
                        <Input 
                          placeholder="Min" 
                          type="number" 
                          className="h-14 rounded-2xl bg-slate-50 border-none font-bold text-base shadow-inner px-6 text-slate-900 placeholder:text-slate-300" 
                          value={area.min} 
                          onChange={(e) => setArea({...area, min: e.target.value})} 
                        />
                     </div>
                     <div className="relative group">
                        <Input 
                          placeholder="Max" 
                          type="number" 
                          className="h-14 rounded-2xl bg-slate-50 border-none font-bold text-base shadow-inner px-6 text-slate-900 placeholder:text-slate-300" 
                          value={area.max} 
                          onChange={(e) => setArea({...area, max: e.target.value})} 
                        />
                     </div>
                  </div>
               </div>

               {/* BHK SELECTION (ROUND BUTTONS) */}
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3 px-1">
                     <Bed className="w-5 h-5 text-primary" /> Rooms (BHK)
                  </Label>
                  <div className="flex gap-3">
                     {BHK_OPTIONS.map(b => (
                       <button
                         key={b}
                         onClick={() => toggleBHK(b)}
                         className={cn(
                           "w-12 h-12 rounded-full border-2 transition-all flex items-center justify-center font-black text-xs shadow-sm",
                           selectedBHK.includes(b) 
                            ? "bg-primary border-primary text-white shadow-xl scale-110" 
                            : "bg-white text-slate-400 border-slate-100 hover:border-slate-300 hover:text-slate-600"
                         )}
                       >
                         {b}
                       </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* ROW 2: INTEGRATED LIFESTYLE & NEIGHBORHOOD */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 pt-12 border-t border-slate-100">
               <div className="space-y-10">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 flex items-center gap-4 px-1">
                     <Layers className="w-6 h-6 text-primary" /> Integrated Lifestyle
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                     {AMENITIES.map((a) => (
                       <div 
                         key={a.id} 
                         onClick={() => toggleAmenity(a.id)}
                         className={cn(
                           "flex items-center gap-4 p-5 rounded-[1.5rem] border-2 transition-all cursor-pointer group shadow-sm",
                           selectedAmenities.includes(a.id) 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-slate-50 bg-white text-slate-500 hover:border-slate-200"
                         )}
                       >
                          <a.icon className="w-6 h-6 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="text-[11px] font-black uppercase truncate tracking-tight">{a.label}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-10">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 flex items-center gap-4 px-1">
                     <MapPin className="w-6 h-6 text-primary" /> Neighborhood Intelligence
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                     {NEARBY.map((n) => (
                       <div 
                         key={n.id} 
                         onClick={() => toggleNearby(n.id)}
                         className={cn(
                           "flex items-center gap-4 p-5 rounded-[1.5rem] border-2 transition-all cursor-pointer group shadow-sm",
                           selectedNearby.includes(n.id) 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-slate-50 bg-white text-slate-500 hover:border-slate-200"
                         )}
                       >
                          <n.icon className="w-6 h-6 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="text-[11px] font-black uppercase truncate tracking-tight">{n.label}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* AI STRATEGY BLOCK (MIRRORING IMAGE STYLE) */}
            <div className="p-16 bg-slate-900 text-white rounded-[4rem] border-2 border-white/5 flex flex-col md:flex-row items-center gap-16 relative overflow-hidden shadow-3xl">
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full -mr-48 -mt-48 blur-[150px] pointer-events-none" />
               <div className="w-28 h-24 rounded-[2.5rem] bg-primary flex items-center justify-center shrink-0 shadow-2xl relative z-10 animate-pulse">
                  <Brain className="w-14 h-14 text-white" />
               </div>
               <div className="flex-1 text-center md:text-left relative z-10 space-y-3">
                  <p className="text-3xl font-black text-white leading-tight uppercase tracking-[0.1em]">AI Market Strategy</p>
                  <p className="text-xl text-slate-400 font-light italic leading-relaxed max-w-2xl">
                    "Configuring these filters isolates the top 1.5% of high-yield properties in your selected city. Currently, demand for this segment is trending upwards by +18%."
                  </p>
               </div>
               <Button className="h-16 px-14 rounded-2xl font-black uppercase text-sm tracking-widest bg-white text-slate-900 hover:bg-slate-100 shrink-0 relative z-10 transition-all hover:scale-105 active:scale-95 shadow-3xl">Refine Match</Button>
            </div>
          </div>
        </ScrollArea>

        {/* 🔵 FOOTER: RESULTS & PRIMARY ACTION (EXACT MIRROR) */}
        <div className="p-10 sm:p-14 bg-white border-t relative z-20 flex flex-col sm:flex-row items-center justify-between gap-16 shrink-0 shadow-[0_-30px_60px_rgba(0,0,0,0.04)]">
           <div className="flex flex-col items-center sm:items-start space-y-2 group">
              <span className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em]">Data Points Synced</span>
              <div className="flex items-baseline gap-4">
                 <p className="text-7xl font-black text-slate-900 tracking-tighter leading-none">2,482</p>
                 <span className="text-3xl font-black text-primary uppercase tracking-[0.1em]">Results</span>
              </div>
           </div>
           
           <div className="flex items-center gap-16 w-full sm:w-auto">
              <button 
                onClick={handleReset}
                className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-all flex items-center gap-4 group"
              >
                <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" /> CLEAR FILTERS
              </button>
              
              <Button 
                className="flex-1 sm:flex-initial h-24 px-24 rounded-[3.5rem] font-black uppercase text-xl tracking-[0.25em] shadow-3xl shadow-primary/40 active:scale-[0.98] transition-all bg-primary hover:bg-primary/95 text-white gap-8 group"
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
