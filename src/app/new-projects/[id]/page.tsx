
"use client";

import { useState, use, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Download, 
  Clock, 
  Star, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  Video, 
  FileText, 
  LayoutGrid, 
  Target, 
  ChevronLeft,
  Calendar,
  Maximize2,
  Phone,
  MessageCircle,
  Brain,
  HardHat,
  Trophy,
  Waves,
  Dumbbell
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { NEW_PROJECTS } from '@/lib/projects-data';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer 
} from 'recharts';
import InventoryWidget from '@/components/project/InventoryWidget';
import ProjectConstructionTracker from '@/components/project/ProjectConstructionTracker';

const TREND_DATA = [
  { year: '2021', value: 6500 },
  { year: '2022', value: 7200 },
  { year: '2023', value: 7800 },
  { year: '2024', value: 8500 },
  { year: '2025', value: 9800 }
];

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const project = NEW_PROJECTS.find(p => p.id === resolvedParams.id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-black">Project Intelligence Not Found</h2>
          <Link href="/new-projects"><Button variant="outline">Back to Projects</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 pb-20">
      {/* STICKY SUB-NAV */}
      <div className="bg-white border-b sticky top-[64px] z-50 py-4 shadow-sm">
         <div className="container px-4 max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/new-projects">
               <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500">
                  <ChevronLeft className="w-4 h-4" /> Back to Explore
               </Button>
            </Link>
            <div className="flex items-center gap-6">
               <div className="hidden md:flex items-center gap-3 border-r pr-6">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 p-1.5 relative overflow-hidden border">
                     <Image src={project.builderLogo} fill alt="Logo" className="object-contain" />
                  </div>
                  <div className="space-y-0.5">
                     <p className="text-[10px] font-black text-slate-900 leading-none uppercase">{project.name}</p>
                     <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{project.builder}</p>
                  </div>
               </div>
               <div className="flex gap-2">
                  <Button variant="outline" className="h-10 rounded-xl font-black uppercase text-[9px] tracking-widest border-2">Compare</Button>
                  <Button className="h-10 px-6 rounded-xl font-black uppercase text-[9px] tracking-widest shadow-xl shadow-primary/20">Site Visit</Button>
               </div>
            </div>
         </div>
      </div>

      <div className="container px-4 max-w-7xl mx-auto py-12 space-y-12">
        
        {/* SECTION 1: HERO & CORE INTEL */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                 <div className="flex flex-wrap items-center gap-3">
                    <Badge className="bg-primary text-white border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-full">{project.status}</Badge>
                    <Badge variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50/50 font-black text-[10px] uppercase px-4 py-1.5 rounded-full">RERA: {project.reraId}</Badge>
                    <Badge variant="outline" className="border-slate-200 text-slate-500 font-black text-[10px] uppercase px-4 py-1.5 rounded-full">{project.segment}</Badge>
                 </div>
                 <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none uppercase">{project.name}</h1>
                 <p className="text-lg text-slate-500 font-medium flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> {project.location}, {project.city}, {project.pincode}
                 </p>
              </div>

              {/* HIGH FIDELITY GALLERY */}
              <div className="relative aspect-video w-full rounded-[3rem] overflow-hidden shadow-2xl group">
                 <Image src={project.image} fill alt="Hero" className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                    <div className="flex gap-3">
                       <Button size="sm" className="rounded-xl bg-white/20 backdrop-blur-md text-white border-white/20 hover:bg-white/30 font-black uppercase text-[10px] tracking-widest gap-2">
                          <LayoutGrid className="w-4 h-4" /> View 24 Photos
                       </Button>
                       <Button size="sm" className="rounded-xl bg-white/20 backdrop-blur-md text-white border-white/20 hover:bg-white/30 font-black uppercase text-[10px] tracking-widest gap-2">
                          <Video className="w-4 h-4" /> Master Video
                       </Button>
                    </div>
                    <div className="flex -space-x-4">
                       {[1,2,3,4].map(i => (
                         <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-xl">
                            <Image src={`https://picsum.photos/seed/user${i}/100/100`} fill alt="User" />
                         </div>
                       ))}
                       <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[8px] font-black text-white shadow-xl z-10">
                          +120
                       </div>
                    </div>
                 </div>
              </div>

              {/* PROJECT ATTRIBUTES */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {[
                   { l: "Starting At", v: project.startingPrice, i: TrendingUp, c: "text-primary" },
                   { l: "Construction", v: `${project.constructionProgress}%`, i: HardHat, c: "text-orange-500" },
                   { l: "Possession", v: project.possessionDate, i: Clock, c: "text-blue-500" },
                   { l: "Demand Score", v: project.demandLevel, i: Target, c: "text-emerald-500" }
                 ].map((attr, i) => (
                   <Card key={i} className="p-6 border-none shadow-sm rounded-[2rem] bg-white ring-1 ring-slate-100 group hover:shadow-md transition-all">
                      <attr.i className={cn("w-6 h-6 mb-3", attr.c)} />
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{attr.l}</p>
                      <p className="text-base font-black text-slate-900 tracking-tight">{attr.v}</p>
                   </Card>
                 ))}
              </div>
           </div>

           {/* SALES SIDEBAR */}
           <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <Card className="border-none shadow-2xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                 <CardHeader className="bg-slate-900 text-white p-10 text-center space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Limited Inventory</p>
                    <CardTitle className="text-3xl font-black tracking-tight">Express Interest</CardTitle>
                    <CardDescription className="text-slate-400 text-sm">Secure priority slot for the next tower launch.</CardDescription>
                 </CardHeader>
                 <CardContent className="p-10 space-y-6">
                    <Button className="w-full h-16 rounded-[2rem] bg-primary hover:bg-primary/90 text-white font-black uppercase text-xs tracking-[0.2em] shadow-3xl shadow-primary/20 transition-all active:scale-95">
                       Unlock Pricing Matrix <ArrowRight className="w-4 h-4 ml-3" />
                    </Button>
                    <div className="grid grid-cols-2 gap-3">
                       <Button variant="outline" className="h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2">
                          <Phone className="w-4 h-4" /> Call Agent
                       </Button>
                       <Button variant="outline" className="h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2 text-emerald-600 border-emerald-100 bg-emerald-50/50">
                          <MessageCircle className="w-4 h-4" /> WhatsApp
                       </Button>
                    </div>
                    <div className="pt-6 border-t border-slate-50 space-y-4">
                       <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">12 Units booked this week</p>
                       </div>
                       <Button variant="ghost" className="w-full h-11 rounded-xl text-slate-400 hover:text-primary font-black uppercase text-[9px] tracking-widest gap-2">
                          <Download className="w-3.5 h-3.5" /> Download Project Kit
                       </Button>
                    </div>
                 </CardContent>
              </Card>

              {/* AI MATCH CARD */}
              <Card className="p-8 bg-primary text-white rounded-[2.5rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                    <Brain className="w-24 h-24" />
                 </div>
                 <div className="relative z-10 space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">AI Strategic Match</h4>
                    <p className="text-xl font-bold leading-tight">
                       "Based on your profile, this project offers the <span className="underline decoration-accent decoration-4 underline-offset-4">highest ROI</span> in Mumbai North."
                    </p>
                    <Button size="sm" variant="outline" className="rounded-xl border-white/20 bg-white/10 text-white font-black uppercase text-[9px] tracking-widest">Full Analysis</Button>
                 </div>
              </Card>
           </div>
        </section>

        {/* SECTION 2: TABS DISCOVERY */}
        <section className="space-y-8">
           <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-white border-2 p-1.5 h-16 rounded-[2rem] shadow-sm gap-2 w-full justify-start overflow-x-auto no-scrollbar">
                 <TabsTrigger value="overview" className="rounded-2xl px-8 font-black uppercase text-[10px] tracking-widest h-full data-[state=active]:bg-slate-900 data-[state=active]:text-white">Master Plan</TabsTrigger>
                 <TabsTrigger value="inventory" className="rounded-2xl px-8 font-black uppercase text-[10px] tracking-widest h-full data-[state=active]:bg-slate-900 data-[state=active]:text-white">Inventory Heatmap</TabsTrigger>
                 <TabsTrigger value="tracker" className="rounded-2xl px-8 font-black uppercase text-[10px] tracking-widest h-full data-[state=active]:bg-slate-900 data-[state=active]:text-white">Progress Log</TabsTrigger>
                 <TabsTrigger value="investment" className="rounded-2xl px-8 font-black uppercase text-[10px] tracking-widest h-full data-[state=active]:bg-slate-900 data-[state=active]:text-white">Yield Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="pt-10 space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8 space-y-10">
                       <div className="space-y-6">
                          <h3 className="text-2xl font-black uppercase tracking-tight border-l-4 border-primary pl-4">Project Narrative</h3>
                          <p className="text-slate-600 text-lg leading-relaxed font-light">{project.description}</p>
                       </div>
                       <div className="space-y-6">
                          <h3 className="text-2xl font-black uppercase tracking-tight border-l-4 border-primary pl-4">Signature Amenities</h3>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                             {project.amenities.map((amenity, i) => (
                               <div key={i} className="p-5 bg-white border border-slate-100 rounded-3xl flex flex-col items-center text-center gap-3 group hover:border-primary/20 transition-all shadow-sm">
                                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                     <Sparkles className="w-5 h-5" />
                                  </div>
                                  <span className="text-[10px] font-black uppercase text-slate-700">{amenity}</span>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                    <div className="lg:col-span-4 space-y-6">
                       <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                          <h4 className="text-sm font-black uppercase text-slate-900 border-b pb-4">Physical Specs</h4>
                          <div className="space-y-4">
                             {[
                               { l: "Towers", v: project.totalTowers, i: Building2 },
                               { l: "Floors", v: project.totalFloors, i: Layers },
                               { l: "Total Area", v: project.projectArea, i: Maximize2 },
                               { l: "Builder Experience", v: project.experience, i: Trophy }
                             ].map((spec, i) => (
                               <div key={i} className="flex justify-between items-center text-xs font-bold">
                                  <div className="flex items-center gap-3 text-slate-400">
                                     <spec.i className="w-4 h-4" />
                                     <span className="uppercase tracking-widest text-[9px]">{spec.l}</span>
                                  </div>
                                  <span className="text-slate-900">{spec.v}</span>
                               </div>
                             ))}
                          </div>
                       </Card>
                    </div>
                 </div>
              </TabsContent>

              <TabsContent value="inventory" className="pt-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <Card className="border-none shadow-2xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                    <div className="p-10 border-b bg-slate-50/50 flex justify-between items-center">
                       <div>
                          <h3 className="text-2xl font-black uppercase tracking-tight">Inventory Intelligence</h3>
                          <p className="text-sm text-slate-400 font-medium">BHK-wise availability audit across all active towers.</p>
                       </div>
                       <Badge className="bg-emerald-50 text-emerald-700 border-none font-black px-4 py-2 rounded-full animate-pulse shadow-sm uppercase text-[10px]">
                          85% Unit Occupancy
                       </Badge>
                    </div>
                    <div className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                       {project.inventory.map((item, i) => (
                         <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-6 group hover:bg-white hover:shadow-2xl transition-all duration-500">
                            <div className="flex justify-between items-start">
                               <div className="space-y-1">
                                  <h4 className="text-2xl font-black text-slate-900 tracking-tight">{item.type}</h4>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.area}</p>
                               </div>
                               <Badge className="bg-primary text-white border-none font-black text-[10px] px-3">{item.price}</Badge>
                            </div>
                            <div className="space-y-3">
                               <div className="flex justify-between text-[9px] font-black uppercase text-slate-400">
                                  <span>Units Occupied</span>
                                  <span className="text-emerald-600">{Math.round((item.sold/item.total)*100)}%</span>
                               </div>
                               <Progress value={(item.sold/item.total)*100} className="h-2" />
                            </div>
                            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                               <div className="text-center">
                                  <p className="text-lg font-black text-slate-900">{item.total}</p>
                                  <p className="text-[7px] font-black text-slate-400 uppercase">Total</p>
                               </div>
                               <div className="text-center border-x">
                                  <p className="text-lg font-black text-emerald-600">{item.sold}</p>
                                  <p className="text-[7px] font-black text-slate-400 uppercase">Sold</p>
                               </div>
                               <div className="text-center">
                                  <p className="text-lg font-black text-primary">{item.available}</p>
                                  <p className="text-[7px] font-black text-slate-400 uppercase">Avail.</p>
                               </div>
                            </div>
                            <Button variant="outline" className="w-full h-11 rounded-xl font-black uppercase text-[9px] tracking-widest border-2">Request Floor Plan</Button>
                         </div>
                       ))}
                    </div>
                 </Card>
              </TabsContent>

              <TabsContent value="tracker" className="pt-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8">
                       <ProjectConstructionTracker milestones={project.milestones} />
                    </div>
                    <div className="lg:col-span-4 space-y-6">
                       <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-6 opacity-10"><Clock className="w-24 h-24" /></div>
                          <div className="relative z-10 space-y-6">
                             <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Compliance Status</h4>
                             <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                   <ShieldCheck className="w-8 h-8 text-emerald-500" />
                                   <div>
                                      <p className="text-sm font-black uppercase">RERA Compliant</p>
                                      <p className="text-[10px] text-slate-400 font-medium">All quarterly reports verified.</p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-4">
                                   <Building2 className="w-8 h-8 text-primary" />
                                   <div>
                                      <p className="text-sm font-black uppercase">OC Received (Phase 1)</p>
                                      <p className="text-[10px] text-slate-400 font-medium">Ready for possession handover.</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </Card>
                    </div>
                 </div>
              </TabsContent>

              <TabsContent value="investment" className="pt-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <Card className="border-none shadow-2xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                    <div className="p-10 border-b bg-slate-50/50 flex flex-col md:flex-row justify-between items-center gap-6">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-inner">
                             <TrendingUp className="w-7 h-7" />
                          </div>
                          <div>
                             <h3 className="text-2xl font-black uppercase tracking-tight leading-none">Yield & Value Forecast</h3>
                             <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Price movement tracking from launch to current phase.</p>
                          </div>
                       </div>
                       <div className="text-right shrink-0">
                          <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Current Appreciation</p>
                          <Badge className="bg-emerald-50 text-emerald-700 border-none font-black px-4 py-2 rounded-full text-lg shadow-sm">
                             {project.appreciation} YoY
                          </Badge>
                       </div>
                    </div>
                    <div className="p-10">
                       <div className="h-[400px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                             <AreaChart data={TREND_DATA}>
                                <defs>
                                   <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                   </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} dy={10} />
                                <YAxis hide />
                                <RechartsTooltip 
                                   contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '16px'}}
                                   itemStyle={{fontSize: '12px', fontWeight: '900'}}
                                   labelStyle={{fontSize: '10px', fontWeight: '900', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase'}}
                                />
                                <Area type="monotone" name="Avg. Value (₹)" dataKey="value" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" animationDuration={1500} />
                             </AreaChart>
                          </ResponsiveContainer>
                       </div>
                    </div>
                 </Card>
              </TabsContent>
           </Tabs>
        </section>

      </div>
    </div>
  );
}
