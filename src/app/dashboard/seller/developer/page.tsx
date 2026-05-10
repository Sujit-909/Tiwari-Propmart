
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Target, 
  TrendingUp, 
  Plus, 
  LayoutGrid, 
  Zap, 
  BarChart3, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  Trophy,
  Users,
  MoreVertical,
  Layers,
  Flame,
  Milestone,
  ShieldAlert,
  Phone,
  FileText,
  MapPin,
  Clock,
  Briefcase,
  ExternalLink,
  Smartphone,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from '@/components/ui/progress';

const MOCK_STATS = [
  { label: "Total Inventory", val: "450", icon: Building2, color: "text-blue-600" },
  { label: "Units Sold", val: "312", icon: CheckCircle2, color: "text-emerald-600" },
  { label: "Construction %", val: "92%", icon: HardHat, color: "text-amber-600" },
  { label: "Revenue (MTD)", val: "₹ 12.5 Cr", icon: TrendingUp, color: "text-primary" }
];

const MOCK_PROJECTS = [
  { id: 'PRJ-101', name: 'Ishtika Anahata', location: 'Borivali East', units: 120, sold: 108, progress: 95, rera: 'P51800003582', status: 'Finishing', image: 'https://picsum.photos/seed/prj1/800/600' },
  { id: 'PRJ-102', name: 'Ishtika Nakshatra', location: 'Kandivali', units: 240, sold: 185, progress: 45, rera: 'P51800005521', status: 'RERA Pending', image: 'https://picsum.photos/seed/prj2/800/600' }
];

const CONSTRUCTION_MILESTONES = [
  { title: "Foundation & Plinth", progress: 100, date: "Closed May 2024", status: "Done" },
  { title: "Structure & RC Work", progress: 100, date: "Closed Aug 2024", status: "Done" },
  { title: "Brickwork & Internal Plaster", progress: 85, date: "Est. Oct 2024", status: "Ongoing" },
  { title: "External Painting & Finishing", progress: 15, date: "Est. Dec 2024", status: "Scheduled" }
];

export default function DeveloperDashboard() {
  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
        <div className="space-y-4">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-3 py-1">Developer & Builder Dashboard</Badge>
          <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Project <span className="text-primary">Lifecycle Command</span></h1>
          <p className="text-muted-foreground font-medium">Manage projects, inventory, sales pipeline and construction milestones.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl h-11 px-6 font-bold border-2 gap-2">
             <FileText className="w-4 h-4" /> Download Sales Report
          </Button>
          <Button className="rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
            <Plus className="w-4 h-4" /> Launch New Project
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR */}
        <aside className="lg:col-span-3 space-y-6">
           <Card className="border-none shadow-xl rounded-[2.5rem] p-8 text-center bg-white ring-1 ring-slate-100">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner text-primary">
                 <Building2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Ishtika Group</h3>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Verified Developer</p>
              <div className="mt-6 pt-6 border-t space-y-4">
                 <div className="flex items-center gap-3 text-[10px] font-bold text-emerald-600 bg-emerald-50 p-2 rounded-xl border border-emerald-100 uppercase">
                    <ShieldCheck className="w-4 h-4" /> Grade-A Verified
                 </div>
                 <div className="flex items-center justify-between px-1">
                    <p className="text-[8px] font-black uppercase text-slate-400">Total served</p>
                    <p className="text-xs font-black text-slate-900">12,500+ Buyers</p>
                 </div>
              </div>
           </Card>

           <Card className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white p-8 space-y-6">
              <h4 className="text-[10px] font-black uppercase text-primary tracking-widest">Inventory Shortcuts</h4>
              <div className="space-y-2">
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Layers className="w-4 h-4 text-primary" /> Unit Heatmap
                 </Button>
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Zap className="w-4 h-4 text-primary" /> Publish Flash Offers
                 </Button>
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Smartphone className="w-4 h-4 text-primary" /> Update Construction
                 </Button>
              </div>
           </Card>
        </aside>

        {/* MAIN */}
        <main className="lg:col-span-9 space-y-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {MOCK_STATS.map((s, i) => (
                <Card key={i} className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 group hover:shadow-md transition-all">
                   <div className={cn("w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-3 group-hover:bg-primary/5", s.color)}>
                      <s.icon className="w-5 h-5" />
                   </div>
                   <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1">{s.label}</p>
                   <p className="text-2xl font-black text-slate-900">{s.val}</p>
                </Card>
              ))}
           </div>

           <Tabs defaultValue="projects" className="w-full">
              <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 inline-flex">
                <TabsTrigger value="projects" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <LayoutGrid className="w-3.5 h-3.5" /> Project Portfolio
                </TabsTrigger>
                <TabsTrigger value="inventory" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Layers className="w-3.5 h-3.5" /> Inventory Control
                </TabsTrigger>
                <TabsTrigger value="tracker" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <HardHat className="w-3.5 h-3.5" /> Construction Tracker
                </TabsTrigger>
                <TabsTrigger value="partners" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Briefcase className="w-3.5 h-3.5" /> Channel Partners
                </TabsTrigger>
              </TabsList>

              <TabsContent value="projects" className="pt-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {MOCK_PROJECTS.map((prj) => (
                      <Card key={prj.id} className="overflow-hidden border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 group hover:shadow-2xl transition-all">
                         <div className="relative aspect-video w-full overflow-hidden">
                            <Image src={prj.image} fill alt="Project" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute top-4 left-4 flex gap-2">
                               <Badge className="bg-emerald-500 text-white border-none font-black text-[8px] uppercase px-3 py-1 shadow-xl">RERA: {prj.rera}</Badge>
                               <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-black text-[8px] uppercase px-3 py-1">{prj.status}</Badge>
                            </div>
                         </div>
                         <div className="p-8 space-y-6">
                            <div className="flex justify-between items-start">
                               <div className="space-y-1">
                                  <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight">{prj.name}</h4>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary" /> {prj.location}</p>
                               </div>
                            </div>
                            <div className="space-y-2">
                               <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                                  <span>Units Sold</span>
                                  <span>{prj.sold} / {prj.units}</span>
                               </div>
                               <Progress value={(prj.sold/prj.units)*100} className="h-1.5" />
                            </div>
                            <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                               <div className="text-center">
                                  <p className="text-[10px] font-black text-slate-400 uppercase">Sales Index</p>
                                  <p className="text-sm font-black text-emerald-600">Strong</p>
                               </div>
                               <Link href={`/new-projects/${prj.id}`}>
                                  <Button variant="ghost" size="sm" className="rounded-xl font-black uppercase text-[10px] tracking-widest text-primary gap-2 hover:bg-primary/5">Project Analytics <ChevronRight className="w-3.5 h-3.5" /></Button>
                               </Link>
                            </div>
                         </div>
                      </Card>
                    ))}
                 </div>
              </TabsContent>

              <TabsContent value="tracker" className="pt-8">
                 <Card className="border-none shadow-xl rounded-[3.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                    <div className="p-10 border-b bg-slate-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-sm">
                             <Milestone className="w-6 h-6" />
                          </div>
                          <div>
                             <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Milestone Ledger</h4>
                             <p className="text-xs font-bold text-slate-400 uppercase mt-1">Live Progress Audit for Project: Anahata</p>
                          </div>
                       </div>
                       <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[11px] px-6 py-2 rounded-full animate-pulse shadow-sm">
                          Overall Progress: 92%
                       </Badge>
                    </div>
                    <div className="p-10 space-y-8">
                       {CONSTRUCTION_MILESTONES.map((mile, i) => (
                         <div key={i} className="flex flex-col md:flex-row items-center gap-10 group">
                            <div className="hidden md:flex flex-col items-center gap-1 w-24 shrink-0">
                               <p className="text-lg font-black text-slate-900">{mile.progress}%</p>
                               <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                            </div>
                            <div className="flex-1 space-y-3 w-full">
                               <div className="flex justify-between items-center">
                                  <h5 className="text-lg font-black text-slate-900 uppercase tracking-tight">{mile.title}</h5>
                                  <Badge className={cn(
                                     "border-none font-black text-[8px] uppercase px-3 py-1 rounded-lg",
                                     mile.status === 'Done' ? "bg-emerald-100 text-emerald-700" : 
                                     mile.status === 'Ongoing' ? "bg-blue-100 text-blue-700" : 
                                     "bg-slate-100 text-slate-500"
                                  )}>{mile.status}</Badge>
                               </div>
                               <Progress value={mile.progress} className="h-2" />
                               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{mile.date}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                    <div className="p-10 bg-slate-50 border-t flex justify-between items-center">
                       <p className="text-[10px] font-medium text-slate-500 italic max-w-sm">"Weekly progress videos and material audit reports have been shared with active buyers."</p>
                       <Button className="rounded-xl h-11 px-8 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
                          Upload Update <Plus className="w-4 h-4" />
                       </Button>
                    </div>
                 </Card>
              </TabsContent>

              <TabsContent value="partners" className="pt-8 space-y-8">
                 <Card className="p-10 border-none shadow-xl rounded-[3rem] bg-slate-900 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10"><Briefcase className="w-48 h-48 text-primary" /></div>
                    <div className="relative z-10 space-y-6">
                       <h4 className="text-3xl font-black tracking-tight leading-none uppercase">Channel Partner Hub</h4>
                       <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                          Manage registration, lead allocation, and commission structure for your certified broker network.
                       </p>
                       <div className="flex flex-wrap gap-4 pt-4">
                          <Button className="h-14 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-sm uppercase tracking-widest shadow-2xl">
                             Add New Partner
                          </Button>
                          <Button variant="outline" className="h-14 px-10 rounded-2xl border-white/20 text-white hover:bg-white/10 font-black text-sm uppercase tracking-widest">
                             Network Analytics
                          </Button>
                       </div>
                    </div>
                 </Card>
              </TabsContent>
           </Tabs>
        </main>
      </div>
    </div>
  );
}
