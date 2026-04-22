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
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingSearchInterfaceProps {
  trigger?: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const PROPERTY_TYPES = [
  { id: 'apt', label: 'Apartment / Flat', icon: Home },
  { id: 'villa', label: 'Villa', icon: Sparkles },
  { id: 'plot', label: 'Plot', icon: MapPin },
  { id: 'comm', label: 'Commercial', icon: Building2 },
  { id: 'office', label: 'Office', icon: Briefcase },
  { id: 'ind', label: 'Industrial', icon: Factory }
];

const AMENITIES = [
  { id: 'pool', label: 'Pool', icon: Waves },
  { id: 'gym', label: 'Gym', icon: Dumbbell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'backup', label: 'Power', icon: Zap },
  { id: 'park', label: 'Park', icon: TreePine },
  { id: 'parking', label: 'Parking', icon: Car },
  { id: 'club', label: 'Clubhouse', icon: Users },
  { id: 'intercom', label: 'Intercom', icon: Phone }
];

const NEARBY = [
  { id: 'metro', label: 'Metro', icon: Train },
  { id: 'school', label: 'School', icon: School },
  { id: 'hospital', label: 'Hospital', icon: Hospital },
  { id: 'mall', label: 'Mall', icon: ShoppingBag },
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'bank', label: 'Bank', icon: Landmark }
];

const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK"];
const FACING_DIRECTIONS = ["East", "West", "North", "South", "NE", "NW", "SE", "SW"];
const FURNISHING_MODES = ["Furnished", "Semi-Furnished", "Unfurnished"];

export default function FloatingSearchInterface({ trigger, isOpen: controlledOpen, onOpenChange }: FloatingSearchInterfaceProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  
  // Filter States
  const [budget, setBudget] = useState([5, 500]); // In Lakhs
  const [selectedBHK, setSelectedBHK] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState('apt');
  const [furnishing, setFurnishing] = useState<string[]>([]);
  const [facing, setFacing] = useState<string>('');
  const [availability, setAvailability] = useState<string>('all');
  const [postedBy, setPostedBy] = useState('all');
  const [minArea, setMinArea] = useState('');
  const [maxArea, setMaxArea] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedNearby, setSelectedNearby] = useState<string[]>([]);
  
  // Quick Filters
  const [isRtm, setIsRtm] = useState(false);
  const [isUc, setIsUc] = useState(false);
  const [isRera, setIsRera] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSkipSeen, setIsSkipSeen] = useState(false);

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
    setBudget([5, 500]);
    setSelectedBHK([]);
    setSelectedType('apt');
    setFurnishing([]);
    setFacing('');
    setAvailability('all');
    setPostedBy('all');
    setMinArea('');
    setMaxArea('');
    setSelectedAmenities([]);
    setSelectedNearby([]);
    setIsRtm(false);
    setIsUc(false);
    setIsRera(false);
    setIsVerified(false);
    setIsSkipSeen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[1000px] w-full p-0 overflow-hidden border-none shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-auto max-h-screen sm:max-h-[92vh] flex flex-col bg-white">
        
        {/* HEADER / SEARCH BAR */}
        <div className="p-6 sm:p-8 bg-slate-50/50 border-b space-y-6 shrink-0">
          <div className="flex items-center justify-between gap-4">
             <div className="relative w-full lg:w-[35%] group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5 group-focus-within:scale-110 transition-transform" />
                <Input 
                  placeholder="Search location..." 
                  className="h-14 pl-12 pr-12 rounded-2xl border-slate-200 bg-white shadow-sm text-lg font-medium focus-visible:ring-primary/20"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
             </div>
             <div className="hidden sm:flex bg-white p-1 rounded-2xl border shadow-sm shrink-0 ml-auto group">
                <Button variant="ghost" onClick={handleReset} className="h-12 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                  <RotateCcw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" /> Reset All Filters
                </Button>
             </div>
          </div>

          <div className="space-y-4">
             <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Intelligence Quick Filters</p>
             <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button onClick={() => setIsRtm(!isRtm)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isRtm ? "bg-primary text-white border-primary" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Ready to Move</button>
                <button onClick={() => setIsUc(!isUc)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isUc ? "bg-primary text-white border-primary" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Under Construction</button>
                <button onClick={() => setIsRera(!isRera)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isRera ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>RERA Approved</button>
                <button onClick={() => setIsVerified(!isVerified)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isVerified ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Verified Only</button>
                <button onClick={() => setIsSkipSeen(!isSkipSeen)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap shadow-sm", isSkipSeen ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50")}>Skip Already Seen</button>
             </div>
          </div>
        </div>

        {/* FILTERS BODY - SCROLLABLE */}
        <ScrollArea className="flex-1 px-6 sm:px-10 py-10 bg-white min-h-0">
          <div className="space-y-16 pb-16">
            
            {/* ROW 1: BUDGET | BHK | FURNISHING */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
               
               {/* BUDGET RANGE */}
               <div className="space-y-8">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-primary" /> Budget Range (Lakhs)
                    </Label>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black text-[10px] px-3 py-1">
                      ₹{budget[0]}L – ₹{budget[1]}L
                    </Badge>
                  </div>
                  <div className="px-1 space-y-6">
                    <Slider 
                      value={budget} 
                      onValueChange={setBudget} 
                      min={0} 
                      max={1000} 
                      step={5} 
                    />
                    <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase">
                      <span>Min Lakhs</span>
                      <span>Max Lakhs</span>
                    </div>
                  </div>
               </div>

               {/* BHK SELECTION */}
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <Bed className="w-4 h-4 text-primary" /> BHK Selection
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                     {BHK_OPTIONS.map(b => (
                       <button
                         key={b}
                         onClick={() => toggleBHK(b)}
                         className={cn(
                           "h-12 rounded-2xl border-2 font-black text-[11px] uppercase tracking-widest transition-all shadow-sm",
                           selectedBHK.includes(b) ? "bg-primary border-primary text-white shadow-lg" : "bg-white text-slate-500 border-slate-50 hover:bg-slate-100"
                         )}
                       >
                         {b}
                       </button>
                     ))}
                  </div>
               </div>

               {/* FURNISHING */}
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <Zap className="w-4 h-4 text-primary" /> Furnishing
                  </Label>
                  <div className="space-y-4">
                     {FURNISHING_MODES.map(f => (
                       <div key={f} className="flex items-center space-x-4 p-3 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer group" onClick={() => setFurnishing(prev => prev.includes(f) ? prev.filter(v => v !== f) : [...prev, f])}>
                          <Checkbox checked={furnishing.includes(f)} className="h-5 w-5 rounded-lg border-2 border-slate-200" />
                          <Label className="text-sm font-bold text-slate-600 group-hover:text-slate-900 cursor-pointer">{f}</Label>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* ROW 2: PROPERTY TYPE & DETAILED FILTERS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-4 border-t border-slate-50">
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <Home className="w-4 h-4 text-primary" /> Property Type
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                     {PROPERTY_TYPES.map(type => (
                       <button
                         key={type.id}
                         onClick={() => setSelectedType(type.id)}
                         className={cn(
                           "flex items-center gap-3 px-5 h-12 rounded-2xl border-2 text-[10px] font-black uppercase transition-all shadow-sm",
                           selectedType === type.id ? "bg-slate-900 text-white border-slate-900 shadow-xl" : "bg-white text-slate-500 border-slate-50 hover:bg-slate-100"
                         )}
                       >
                          <type.icon className="w-4 h-4" />
                          {type.label}
                       </button>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                           <Maximize2 className="w-4 h-4 text-primary" /> Required Area (Sq.Ft)
                        </Label>
                        <div className="flex gap-3">
                           <Input placeholder="Min" type="number" className="h-12 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner" value={minArea} onChange={(e) => setMinArea(e.target.value)} />
                           <Input placeholder="Max" type="number" className="h-12 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                           <Compass className="w-4 h-4 text-primary" /> Facing
                        </Label>
                        <Select onValueChange={setFacing} defaultValue={facing}>
                           <SelectTrigger className="h-12 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner">
                              <SelectValue placeholder="Any" />
                           </SelectTrigger>
                           <SelectContent className="rounded-xl">
                              {FACING_DIRECTIONS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                           </SelectContent>
                        </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                           <Users className="w-4 h-4 text-primary" /> Posted By
                        </Label>
                        <Select value={postedBy} onValueChange={setPostedBy}>
                           <SelectTrigger className="h-12 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner">
                              <SelectValue placeholder="All" />
                           </SelectTrigger>
                           <SelectContent className="rounded-xl">
                              <SelectItem value="all">All Sellers</SelectItem>
                              <SelectItem value="owner">Owner Only</SelectItem>
                              <SelectItem value="agent">Agent Only</SelectItem>
                              <SelectItem value="builder">Builder Only</SelectItem>
                           </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                           <Clock className="w-4 h-4 text-primary" /> Availability
                        </Label>
                        <Select value={availability} onValueChange={setAvailability}>
                           <SelectTrigger className="h-12 rounded-2xl bg-slate-50/50 border-none font-bold text-sm shadow-inner">
                              <SelectValue placeholder="All" />
                           </SelectTrigger>
                           <SelectContent className="rounded-xl">
                              <SelectItem value="all">Anytime</SelectItem>
                              <SelectItem value="rtm">Ready to Move</SelectItem>
                              <SelectItem value="uc">Under Construction</SelectItem>
                           </SelectContent>
                        </Select>
                    </div>
                  </div>
               </div>
            </div>

            {/* ROW 3: AMENITIES & PROXIMITY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-4 border-t border-slate-50">
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <Layers className="w-4 h-4 text-primary" /> Property Amenities
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                     {AMENITIES.map((a) => (
                       <div 
                         key={a.id} 
                         onClick={() => toggleAmenity(a.id)}
                         className={cn(
                           "flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all cursor-pointer gap-2",
                           selectedAmenities.includes(a.id) ? "border-primary bg-primary/5 text-primary shadow-md" : "border-slate-50 bg-white text-slate-500 hover:bg-slate-100"
                         )}
                       >
                          <a.icon className="w-5 h-5" />
                          <span className="text-[9px] font-black uppercase text-center">{a.label}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <MapPin className="w-4 h-4 text-primary" /> Neighborhood Intelligence
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                     {NEARBY.map((n) => (
                       <div 
                         key={n.id} 
                         onClick={() => toggleNearby(n.id)}
                         className={cn(
                           "flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all cursor-pointer gap-2",
                           selectedNearby.includes(n.id) ? "border-primary bg-primary/5 text-primary shadow-md" : "border-slate-50 bg-white text-slate-500 hover:bg-slate-100"
                         )}
                       >
                          <n.icon className="w-5 h-5" />
                          <span className="text-[9px] font-black uppercase text-center">{n.label}</span>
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
                  <p className="text-2xl font-black text-white leading-tight uppercase tracking-widest">AI Search Optimization</p>
                  <p className="text-base text-slate-400 font-light mt-2 italic leading-relaxed">
                    "Applying these intelligence vectors will refine your search by 84%. Properties in this category are showing a +6.5% rental yield delta in current market conditions."
                  </p>
               </div>
               <Button className="h-14 px-10 rounded-2xl font-black uppercase text-xs tracking-widest bg-white text-slate-900 hover:bg-slate-100 shrink-0 relative z-10 active:scale-95 transition-all">Optimize My Path</Button>
            </div>
          </div>
        </ScrollArea>

        {/* STICKY FOOTER */}
        <div className="p-8 sm:p-12 bg-slate-50 border-t relative z-20 flex flex-col sm:flex-row items-center justify-between gap-10 shrink-0">
           <div className="flex flex-col items-center sm:items-start space-y-1">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Verified Yield</span>
              <p className="text-5xl font-black text-slate-900 tracking-tighter">1,248 <span className="text-primary text-2xl uppercase tracking-widest ml-1">Matches</span></p>
           </div>
           
           <div className="flex items-center gap-8 w-full sm:w-auto">
              <button 
                onClick={handleReset}
                className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all flex items-center gap-2 group underline-offset-4 hover:underline"
              >
                <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" /> Reset Filters
              </button>
              
              <Button 
                className="flex-1 sm:flex-initial h-20 px-16 rounded-[2rem] font-black uppercase text-sm tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-[0.98] transition-all bg-primary hover:bg-primary/90 text-white gap-4"
                onClick={() => setOpen(false)}
              >
                Apply Intelligence <ArrowRight className="w-6 h-6" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
