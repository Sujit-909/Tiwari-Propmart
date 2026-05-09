
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  Search, 
  Filter, 
  TrendingUp, 
  Download, 
  LayoutGrid, 
  Table as TableIcon, 
  Map as MapIcon,
  Zap,
  Clock,
  ShieldCheck,
  ChevronDown,
  HardHat,
  Trophy,
  ArrowUpRight,
  MoreVertical,
  Layers,
  Star
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { NEW_PROJECTS } from '@/lib/projects-data';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import InventoryWidget from '@/components/project/InventoryWidget';

export default function NewProjectsDashboard() {
  const [viewMode, setViewMode] = useState<'card' | 'table' | 'map'>('card');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');

  const filteredProjects = useMemo(() => {
    return NEW_PROJECTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.builder.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = selectedCity === 'all' || p.city.toLowerCase() === selectedCity.toLowerCase();
      return matchesSearch && matchesCity;
    });
  }, [searchTerm, selectedCity]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-32 pb-20">
      <div className="container px-4 max-w-7xl mx-auto space-y-12">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
           <div className="space-y-4">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1.5 font-black uppercase text-[10px] tracking-widest rounded-lg">Builder Intelligence Portal</Badge>
              <h1 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tight leading-none uppercase">Explore New <span className="text-primary">Projects</span></h1>
              <p className="text-slate-500 text-lg font-medium max-w-2xl">Discover newly launched and ongoing residential/commercial projects with live inventory and sales insights.</p>
           </div>
           
           <div className="flex bg-slate-100 p-1.5 rounded-2xl border shrink-0 shadow-sm">
              <button onClick={() => setViewMode('card')} className={cn("px-6 h-10 rounded-xl transition-all flex items-center gap-2 font-black text-[10px] uppercase tracking-widest", viewMode === 'card' ? "bg-white text-slate-900 shadow-md" : "text-slate-400 hover:text-slate-600")}><LayoutGrid className="w-4 h-4" /> Cards</button>
              <button onClick={() => setViewMode('table')} className={cn("px-6 h-10 rounded-xl transition-all flex items-center gap-2 font-black text-[10px] uppercase tracking-widest", viewMode === 'table' ? "bg-white text-slate-900 shadow-md" : "text-slate-400 hover:text-slate-600")}><TableIcon className="w-4 h-4" /> Table</button>
              <button onClick={() => setViewMode('map')} className={cn("px-6 h-10 rounded-xl transition-all flex items-center gap-2 font-black text-[10px] uppercase tracking-widest", viewMode === 'map' ? "bg-white text-slate-900 shadow-md" : "text-slate-400 hover:text-slate-600")}><MapIcon className="w-4 h-4" /> Map</button>
           </div>
        </div>

        {/* SEARCH & FILTER CONSOLE */}
        <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden relative">
           <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none"><Building2 className="w-48 h-48" /></div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              <div className="space-y-2">
                 <Label className="text-[10px] font-black uppercase text-slate-400 ml-1">Search Project/Builder</Label>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <Input 
                      placeholder="e.g. Lodha, Godrej..." 
                      className="h-12 pl-10 rounded-xl border-slate-100 bg-slate-50/50 focus:bg-white transition-all shadow-inner"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                 </div>
              </div>
              <div className="space-y-2">
                 <Label className="text-[10px] font-black uppercase text-slate-400 ml-1">Location</Label>
                 <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50/50 border-none font-bold text-xs uppercase"><SelectValue placeholder="City" /></SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-2xl">
                       <SelectItem value="all">All Cities</SelectItem>
                       <SelectItem value="mumbai">Mumbai</SelectItem>
                       <SelectItem value="noida">Noida</SelectItem>
                       <SelectItem value="bangalore">Bangalore</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
              <div className="space-y-2">
                 <Label className="text-[10px] font-black uppercase text-slate-400 ml-1">Segment</Label>
                 <Select defaultValue="all">
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50/50 border-none font-bold text-xs uppercase"><SelectValue placeholder="Segment" /></SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-2xl">
                       <SelectItem value="all">All Segments</SelectItem>
                       <SelectItem value="luxury">Luxury</SelectItem>
                       <SelectItem value="premium">Premium</SelectItem>
                       <SelectItem value="affordable">Affordable</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
              <div className="space-y-2">
                 <Label className="text-[10px] font-black uppercase text-slate-400 ml-1">Status</Label>
                 <Select defaultValue="all">
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50/50 border-none font-bold text-xs uppercase"><SelectValue placeholder="Project Status" /></SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-2xl">
                       <SelectItem value="all">All Status</SelectItem>
                       <SelectItem value="new">New Launch</SelectItem>
                       <SelectItem value="ongoing">Ongoing</SelectItem>
                       <SelectItem value="rtm">Ready to Move</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
              <div className="flex items-end">
                 <Button className="w-full h-12 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 shadow-xl shadow-primary/20">
                    Apply Matrix <Zap className="w-4 h-4" />
                 </Button>
              </div>
           </div>
        </Card>

        {/* PROJECT LISTINGS GRID */}
        {viewMode === 'card' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
             {filteredProjects.map((project) => (
               <Card key={project.id} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white overflow-hidden ring-1 ring-slate-100 flex flex-col h-full">
                  {/* HERO BANNER */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                     <Image src={project.image} fill alt={project.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                     <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase px-3 py-1 shadow-xl animate-pulse">
                           {project.status}
                        </Badge>
                        <Badge className="bg-emerald-500 text-white border-none font-black text-[8px] uppercase px-3 py-1 shadow-xl">
                           RERA Verified
                        </Badge>
                     </div>
                     <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-black text-[8px] uppercase px-3 py-1 shadow-sm">
                           {project.city}
                        </Badge>
                     </div>
                     <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-xl bg-white p-1 relative overflow-hidden border border-white/20 shadow-inner shrink-0">
                              <Image src={project.builderLogo} fill alt="Logo" className="object-contain" />
                           </div>
                           <div className="space-y-0.5 min-w-0">
                              <h3 className="text-white font-black text-lg leading-none truncate">{project.name}</h3>
                              <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest truncate">{project.builder}</p>
                           </div>
                        </div>
                        <div className="text-right shrink-0">
                           <p className="text-white/60 text-[8px] font-black uppercase">Starts From</p>
                           <p className="text-white font-black text-xl leading-none">{project.startingPrice}</p>
                        </div>
                     </div>
                  </div>

                  <CardContent className="p-8 space-y-8 flex-1 flex flex-col">
                     {/* PROJECT KPIs */}
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 group/kpi hover:bg-primary/5 hover:border-primary/20 transition-all">
                           <div className="flex justify-between items-start">
                              <p className="text-[8px] font-black uppercase text-slate-400">Construction</p>
                              <HardHat className="w-3 h-3 text-primary opacity-20" />
                           </div>
                           <p className="text-sm font-black text-slate-900">{project.constructionProgress}%</p>
                           <Progress value={project.constructionProgress} className="h-1 bg-slate-200" />
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 group/kpi hover:bg-emerald-50 hover:border-emerald-200 transition-all">
                           <div className="flex justify-between items-start">
                              <p className="text-[8px] font-black uppercase text-slate-400">Appreciation</p>
                              <TrendingUp className="w-3 h-3 text-emerald-500 opacity-20" />
                           </div>
                           <p className="text-sm font-black text-emerald-600">{project.appreciation}</p>
                           <p className="text-[7px] font-bold text-slate-400 uppercase">Since Launch</p>
                        </div>
                     </div>

                     {/* INVENTORY WIDGET */}
                     <InventoryWidget inventory={project.inventory.slice(0, 2)} />

                     {/* PROJECT SPECS STRIP */}
                     <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-50">
                        <div className="text-center">
                           <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Towers</p>
                           <p className="text-xs font-black text-slate-900">{project.totalTowers}</p>
                        </div>
                        <div className="text-center border-x">
                           <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Units</p>
                           <p className="text-xs font-black text-slate-900">{project.totalUnits}</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Area</p>
                           <p className="text-xs font-black text-slate-900">{project.projectArea}</p>
                        </div>
                     </div>

                     {/* CTAs */}
                     <div className="pt-2 space-y-3 mt-auto">
                        <Link href={`/new-projects/${project.id}`} className="block">
                           <Button className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-[10px] tracking-[0.2em] shadow-xl group/btn">
                              Examine Project <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                           </Button>
                        </Link>
                        <div className="grid grid-cols-2 gap-3">
                           <Button variant="outline" className="h-11 rounded-xl border-2 font-black uppercase text-[9px] tracking-widest gap-2">
                              Brochure <Download className="w-3.5 h-3.5" />
                           </Button>
                           <Button variant="outline" className="h-11 rounded-xl border-2 font-black uppercase text-[9px] tracking-widest gap-2 text-primary border-primary/10 bg-primary/5 hover:bg-primary/10">
                              Schedule Visit <Clock className="w-3.5 h-3.5" />
                           </Button>
                        </div>
                     </div>
                  </CardContent>
               </Card>
             ))}
          </div>
        )}

        {/* SKELETON / EMPTY STATE */}
        {filteredProjects.length === 0 && (
          <div className="py-32 text-center bg-white border-4 border-dashed rounded-[4rem] space-y-6">
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                <Search className="w-12 h-12 text-slate-200" />
             </div>
             <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">No Projects Found</h3>
                <p className="text-slate-500 max-w-sm mx-auto">Try adjusting your filters or searching for another builder in {selectedCity}.</p>
             </div>
             <Button variant="outline" className="rounded-xl px-10 h-12 font-black uppercase text-xs border-2" onClick={handleReset}>Clear All Filters</Button>
          </div>
        )}

        {/* COMPARISON UPSELL */}
        <div className="p-12 md:p-20 bg-slate-950 text-white rounded-[4rem] relative overflow-hidden group shadow-3xl">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full -mr-48 -mt-48 blur-[120px] group-hover:scale-110 transition-transform duration-1000" />
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                 <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/20 text-primary rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-primary/20">
                    AI Decision Matrix
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black font-headline leading-tight">Compare <span className="text-primary">New Launches</span> Side-by-Side</h2>
                 <p className="text-slate-400 text-lg font-light leading-relaxed">
                    Can't decide between two elite builders? Use our comparison engine to audit RERA paperwork, floor efficiency, and rental yield forecasts.
                 </p>
                 <Button className="h-16 px-12 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black uppercase text-xs tracking-widest shadow-2xl">
                    Launch Comparison Matrix
                 </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { l: "Inventory Audit", i: Layers },
                   { l: "Developer Rating", i: Trophy },
                   { l: "Locality Yield", i: TrendingUp },
                   { l: "Legal Vetting", i: ShieldCheck }
                 ].map((item, i) => (
                   <div key={i} className="p-8 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 flex flex-col items-center text-center gap-5 hover:bg-white/10 transition-all cursor-default shadow-xl">
                      <item.i className="w-10 h-10 text-primary" />
                      <span className="text-xs font-black uppercase tracking-widest">{item.l}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

function handleReset() {
  window.location.reload();
}
