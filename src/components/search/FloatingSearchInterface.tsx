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
const BALCONY_OPTIONS = ["None", "1", "2", "3+"];
const AGE_OPTIONS = ["New Launch", "0-1 Years", "1-5 Years", "5-10 Years", "10+ Years"];
const FACING_DIRECTIONS = ["East", "West", "North", "South", "North-East", "North-West", "South-East", "South-West"];
const OWNERSHIP_TYPES = ["Freehold", "Leasehold", "Power of Attorney", "Co-operative Society"];

export default function FloatingSearchInterface({ trigger, isOpen: controlledOpen, onOpenChange }: FloatingSearchInterfaceProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  
  // Filter States
  const [budget, setBudget] = useState([10, 1000]); // In Lakhs
  const [pricePerSqft, setPricePerSqft] = useState([2000, 50000]);
  const [selectedBHK, setSelectedBHK] = useState<string[]>(['3']);
  const [selectedBath, setSelectedBath] = useState<string>('');
  const [selectedBalcony, setSelectedBalcony] = useState<string>('');
  const [selectedType, setSelectedType] = useState('apt');
  const [furnishing, setFurnishing] = useState<string[]>([]);
  const [propertyAge, setPropertyAge] = useState<string>('');
  const [facing, setFacing] = useState<string>('');
  const [ownership, setOwnership] = useState<string>('');
  const [availability, setAvailability] = useState<string>('all');
  const [postedBy, setPostedBy] = useState('all');
  const [area, setArea] = useState({ min: '', max: '' });
  const [floor, setFloor] = useState({ level: '', total: '' });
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
    setSelectedBHK([]);
    setSelectedBath('');
    setSelectedBalcony('');
    setSelectedType('apt');
    setFurnishing([]);
    setPropertyAge('');
    setFacing('');
    setOwnership('');
    setAvailability('all');
    setPostedBy('all');
    setArea({ min: '', max: '' });
    setFloor({ level: '', total: '' });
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
    if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
    return `₹${val}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[1100px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-auto max-h-screen sm:max-h-[92vh] flex flex-col bg-white">
        
        {/* 🟢 HEADER: SEARCH & RESET */}
        <div className="p-8 sm:p-10 bg-white space-y-8 shrink-0">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
             <div className="relative w-full md:w-[60%] group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary w-6 h-6 group-focus-within:scale-110 transition-transform" />
                <Input 
                  placeholder="City, Locality, or Project name..." 
                  className="h-16 pl-16 pr-14 rounded-[1.25rem] border-2 border-slate-100 bg-white shadow-sm text-lg font-medium focus-visible:ring-primary/20 focus-visible:border-primary transition-all"
                />
                <button className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                  <Mic className="w-6 h-6" />
                </button>
             </div>
             <Button 
                variant="outline" 
                onClick={handleReset} 
                className="h-16 px-8 rounded-2xl border-2 border-slate-100 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-primary hover:bg-primary/5 transition-all group"
              >
                <RotateCcw className="w-4 h-4 mr-3 group-hover:rotate-180 transition-transform duration-500" /> RESET ALL
              </Button>
          </div>

          <div className="space-y-4">
             <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] px-1">Quick Intelligence Filters</p>
             <div className="flex flex-wrap gap-3">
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
                      "px-6 h-12 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border shadow-sm flex items-center gap-2",
                      chip.active 
                        ? "bg-primary text-white border-primary shadow-xl" 
                        : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50 hover:border-slate-200"
                    )}
                  >
                    {chip.icon && <chip.icon className="w-3.5 h-3.5" />}
                    {chip.label}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* 🟡 FILTERS BODY: SCROLLABLE CORE MATRIX */}
        <ScrollArea className="flex-1 px-8 sm:px-12 py-10 bg-white min-h-0 border-t border-slate-50">
          <div className="space-y-16 pb-16">
            
            {/* ROW 1: PRIMARY MATRIX (BASED ON SCREENSHOT) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
               
               {/* TOTAL BUDGET */}
               <div className="space-y-6">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-primary" /> Total Budget
                    </Label>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[9px] px-3 py-1 rounded-lg">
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
               <div className="space-y-6">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" /> Price / Sq.ft
                    </Label>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[9px] px-3 py-1 rounded-lg">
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

               {/* AREA RANGE */}
               <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Maximize2 className="w-4 h-4 text-primary" /> Area (Sq.ft)
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                     <div className="relative group">
                        <Input placeholder="Min" type="number" className="h-12 rounded-xl bg-slate-50 border-none font-bold text-sm shadow-inner px-4" value={area.min} onChange={(e) => setArea({...area, min: e.target.value})} />
                     </div>
                     <div className="relative group">
                        <Input placeholder="Max" type="number" className="h-12 rounded-xl bg-slate-50 border-none font-bold text-sm shadow-inner px-4" value={area.max} onChange={(e) => setArea({...area, max: e.target.value})} />
                     </div>
                  </div>
               </div>

               {/* BHK SELECTION (CIRCULAR BUTTONS) */}
               <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Bed className="w-4 h-4 text-primary" /> Rooms (BHK)
                  </Label>
                  <div className="flex gap-2.5">
                     {BHK_OPTIONS.map(b => (
                       <button
                         key={b}
                         onClick={() => toggleBHK(b)}
                         className={cn(
                           "w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center font-black text-[11px] shadow-sm",
                           selectedBHK.includes(b) 
                            ? "bg-primary border-primary text-white shadow-lg scale-105" 
                            : "bg-white text-slate-400 border-slate-100 hover:border-slate-300 hover:text-slate-600"
                         )}
                       >
                         {b}
                       </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* ROW 2: EXTENDED DETAILS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-8 border-t border-slate-100">
               {/* ASSET CLASS */}
               <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Home className="w-4 h-4 text-primary" /> Asset Class
                  </Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                     <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-bold text-xs shadow-inner">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        {PROPERTY_TYPES.map(t => <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>)}
                     </SelectContent>
                  </Select>
               </div>

               {/* BATHROOMS */}
               <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Bath className="w-4 h-4 text-primary" /> Bathrooms
                  </Label>
                  <div className="flex gap-2">
                     {BATH_OPTIONS.map(opt => (
                       <button
                         key={opt}
                         onClick={() => setSelectedBath(opt)}
                         className={cn(
                           "flex-1 h-10 rounded-xl border-2 font-black text-[10px] transition-all",
                           selectedBath === opt ? "bg-slate-900 border-slate-900 text-white" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                         )}
                       >
                          {opt}
                       </button>
                     ))}
                  </div>
               </div>

               {/* FLOOR LEVEL */}
               <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Layers className="w-4 h-4 text-primary" /> Floor level
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                     <Input placeholder="Unit" type="number" className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs" value={floor.level} onChange={(e) => setFloor({...floor, level: e.target.value})} />
                     <Input placeholder="Total" type="number" className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs" value={floor.total} onChange={(e) => setFloor({...floor, total: e.target.value})} />
                  </div>
               </div>

               {/* PROPERTY AGE */}
               <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <History className="w-4 h-4 text-primary" /> Maturity
                  </Label>
                  <Select value={propertyAge} onValueChange={setPropertyAge}>
                     <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs">
                        <SelectValue placeholder="Age of property" />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        {AGE_OPTIONS.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                     </SelectContent>
                  </Select>
               </div>
            </div>

            {/* ROW 3: LIFESTYLE & AMENITIES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-8 border-t border-slate-100">
               <div className="space-y-8">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3 px-1">
                     <Layers className="w-5 h-5 text-primary" /> Integrated Lifestyle
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                     {AMENITIES.map((a) => (
                       <div 
                         key={a.id} 
                         onClick={() => toggleAmenity(a.id)}
                         className={cn(
                           "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer group shadow-sm",
                           selectedAmenities.includes(a.id) 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-slate-50 bg-white text-slate-500 hover:border-slate-200"
                         )}
                       >
                          <a.icon className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="text-[10px] font-black uppercase truncate tracking-tight">{a.label}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-8">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3 px-1">
                     <MapPin className="w-5 h-5 text-primary" /> Neighborhood Intelligence
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                     {NEARBY.map((n) => (
                       <div 
                         key={n.id} 
                         onClick={() => toggleNearby(n.id)}
                         className={cn(
                           "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer group shadow-sm",
                           selectedNearby.includes(n.id) 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-slate-50 bg-white text-slate-500 hover:border-slate-200"
                         )}
                       >
                          <n.icon className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="text-[10px] font-black uppercase truncate tracking-tight">{n.label}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* AI STRATEGY BLOCK */}
            <div className="p-12 bg-slate-900 text-white rounded-[4rem] border-2 border-white/5 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden shadow-3xl">
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full -mr-48 -mt-48 blur-[120px] pointer-events-none" />
               <div className="w-24 h-24 rounded-[2rem] bg-primary flex items-center justify-center shrink-0 shadow-2xl relative z-10 animate-pulse">
                  <Brain className="w-12 h-12 text-white" />
               </div>
               <div className="flex-1 text-center md:text-left relative z-10 space-y-2">
                  <p className="text-3xl font-black text-white leading-tight uppercase tracking-widest">AI Market Strategy</p>
                  <p className="text-lg text-slate-400 font-light italic leading-relaxed">
                    "Configuring these filters isolates the top 1.5% of high-yield properties in your selected city. Currently, demand for this segment is trending upwards by +18%."
                  </p>
               </div>
               <Button className="h-16 px-12 rounded-2xl font-black uppercase text-sm tracking-widest bg-white text-slate-900 hover:bg-slate-100 shrink-0 relative z-10 transition-all hover:scale-105 active:scale-95 shadow-2xl">Refine Match</Button>
            </div>
          </div>
        </ScrollArea>

        {/* 🔵 FOOTER: RESULTS & PRIMARY ACTION */}
        <div className="p-10 sm:p-14 bg-white border-t relative z-20 flex flex-col sm:flex-row items-center justify-between gap-12 shrink-0 shadow-[0_-20px_50px_rgba(0,0,0,0.04)]">
           <div className="flex flex-col items-center sm:items-start space-y-1 group">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Data Points Synced</span>
              <p className="text-6xl font-black text-slate-900 tracking-tighter leading-none flex items-baseline gap-2">
                 2,482 <span className="text-primary text-2xl uppercase tracking-widest font-black">Results</span>
              </p>
           </div>
           
           <div className="flex items-center gap-12 w-full sm:w-auto">
              <button 
                onClick={handleReset}
                className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-all flex items-center gap-3 group"
              >
                <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" /> Clear Filters
              </button>
              
              <Button 
                className="flex-1 sm:flex-initial h-24 px-20 rounded-[3rem] font-black uppercase text-lg tracking-[0.2em] shadow-3xl shadow-primary/40 active:scale-[0.98] transition-all bg-primary hover:bg-primary/95 text-white gap-6 group"
                onClick={() => setOpen(false)}
              >
                APPLY INTELLIGENCE <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
