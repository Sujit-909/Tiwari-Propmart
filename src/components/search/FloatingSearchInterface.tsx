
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
  Info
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
  const [budget, setBudget] = useState([0, 20]);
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
    setBudget([0, 20]);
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
             <div className="hidden sm:flex bg-white p-1 rounded-2xl border shadow-sm shrink-0 ml-auto">
                <Button variant="ghost" onClick={handleReset} className="h-10 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-primary">
                  <RotateCcw className="w-4 h-4 mr-2" /> Reset All Filters
                </Button>
             </div>
          </div>

          <div className="flex flex-col gap-4">
             <div className="flex items-center justify-between px-1">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Intelligence Quick Filters</p>
             </div>
             <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button onClick={() => setIsRtm(!isRtm)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap", isRtm ? "bg-primary text-white border-primary shadow-md" : "bg-white text-slate-400 border-slate-100")}>Ready to Move</button>
                <button onClick={() => setIsUc(!isUc)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap", isUc ? "bg-primary text-white border-primary shadow-md" : "bg-white text-slate-400 border-slate-100")}>Under Construction</button>
                <button onClick={() => setIsRera(!isRera)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap", isRera ? "bg-emerald-600 text-white border-emerald-600 shadow-md" : "bg-white text-slate-400 border-slate-100")}>RERA Approved</button>
                <button onClick={() => setIsVerified(!isVerified)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap", isVerified ? "bg-emerald-600 text-white border-emerald-600 shadow-md" : "bg-white text-slate-400 border-slate-100")}>Verified Only</button>
                <button onClick={() => setIsSkipSeen(!isSkipSeen)} className={cn("px-5 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap", isSkipSeen ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white text-slate-400 border-slate-100")}>Skip Already Seen</button>
             </div>
          </div>
        </div>

        {/* FILTERS BODY */}
        <ScrollArea className="flex-1 px-6 sm:px-8 py-8 bg-white">
          <div className="space-y-12 pb-12">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               
               {/* COLUMN 1: FINANCIALS & TYPE */}
               <div className="space-y-10">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Banknote className="w-3.5 h-3.5 text-primary" /> Budget Range (Cr)
                      </Label>
                      <span className="text-[10px] font-black text-primary px-2 py-0.5 bg-primary/5 rounded-lg border border-primary/10">
                        ₹{budget[0]} – ₹{budget[1] >= 20 ? '20+' : budget[1]} Cr
                      </span>
                    </div>
                    <Slider 
                      value={budget} 
                      onValueChange={setBudget} 
                      min={0} 
                      max={20} 
                      step={0.5} 
                    />
                    <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase">
                      <span>Lower Limit</span>
                      <span>Higher Limit</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Home className="w-3.5 h-3.5 text-primary" /> Property Type
                     </Label>
                     <div className="grid grid-cols-2 gap-2">
                        {PROPERTY_TYPES.map(type => (
                          <button
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                            className={cn(
                              "flex items-center gap-2 px-3 h-10 rounded-xl border text-[10px] font-bold uppercase transition-all",
                              selectedType === type.id ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-white text-slate-500 border-slate-100 hover:bg-slate-50"
                            )}
                          >
                             <type.icon className="w-3 h-3" />
                             {type.label}
                          </button>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-4">
                     <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-primary" /> Posted By
                     </Label>
                     <Select value={postedBy} onValueChange={setPostedBy}>
                        <SelectTrigger className="h-11 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs">
                           <SelectValue placeholder="Select Seller" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                           <SelectItem value="all">All Sellers</SelectItem>
                           <SelectItem value="owner">Owner Only</SelectItem>
                           <SelectItem value="agent">Agent Only</SelectItem>
                           <SelectItem value="builder">Builder Only</SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
               </div>

               {/* COLUMN 2: CONFIGURATION */}
               <div className="space-y-10">
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                       <Bed className="w-3.5 h-3.5 text-primary" /> BHK Selection
                    </Label>
                    <div className="flex flex-wrap gap-2">
                       {BHK_OPTIONS.map(b => (
                         <button
                           key={b}
                           onClick={() => toggleBHK(b)}
                           className={cn(
                             "px-4 h-10 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                             selectedBHK.includes(b) ? "bg-primary text-white border-primary shadow-lg" : "bg-white text-slate-500 border-slate-100 hover:bg-slate-100"
                           )}
                         >
                           {b}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                           <Bath className="w-3.5 h-3.5 text-primary" /> Bathrooms
                        </Label>
                        <Select>
                           <SelectTrigger className="h-10 rounded-xl border-slate-100 bg-slate-50/50 text-xs font-bold">
                              <SelectValue placeholder="Select" />
                           </SelectTrigger>
                           <SelectContent>
                              {["1", "2", "3", "4+"].map(n => <SelectItem key={n} value={n}>{n} Baths</SelectItem>)}
                           </SelectContent>
                        </Select>
                     </div>
                     <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-2">
                           <Layers className="w-3.5 h-3.5 text-primary" /> Floor Level
                        </Label>
                        <Input type="number" placeholder="Level" className="h-10 rounded-xl border-slate-100 bg-slate-50/50 text-xs font-bold" />
                     </div>
                  </div>

                  <div className="space-y-4">
                     <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Maximize2 className="w-3.5 h-3.5 text-primary" /> Required Area (Sq.Ft)
                     </Label>
                     <div className="grid grid-cols-2 gap-3">
                        <Input 
                          placeholder="Min Area" 
                          type="number" 
                          className="h-11 rounded-xl border-slate-100 bg-slate-50/50 text-xs font-bold" 
                          value={minArea}
                          onChange={(e) => setMinArea(e.target.value)}
                        />
                        <Input 
                          placeholder="Max Area" 
                          type="number" 
                          className="h-11 rounded-xl border-slate-100 bg-slate-50/50 text-xs font-bold" 
                          value={maxArea}
                          onChange={(e) => setMaxArea(e.target.value)}
                        />
                     </div>
                  </div>
               </div>

               {/* COLUMN 3: DETAILS */}
               <div className="space-y-10">
                  <div className="space-y-4">
                     <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-primary" /> Furnishing
                     </Label>
                     <div className="space-y-1.5">
                        {FURNISHING_MODES.map(f => (
                          <div key={f} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group" onClick={() => setFurnishing(prev => prev.includes(f) ? prev.filter(v => v !== f) : [...prev, f])}>
                             <Checkbox checked={furnishing.includes(f)} onCheckedChange={() => {}} className="h-4 w-4 rounded-md" />
                             <Label className="text-[11px] font-bold text-slate-600 group-hover:text-slate-900 cursor-pointer">{f}</Label>
                          </div>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                       <Compass className="w-3.5 h-3.5 text-primary" /> Facing Direction
                    </Label>
                    <div className="flex flex-wrap gap-1.5">
                       {FACING_DIRECTIONS.map(d => (
                         <button
                           key={d}
                           onClick={() => setFacing(d)}
                           className={cn(
                             "w-10 h-8 rounded-lg border text-[8px] font-black uppercase transition-all",
                             facing === d ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                           )}
                         >
                            {d}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <Car className="w-5 h-5 text-primary" />
                        <span className="text-xs font-bold text-slate-700 uppercase">Parking Required</span>
                     </div>
                     <Switch />
                  </div>
               </div>
            </div>

            {/* FULL WIDTH: AMENITIES & NEARBY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4 border-t">
               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <Layers className="w-3.5 h-3.5 text-primary" /> Property Amenities
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                     {AMENITIES.map((a) => (
                       <div 
                         key={a.id} 
                         onClick={() => toggleAmenity(a.id)}
                         className={cn(
                           "flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer",
                           selectedAmenities.includes(a.id) ? "border-primary bg-primary/5 text-primary" : "border-slate-50 bg-white text-slate-500"
                         )}
                       >
                          <a.icon className="w-4 h-4" />
                          <span className="text-[10px] font-bold uppercase">{a.label}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 px-1">
                     <MapPin className="w-3.5 h-3.5 text-primary" /> Proximity & Neighborhood
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                     {NEARBY.map((n) => (
                       <div 
                         key={n.id} 
                         onClick={() => toggleNearby(n.id)}
                         className={cn(
                           "flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer",
                           selectedNearby.includes(n.id) ? "border-primary bg-primary/5 text-primary" : "border-slate-50 bg-white text-slate-500"
                         )}
                       >
                          <n.icon className="w-4 h-4" />
                          <span className="text-[10px] font-bold uppercase">{n.label}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* AI STRATEGY BLOCK */}
            <div className="p-8 bg-slate-900 text-white rounded-[3rem] border-2 border-white/5 flex flex-col sm:flex-row items-center gap-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full -mr-24 -mt-24 blur-3xl" />
               <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shrink-0 shadow-2xl relative z-10">
                  <Brain className="w-8 h-8 text-white" />
               </div>
               <div className="flex-1 text-center sm:text-left relative z-10">
                  <p className="text-lg font-black text-white leading-tight uppercase tracking-widest">AI Market Intelligence</p>
                  <p className="text-sm text-slate-400 font-light mt-1 italic">
                    "Applying these filters will match you against high-velocity properties in the MMR region. Properties with these exact specs are seeing 12% faster closure rates."
                  </p>
               </div>
               <Button className="h-12 px-8 rounded-xl font-black uppercase text-[10px] tracking-widest bg-white text-slate-900 hover:bg-slate-100 shrink-0 relative z-10">Optimize Search</Button>
            </div>
          </div>
        </ScrollArea>

        {/* STICKY FOOTER */}
        <div className="p-6 sm:p-10 bg-slate-50 border-t relative z-20 flex flex-col sm:flex-row items-center justify-between gap-6 shrink-0">
           <div className="flex flex-col items-center sm:items-start">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Verified Yield</span>
              <p className="text-2xl font-black text-slate-900">1,248 <span className="text-primary uppercase tracking-widest">Matches Found</span></p>
           </div>
           <div className="flex items-center gap-4 w-full sm:w-auto">
              <Button 
                variant="ghost" 
                onClick={handleReset}
                className="flex-1 sm:flex-initial h-16 px-8 rounded-2xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500"
              >
                <RotateCcw className="w-4 h-4" /> Reset Filters
              </Button>
              <Button 
                className="flex-[2] sm:flex-initial h-16 px-14 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-95 transition-all"
                onClick={() => setOpen(false)}
              >
                Apply Intelligence <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

