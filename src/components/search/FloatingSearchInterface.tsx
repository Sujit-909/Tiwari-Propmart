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
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Search,
  Mic,
  X,
  ChevronDown,
  Filter,
  Map as MapIcon,
  Grid,
  RotateCcw,
  Sparkles,
  Check,
  TrendingUp,
  ShieldCheck,
  Zap,
  Building2,
  Maximize2,
  Plus,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface FloatingSearchInterfaceProps {
  trigger?: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const QUICK_FILTERS = ["Buy", "Rent", "Lease", "Under 1 Cr", "3 BHK", "Ready to Move", "Verified"];
const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5 BHK+"];
const AMENITIES = ["Parking", "Pool", "Gym", "Security", "Clubhouse", "Lift", "Power Backup", "Gas Pipeline"];
const POSTED_TIME = ["Today", "Last 3 Days", "Last 7 Days", "This Month"];

export default function FloatingSearchInterface({ trigger, isOpen: controlledOpen, onOpenChange }: FloatingSearchInterfaceProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [budget, setBudget] = useState([20, 500]);
  const [selectedBHK, setSelectedBHK] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  
  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const toggleBHK = (val: string) => {
    setSelectedBHK(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };

  const toggleAmenity = (val: string) => {
    setSelectedAmenities(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };

  const handleReset = () => {
    setBudget([20, 500]);
    setSelectedBHK([]);
    setSelectedAmenities([]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-[900px] w-full p-0 overflow-hidden border border-slate-100 ring-1 ring-slate-100 shadow-3xl rounded-none sm:rounded-[3rem] h-full sm:h-auto max-h-screen sm:max-h-[90vh] flex flex-col bg-white">
        {/* Header / Search Bar */}
        <div className="p-6 sm:p-8 bg-slate-50/50 border-b space-y-6">
          <div className="flex items-center justify-between gap-4">
             <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5 group-focus-within:scale-110 transition-transform" />
                <Input 
                  placeholder="Search by city, locality, project..." 
                  className="h-14 pl-12 pr-12 rounded-2xl border-slate-200 bg-white shadow-sm text-lg font-medium focus-visible:ring-primary/20"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
             </div>
             <div className="bg-white p-1 rounded-2xl border shadow-sm flex shrink-0">
                <Button 
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  onClick={() => setViewMode('list')}
                  className={cn("h-10 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest", viewMode === 'list' ? 'bg-slate-100 shadow-inner' : '')}
                >
                  <Grid className="w-4 h-4 mr-2" /> List
                </Button>
                <Button 
                  variant={viewMode === 'map' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  onClick={() => setViewMode('map')}
                  className={cn("h-10 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest", viewMode === 'map' ? 'bg-slate-100 shadow-inner' : '')}
                >
                  <MapIcon className="w-4 h-4 mr-2" /> Map
                </Button>
             </div>
          </div>

          <div className="flex flex-col gap-4">
             <div className="flex items-center justify-between px-1">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Recent Discoveries</p>
                <div className="flex items-center gap-3">
                   <Link href="/post" className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest text-primary hover:underline">
                     <Plus className="w-2.5 h-2.5" /> Free Property Post
                   </Link>
                   <Link href="/services" className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">
                     <Sparkles className="w-2.5 h-2.5 text-accent" /> Service Plan
                   </Link>
                </div>
             </div>
             <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {["Bandra West", "3BHK in Gurgaon", "Villas in Goa"].map(r => (
                  <Badge key={r} variant="outline" className="px-4 py-2 rounded-xl bg-white border-slate-200 text-slate-500 font-bold whitespace-nowrap cursor-pointer hover:border-primary hover:text-primary transition-all">
                    <RotateCcw className="w-3 h-3 mr-2" /> {r}
                  </Badge>
                ))}
             </div>
          </div>
        </div>

        {/* Filters Body */}
        <ScrollArea className="flex-1 px-6 sm:px-8 py-6 sm:py-10">
          <div className="space-y-10">
            {/* Quick Chips Row */}
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                 <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Quick Access</Label>
                 <Badge className="bg-primary/5 text-primary border-none text-[8px] font-black uppercase">Instant Results</Badge>
               </div>
               <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                 {QUICK_FILTERS.map(f => (
                   <button key={f} className="px-5 h-10 rounded-xl bg-slate-50 text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-white hover:border-primary transition-all whitespace-nowrap">
                     {f}
                   </button>
                 ))}
               </div>
            </div>

            {/* Advanced Filters Trigger */}
            <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen} className="space-y-10">
              <div className="flex items-center justify-between border-t pt-8">
                 <div className="space-y-1">
                    <h4 className="text-lg font-black tracking-tight">Intelligence Parameters</h4>
                    <p className="text-xs text-muted-foreground">Define your lifestyle and investment constraints.</p>
                 </div>
                 <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-primary hover:bg-primary/5">
                      {isAdvancedOpen ? 'Collapse' : 'Expand Advanced'} <ChevronDown className={cn("w-4 h-4 transition-transform", isAdvancedOpen ? "rotate-180" : "")} />
                    </Button>
                 </CollapsibleTrigger>
              </div>

              <CollapsibleContent className="space-y-12 animate-in fade-in slide-in-from-top-4 duration-500">
                {/* 2-3 Column Grid for Advanced Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                   {/* Column 1: Core Config */}
                   <div className="space-y-8">
                      <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                           <Building2 className="w-3 h-3" /> Configuration
                        </Label>
                        <div className="flex flex-wrap gap-2">
                           {BHK_OPTIONS.map(b => (
                             <button
                               key={b}
                               onClick={() => toggleBHK(b)}
                               className={cn(
                                 "px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all",
                                 selectedBHK.includes(b) ? "bg-primary border-primary text-white shadow-lg" : "bg-white border-slate-200 text-slate-500"
                               )}
                             >
                               {b}
                             </button>
                           ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Floor Preference</Label>
                        <div className="grid grid-cols-2 gap-2">
                           <Input placeholder="Min" type="number" className="h-10 rounded-xl" />
                           <Input placeholder="Max" type="number" className="h-10 rounded-xl" />
                        </div>
                      </div>
                   </div>

                   {/* Column 2: Financials */}
                   <div className="space-y-8">
                      <div className="space-y-6">
                        <div className="flex justify-between items-center">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Budget Spectrum</Label>
                          <span className="text-[10px] font-black text-primary px-2 py-0.5 bg-primary/5 rounded-lg border">₹ 40L - 8Cr</span>
                        </div>
                        <Slider value={budget} onValueChange={setBudget} min={0} max={1000} step={5} />
                      </div>

                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex flex-col">
                               <span className="text-[10px] font-black text-slate-900 uppercase">EMI Advantage</span>
                               <span className="text-[9px] text-muted-foreground uppercase font-bold">Only show bank-approved</span>
                            </div>
                            <Switch />
                         </div>
                      </div>
                   </div>

                   {/* Column 3: Listing Meta */}
                   <div className="space-y-8">
                      <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Verified Source</Label>
                        <div className="space-y-2">
                           {["Owner Only", "Agent (Verified)", "Builder Sales"].map(role => (
                             <div key={role} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                                <Checkbox id={role} className="rounded-md w-5 h-5" />
                                <Label htmlFor={role} className="font-bold text-xs uppercase cursor-pointer">{role}</Label>
                             </div>
                           ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Posting Recency</Label>
                        <div className="flex flex-wrap gap-2">
                           {POSTED_TIME.map(t => (
                             <Badge key={t} variant="outline" className="px-3 py-1 text-[9px] font-black uppercase border-slate-200 text-slate-400 hover:border-primary hover:text-primary transition-all cursor-pointer">
                                {t}
                             </Badge>
                           ))}
                        </div>
                      </div>
                   </div>
                </div>

                {/* Amenities Tags Section */}
                <div className="space-y-6 pt-4 border-t border-slate-100">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Lifestyle Assets</Label>
                   <div className="flex flex-wrap gap-3">
                      {AMENITIES.map(a => (
                        <button
                          key={a}
                          onClick={() => toggleAmenity(a)}
                          className={cn(
                            "flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 text-[10px] font-black uppercase tracking-tighter transition-all",
                            selectedAmenities.includes(a) ? "border-primary bg-primary/5 text-primary shadow-sm" : "border-slate-50 bg-white text-slate-500 hover:border-slate-200"
                          )}
                        >
                          <Zap className={cn("w-3 h-3", selectedAmenities.includes(a) ? "text-primary" : "text-slate-300")} />
                          {a}
                          {selectedAmenities.includes(a) && <Check className="w-3 h-3" />}
                        </button>
                      ))}
                   </div>
                </div>

                {/* AI Suggestion Banner */}
                <div className="p-6 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/20 flex flex-col sm:flex-row items-center gap-6">
                   <div className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center shrink-0">
                      <Sparkles className="w-6 h-6 text-primary" />
                   </div>
                   <div className="flex-1 text-center sm:text-left">
                      <p className="text-sm font-bold text-slate-900 leading-tight">AI Search Assist</p>
                      <p className="text-xs text-slate-600 font-medium italic">"Try: 3 BHK penthouse in Bandra under 6Cr with sea view"</p>
                   </div>
                   <Button variant="link" className="text-primary font-black uppercase text-[10px] tracking-widest">Apply Now</Button>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </ScrollArea>

        {/* Sticky Footer */}
        <div className="p-6 sm:p-8 bg-white border-t shadow-2xl relative z-20 flex flex-col sm:flex-row items-center justify-between gap-6">
           <div className="flex flex-col items-center sm:items-start">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Intelligence Matrix</span>
              <p className="text-xl font-black text-slate-900">842 <span className="text-primary">Verified</span> Matches</p>
           </div>
           <div className="flex items-center gap-4 w-full sm:w-auto">
              <Button 
                variant="ghost" 
                onClick={handleReset}
                className="flex-1 sm:flex-initial h-14 px-8 rounded-2xl font-black uppercase text-[10px] tracking-widest gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </Button>
              <Button 
                className="flex-[2] sm:flex-initial h-14 px-12 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-95 transition-all"
                onClick={() => setOpen(false)}
              >
                Reveal Discoveries <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
