
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  Plus, 
  Calendar, 
  Phone, 
  MessageCircle, 
  ArrowRight,
  ShieldCheck,
  Building2,
  Target,
  BarChart3,
  Clock,
  MoreVertical,
  CheckCircle2,
  Smartphone,
  Star,
  Zap,
  RotateCcw,
  LayoutGrid,
  Filter,
  Copy,
  ChevronRight,
  UserPlus,
  MapPin,
  Layers
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const MOCK_STATS = [
  { label: "Active Listings", val: "24", icon: Building2, color: "text-blue-600" },
  { label: "Lead Conversion", val: "18.5%", icon: TrendingUp, color: "text-emerald-600" },
  { label: "Site Visits", val: "08", icon: Clock, color: "text-amber-600" },
  { label: "Total Commissions", val: "₹ 4.2 L", icon: Star, color: "text-primary" }
];

const MOCK_LEADS = [
  { id: 'L-1002', user: 'Sunil Mehta', source: 'Property Portal', interest: 'Luxury 3BHK', score: 92, status: 'Hot', phone: '+91 982XX 221XX' },
  { id: 'L-1005', user: 'Priya Rajan', source: 'Referral', interest: 'Commercial BKC', score: 85, status: 'Warm', phone: '+91 91XXX 001XX' },
  { id: 'L-1010', user: 'Karthik Rao', source: 'Direct Call', interest: 'Plot Sarjapur', score: 78, status: 'Cold', phone: '+91 77XXX 881XX' }
];

const MOCK_CALENDAR = [
  { time: '11:00 AM', event: 'Site Visit: Skyline 4B', client: 'Sunil Mehta', status: 'Confirmed' },
  { time: '02:30 PM', event: 'Negotiation: Lakeside', client: 'Priya Rajan', status: 'Pending' },
  { time: '05:00 PM', event: 'Follow-up Call', client: 'Karthik Rao', status: 'Scheduled' }
];

export default function AgentDashboard() {
  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
        <div className="space-y-4">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-3 py-1">Agent & Broker Dashboard</Badge>
          <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Ecosystem <span className="text-primary">CRM Console</span></h1>
          <p className="text-muted-foreground font-medium">Manage your multi-property inventory and elite client pipeline.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl h-11 px-6 font-bold border-2 gap-2">
             <Calendar className="w-4 h-4" /> View Calendar
          </Button>
          <Button className="rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
            <UserPlus className="w-4 h-4" /> New Client Intake
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR */}
        <aside className="lg:col-span-3 space-y-6">
           <Card className="border-none shadow-xl rounded-[2.5rem] p-8 text-center bg-white ring-1 ring-slate-100">
              <div className="relative w-24 h-24 mx-auto mb-6">
                 <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-pulse" />
                 <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                    <Image src="https://picsum.photos/seed/agent/200/200" fill alt="Agent" className="object-cover" />
                 </div>
              </div>
              <h3 className="text-xl font-black text-slate-900">Amit Singh</h3>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Senior RERA Consultant</p>
              <div className="mt-6 pt-6 border-t space-y-1">
                 <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 px-1">
                    <span>Performance</span>
                    <span>Top 5%</span>
                 </div>
                 <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[92%]" />
                 </div>
              </div>
           </Card>

           <Card className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white p-8 space-y-6">
              <h4 className="text-[10px] font-black uppercase text-primary tracking-widest">Fast Track Tools</h4>
              <div className="space-y-2">
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Copy className="w-4 h-4 text-primary" /> Generate Brochure
                 </Button>
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Layers className="w-4 h-4 text-primary" /> Compare Props
                 </Button>
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-primary" /> Compliance Check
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

           <Tabs defaultValue="leads" className="w-full">
              <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 inline-flex">
                <TabsTrigger value="leads" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Target className="w-3.5 h-3.5" /> Lead CRM
                </TabsTrigger>
                <TabsTrigger value="listings" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Building2 className="w-3.5 h-3.5" /> Managed Assets
                </TabsTrigger>
                <TabsTrigger value="calendar" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Calendar className="w-3.5 h-3.5" /> Agenda
                </TabsTrigger>
              </TabsList>

              <TabsContent value="leads" className="pt-8">
                 <Card className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white ring-1 ring-slate-100">
                    <div className="p-8 border-b bg-slate-50/50 flex justify-between items-center">
                       <h4 className="text-xl font-black uppercase tracking-tight">High-Intent Pipeline</h4>
                       <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="h-9 rounded-xl border-2 font-black text-[9px] uppercase tracking-widest"><Filter className="w-3 h-3 mr-2" /> Filter Leads</Button>
                          <Badge className="bg-primary text-white border-none font-black text-[10px] px-4 py-1.5 rounded-lg">Sync Pro</Badge>
                       </div>
                    </div>
                    <Table>
                       <TableHeader className="bg-slate-50/50">
                          <TableRow className="border-slate-100">
                             <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Client Identity</TableHead>
                             <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Asset Interest</TableHead>
                             <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Integrity Score</TableHead>
                             <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Temperature</TableHead>
                             <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                          </TableRow>
                       </TableHeader>
                       <TableBody>
                          {MOCK_LEADS.map((lead) => (
                             <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                                <TableCell className="py-8 pl-10">
                                   <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-md">
                                         {lead.user.charAt(0)}
                                      </div>
                                      <div>
                                         <p className="font-black text-slate-900 text-sm">{lead.user}</p>
                                         <p className="text-[10px] font-bold text-slate-400 uppercase">{lead.phone}</p>
                                      </div>
                                   </div>
                                </TableCell>
                                <TableCell className="py-8 text-center">
                                   <Badge variant="outline" className="border-slate-200 text-slate-500 font-black text-[9px] uppercase px-3 py-1 group-hover:border-primary/20 transition-all">
                                      {lead.interest}
                                   </Badge>
                                </TableCell>
                                <TableCell className="py-8 text-center">
                                   <div className="flex flex-col items-center gap-1">
                                      <span className="text-sm font-black text-slate-900">{lead.score}%</span>
                                      <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: `${lead.score}%` }} /></div>
                                   </div>
                                </TableCell>
                                <TableCell className="py-8 text-center">
                                   <Badge className={cn(
                                      "border-none font-black text-[9px] uppercase px-4 py-1 rounded-full shadow-sm",
                                      lead.status === 'Hot' ? "bg-red-50 text-red-600" : 
                                      lead.status === 'Warm' ? "bg-amber-50 text-amber-600" : 
                                      "bg-blue-50 text-blue-600"
                                   )}>{lead.status}</Badge>
                                </TableCell>
                                <TableCell className="py-8 pr-10 text-right">
                                   <div className="flex justify-end gap-2">
                                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-white shadow-sm border border-transparent hover:border-slate-200"><Phone className="w-4 h-4 text-slate-400 group-hover:text-primary" /></Button>
                                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-white shadow-sm border border-transparent hover:border-slate-200"><MessageCircle className="w-4 h-4 text-slate-400 group-hover:text-emerald-500" /></Button>
                                   </div>
                                </TableCell>
                             </TableRow>
                          ))}
                       </TableBody>
                    </Table>
                 </Card>
              </TabsContent>

              <TabsContent value="calendar" className="pt-8">
                 <Card className="border-none shadow-xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                       <h4 className="text-3xl font-black uppercase tracking-tight">Visit Schedule</h4>
                       <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-1.5 font-black text-[10px] uppercase">3 Events Confirmed</Badge>
                    </div>
                    <div className="space-y-4">
                       {MOCK_CALENDAR.map((event, i) => (
                         <div key={i} className="p-6 bg-slate-50 border rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 group hover:border-primary/20 transition-all">
                            <div className="flex items-center gap-6">
                               <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary font-black text-xs border shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                                  {event.time}
                               </div>
                               <div>
                                  <p className="text-lg font-black text-slate-900 leading-tight">{event.event}</p>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 flex items-center gap-1.5"><Smartphone className="w-3 h-3" /> Client: {event.client}</p>
                               </div>
                            </div>
                            <div className="flex items-center gap-4">
                               <Badge className={cn(
                                  "border-none font-black text-[9px] uppercase px-4 py-1.5 rounded-full",
                                  event.status === 'Confirmed' ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700"
                               )}>{event.status}</Badge>
                               <Button variant="ghost" size="icon" className="rounded-xl"><MoreVertical className="w-5 h-5 text-slate-400" /></Button>
                            </div>
                         </div>
                       ))}
                    </div>
                 </Card>
              </TabsContent>

              <TabsContent value="listings" className="pt-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2].map(i => (
                      <Card key={i} className="overflow-hidden border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 group hover:shadow-2xl transition-all">
                         <div className="relative aspect-video w-full overflow-hidden">
                            <Image src={`https://picsum.photos/seed/alst${i}/800/600`} fill alt="Prop" className="object-cover group-hover:scale-105 transition-transform" />
                            <div className="absolute top-4 left-4 flex gap-2">
                               <Badge className="bg-slate-900 text-white border-none font-black text-[8px] uppercase px-3 py-1">Direct from Owner</Badge>
                               <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase px-3 py-1">Active</Badge>
                            </div>
                         </div>
                         <div className="p-8 space-y-6">
                            <div className="flex justify-between items-start">
                               <div className="space-y-1">
                                  <h5 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight">Luxury 3BHK Penthouse</h5>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary" /> Worli, Mumbai</p>
                               </div>
                               <p className="text-xl font-black text-primary tracking-tighter">₹ 8.5 Cr</p>
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                               <div className="flex gap-4">
                                  <div className="text-center">
                                     <p className="text-[8px] font-black text-slate-400 uppercase">Leads</p>
                                     <p className="text-sm font-black text-slate-900">42</p>
                                  </div>
                                  <div className="text-center border-l pl-4">
                                     <p className="text-[8px] font-black text-slate-400 uppercase">Visits</p>
                                     <p className="text-sm font-black text-slate-900">12</p>
                                  </div>
                               </div>
                               <Button size="sm" variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-primary hover:bg-primary/5">Details <ChevronRight className="w-3.5 h-3.5" /></Button>
                            </div>
                         </div>
                      </Card>
                    ))}
                 </div>
              </TabsContent>
           </Tabs>
        </main>
      </div>
    </div>
  );
}
