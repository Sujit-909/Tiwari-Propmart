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

const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK"];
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
  const [selectedBHK, setSelectedBHK] = useState<string[]>([]);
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

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[1100px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-auto max-h-screen sm:max-h-[92vh] flex flex-col bg-white">
        
        {/* HEADER / SEARCH BAR */}
        <div className="p-6 sm:p-8 bg-slate-50/50 border-b space-y-6 shrink-0">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="relative w-full md:w-[45%] group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5 group-focus-within:scale-110 transition-transform" />
                <Input 
                  placeholder="City, Locality, or Project name..." 
                  className="h-14 pl-12 pr-12 rounded-2xl border-slate-200 bg-white shadow-sm text-lg font-medium focus-visible:ring-primary/20"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
             </div>
             <div className="flex items-center gap-4 bg-white p-1 rounded-2xl border shadow-sm group">
                <Button variant="ghost" onClick={handleReset} className="h-12 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                  <RotateCcw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" /> Reset All
                </Button>
             </div>
          </div>

          <div className="space-y-4">
             <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Quick Intelligence Filters</p>
             <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button onClick={() => setIsVerified(!isVerified)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isVerified ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>
                  <ShieldCheck className="w-3.5 h-3.5 mr-2 inline" /> Verified Only
                </button>
                <button onClick={() => setIsRera(!isRera)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isRera ? "bg-primary text-white border-primary" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>RERA Compliant</button>
                <button onClick={() => setIsRtm(!isRtm)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isRtm ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Ready Move</button>
                <button onClick={() => setIsUc(!isUc)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isUc ? "bg-orange-500 text-white border-orange-500" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Under Const.</button>
                <button onClick={() => setIsAuthorityApproved(!isAuthorityApproved)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isAuthorityApproved ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Authority Approved</button>
                <button onClick={() => setIsSkipSeen(!isSkipSeen)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isSkipSeen ? "bg-slate-800 text-white border-slate-800" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Skip Seen</button>
             </div>
          </div>
        </div>

        {/* FILTERS BODY - SCROLLABLE */}
        <ScrollArea className="flex-1 px-6 sm:px-10 py-10 bg-white min-h-0">
          <div className="space-y-16 pb-16">
            
            {/* ROW 1: PRIMARY METRICS (4 COLUMNS) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
               
               {/* BUDGET RANGE */}
               <div className="space-y-6">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-primary" /> Total Budget
                    </Label>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[9px] px-2 py-0.5">
                      {formatPrice(budget[0])} – {formatPrice(budget[1])}
                    </Badge>
                  </div>
                  <div className="px-1 space-y-4">
                    <Slider value={budget} onValueChange={setBudget} min={5} max={2000} step={5} />
                    <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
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
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[9px] px-2 py-0.5">
                      ₹{pricePerSqft[0]} – ₹{pricePerSqft[1]}
                    </Badge>
                  </div>
                  <div className="px-1 space-y-4">
                    <Slider value={pricePerSqft} onValueChange={setPricePerSqft} min={1000} max={100000} step={500} />
                    <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
                      <span>₹1K</span>
                      <span>₹1L</span>
                    </div>
                  </div>
               </div>

               {/* AREA RANGE */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Maximize2 className="w-4 h-4 text-primary" /> Area (Sq.ft)
                  </Label>
                  <div className="flex gap-3">
                     <Input placeholder="Min" type="number" className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs shadow-inner" value={area.min} onChange={(e) => setArea({...area, min: e.target.value})} />
                     <Input placeholder="Max" type="number" className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs shadow-inner" value={area.max} onChange={(e) => setArea({...area, max: e.target.value})} />
                  </div>
               </div>

               {/* BHK SELECTION */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Bed className="w-4 h-4 text-primary" /> Rooms (BHK)
                  </Label>
                  <div className="flex flex-wrap gap-1.5">
                     {BHK_OPTIONS.map(b => (
                       <button
                         key={b}
                         onClick={() => toggleBHK(b)}
                         className={cn(
                           "h-9 px-3 rounded-xl border-2 font-black text-[9px] uppercase tracking-widest transition-all",
                           selectedBHK.includes(b) ? "bg-primary border-primary text-white shadow-md" : "bg-white text-slate-500 border-slate-50 hover:bg-slate-100"
                         )}
                       >
                         {b.split(' ')[0]}
                       </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* ROW 2: CONFIGURATION & DETAILED (4 COLUMNS) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-4 border-t border-slate-50">
               {/* BATHROOMS */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Bath className="w-4 h-4 text-primary" /> Bathrooms
                  </Label>
                  <div className="flex gap-1.5">
                     {BATH_OPTIONS.map(opt => (
                       <button
                         key={opt}
                         onClick={() => setSelectedBath(opt)}
                         className={cn(
                           "flex-1 h-9 rounded-xl border-2 font-black text-[10px] uppercase transition-all",
                           selectedBath === opt ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-50 hover:bg-slate-100"
                         )}
                       >
                          {opt}
                       </button>
                     ))}
                  </div>
               </div>

               {/* BALCONIES */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <DoorOpen className="w-4 h-4 text-primary" /> Balconies
                  </Label>
                  <div className="flex gap-1.5">
                     {BALCONY_OPTIONS.map(opt => (
                       <button
                         key={opt}
                         onClick={() => setSelectedBalcony(opt)}
                         className={cn(
                           "flex-1 h-9 rounded-xl border-2 font-black text-[10px] uppercase transition-all",
                           selectedBalcony === opt ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-50 hover:bg-slate-100"
                         )}
                       >
                          {opt}
                       </button>
                     ))}
                  </div>
               </div>

               {/* FLOOR LEVEL */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Layers className="w-4 h-4 text-primary" /> Floor Level
                  </Label>
                  <div className="flex gap-3">
                     <Input placeholder="Unit" type="number" className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs" value={floor.level} onChange={(e) => setFloor({...floor, level: e.target.value})} />
                     <Input placeholder="Total" type="number" className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs" value={floor.total} onChange={(e) => setFloor({...floor, total: e.target.value})} />
                  </div>
               </div>

               {/* PROPERTY AGE */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <History className="w-4 h-4 text-primary" /> Property Age
                  </Label>
                  <Select value={propertyAge} onValueChange={setPropertyAge}>
                     <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs">
                        <SelectValue placeholder="Select Age" />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        {AGE_OPTIONS.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                     </SelectContent>
                  </Select>
               </div>
            </div>

            {/* ROW 3: TYPE | FACING | OWNERSHIP | STATUS (4 COLUMNS) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-4 border-t border-slate-50">
               {/* TYPE */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Home className="w-4 h-4 text-primary" /> Asset Class
                  </Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                     <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        {PROPERTY_TYPES.map(t => <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>)}
                     </SelectContent>
                  </Select>
               </div>

               {/* FACING */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Compass className="w-4 h-4 text-primary" /> Facing
                  </Label>
                  <Select value={facing} onValueChange={setFacing}>
                     <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs">
                        <SelectValue placeholder="Any Facing" />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        {FACING_DIRECTIONS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                     </SelectContent>
                  </Select>
               </div>

               {/* OWNERSHIP */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <FileCheck className="w-4 h-4 text-primary" /> Ownership
                  </Label>
                  <Select value={ownership} onValueChange={setOwnership}>
                     <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs">
                        <SelectValue placeholder="Ownership Type" />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        {OWNERSHIP_TYPES.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                     </SelectContent>
                  </Select>
               </div>

               {/* POSTED BY */}
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2 px-1">
                     <Users className="w-4 h-4 text-primary" /> Seller Source
                  </Label>
                  <Select value={postedBy} onValueChange={setPostedBy}>
                     <SelectTrigger className="h-10 rounded-xl bg-slate-50 border-none font-bold text-xs">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl">
                        <SelectItem value="all">All Sellers</SelectItem>
                        <SelectItem value="owner">Direct Owner</SelectItem>
                        <SelectItem value="agent">Verified Agent</SelectItem>
                        <SelectItem value="builder">Developer Direct</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
            </div>

            {/* ROW 4: AMENITIES & PROXIMITY (2 COLUMNS) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-4 border-t border-slate-50">
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <Layers className="w-4 h-4 text-primary" /> Lifestyle Amenities
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                     {AMENITIES.map((a) => (
                       <div 
                         key={a.id} 
                         onClick={() => toggleAmenity(a.id)}
                         className={cn(
                           "flex items-center gap-3 p-3 rounded-2xl border-2 transition-all cursor-pointer",
                           selectedAmenities.includes(a.id) ? "border-primary bg-primary/5 text-primary shadow-sm" : "border-slate-50 bg-white text-slate-500 hover:bg-slate-100"
                         )}
                       >
                          <a.icon className="w-4 h-4 shrink-0" />
                          <span className="text-[10px] font-bold uppercase truncate">{a.label}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <MapPin className="w-4 h-4 text-primary" /> Proximity Intelligence
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                     {NEARBY.map((n) => (
                       <div 
                         key={n.id} 
                         onClick={() => toggleNearby(n.id)}
                         className={cn(
                           "flex items-center gap-3 p-3 rounded-2xl border-2 transition-all cursor-pointer",
                           selectedNearby.includes(n.id) ? "border-primary bg-primary/5 text-primary shadow-sm" : "border-slate-50 bg-white text-slate-500 hover:bg-slate-100"
                         )}
                       >
                          <n.icon className="w-4 h-4 shrink-0" />
                          <span className="text-[10px] font-bold uppercase truncate">{n.label}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* AI STRATEGY BLOCK */}
            <div className="p-10 bg-slate-900 text-white rounded-[4rem] border-2 border-white/5 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden shadow-3xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-[100px] pointer-events-none" />
               <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center shrink-0 shadow-2xl relative z-10 animate-pulse">
                  <Brain className="w-10 h-10 text-white" />
               </div>
               <div className="flex-1 text-center md:text-left relative z-10">
                  <p className="text-2xl font-black text-white leading-tight uppercase tracking-widest">AI Market Pulse</p>
                  <p className="text-base text-slate-400 font-light mt-2 italic leading-relaxed">
                    "Configuring these 24 parameters will isolate the top 1% of high-yield properties in your target zone. Current absorption rates for this configuration are up by +14%."
                  </p>
               </div>
               <Button className="h-14 px-10 rounded-2xl font-black uppercase text-xs tracking-widest bg-white text-slate-900 hover:bg-slate-100 shrink-0 relative z-10 active:scale-95 transition-all">Generate Strategy</Button>
            </div>
          </div>
        </ScrollArea>

        {/* STICKY FOOTER */}
        <div className="p-8 sm:p-12 bg-slate-50 border-t relative z-20 flex flex-col sm:flex-row items-center justify-between gap-10 shrink-0">
           <div className="flex flex-col items-center sm:items-start space-y-1">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Data Points Synced</span>
              <p className="text-5xl font-black text-slate-900 tracking-tighter">2,482 <span className="text-primary text-2xl uppercase tracking-widest ml-1">Results</span></p>
           </div>
           
           <div className="flex items-center gap-8 w-full sm:w-auto">
              <button 
                onClick={handleReset}
                className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all flex items-center gap-2 group"
              >
                <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" /> Clear Filters
              </button>
              
              <Button 
                className="flex-1 sm:flex-initial h-20 px-16 rounded-[2.5rem] font-black uppercase text-sm tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-[0.98] transition-all bg-primary hover:bg-primary/90 text-white gap-4"
                onClick={() => setOpen(false)}
              >
                APPLY INTELLIGENCE <ArrowRight className="w-6 h-6" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
