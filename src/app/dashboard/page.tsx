"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  History, 
  Calendar, 
  LayoutGrid, 
  Bot, 
  Plus, 
  Phone, 
  MessageCircle, 
  Mail, 
  Eye, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Clock,
  Briefcase,
  Users,
  Target,
  TrendingUp,
  Building2,
  FileText,
  Wrench,
  CreditCard,
  Star,
  User,
  Zap,
  Filter,
  Search,
  MoreVertical,
  Check,
  X,
  Award,
  Home,
  Sparkles
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

type DashboardRole = 'buyer' | 'agent' | 'tenant';

export default function DashboardPage() {
  const [role, setRole] = useState<DashboardRole>('buyer');
  const [activeTab, setActiveTab] = useState('overview');

  // --- MOCK DATA FOR ROLES ---
  const ROLE_CONFIG = {
    buyer: {
      label: "Buyer Dashboard",
      kpis: [
        { label: "Views", val: "12", icon: Eye, color: "text-blue-600" },
        { label: "Saved", val: "08", icon: Star, color: "text-amber-500" },
        { label: "Tours", val: "03", icon: Calendar, color: "text-emerald-600" },
        { label: "Deals", val: "01", icon: Target, color: "text-primary" }
      ],
      aiInsight: "High-floor units in Borivali are seeing 8% monthly demand growth. Best time to finalize your bid on 'Sky City' is this week."
    },
    agent: {
      label: "Agent Command",
      kpis: [
        { label: "New Leads", val: "42", icon: Users, color: "text-blue-600" },
        { label: "Active", val: "15", icon: TrendingUp, color: "text-emerald-600" },
        { label: "Closed", val: "08", icon: Award, color: "text-primary" },
        { label: "Listings", val: "05", icon: Building2, color: "text-purple-600" }
      ],
      aiInsight: "You have 3 'Hot Leads' interested in luxury villas. Follow up within 2 hours to maintain a 92% conversion probability."
    },
    tenant: {
      label: "Tenant Hub",
      kpis: [
        { label: "Saved", val: "05", icon: Star, color: "text-blue-600" },
        { label: "Requests", val: "02", icon: Wrench, color: "text-amber-600" },
        { label: "Visits", val: "03", icon: MapPin, color: "text-emerald-600" },
        { label: "Agreements", val: "01", icon: FileText, color: "text-primary" }
      ],
      aiInsight: "Your agreement for 'Lodha Belmondo' expires in 45 days. Renew now to lock in current rental rates before the annual hike."
    }
  };

  const currentConfig = ROLE_CONFIG[role];

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      
      {/* 1. ROLE SWITCHER & HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-3 py-1">
               {currentConfig.label}
             </Badge>
             <div className="flex bg-slate-100 p-1 rounded-xl border">
                {(['buyer', 'agent', 'tenant'] as DashboardRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => { setRole(r); setActiveTab('overview'); }}
                    className={cn(
                      "px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
                      role === r ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    {r}
                  </button>
                ))}
             </div>
          </div>
          <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight">
            Welcome back, <span className="text-primary">Rahul</span>
          </h1>
          <p className="text-muted-foreground font-medium text-lg">Manage your property ecosystem journey from a single unified portal.</p>
        </div>
        <div className="flex gap-3 shrink-0">
           <Button variant="outline" className="rounded-xl h-11 px-6 font-bold border-2 gap-2">
              <History className="w-4 h-4" /> Activity Log
           </Button>
           <Button className="rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
              <Plus className="w-4 h-4" /> {role === 'agent' ? 'Post Property' : role === 'tenant' ? 'New Request' : 'Find Property'}
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 2. SIDEBAR - PROFILE & AI */}
        <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-32 h-fit">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white ring-1 ring-slate-100">
             <div className="p-8 text-center space-y-6">
                <div className="relative w-24 h-24 mx-auto">
                   <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                   <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                      <Image src="https://picsum.photos/seed/rahul/200/200" fill alt="User" className="object-cover" />
                   </div>
                   <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-xl border-4 border-white flex items-center justify-center text-white shadow-lg">
                      <ShieldCheck className="w-4 h-4" />
                   </div>
                </div>
                <div className="space-y-1">
                   <h3 className="text-xl font-black text-slate-900">Rahul Sharma</h3>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Verified {role}</p>
                </div>
                <div className="pt-4 border-t space-y-1">
                   <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400 px-1">
                      <span>Trust Score</span>
                      <span>85%</span>
                   </div>
                   <Progress value={85} className="h-1.5" />
                </div>
             </div>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-primary text-white p-8 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                <Bot className="w-32 h-32" />
             </div>
             <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-accent" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-widest">AI Intelligence</span>
                </div>
                <p className="text-sm font-light leading-relaxed italic">
                   "{currentConfig.aiInsight}"
                </p>
                <Button variant="outline" className="w-full h-10 rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/10 font-black text-[9px] uppercase tracking-widest">
                   Get Detailed Analysis
                </Button>
             </div>
          </Card>
        </aside>

        {/* 3. MAIN DASHBOARD AREA */}
        <main className="lg:col-span-9 space-y-8">
           
           {/* KPI GRID */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentConfig.kpis.map((kpi, i) => (
                <Card key={i} className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 group hover:shadow-md transition-all">
                   <div className="flex justify-between items-start mb-2">
                      <div className={cn("p-2 rounded-lg bg-slate-50 group-hover:bg-primary/5 transition-colors", kpi.color)}>
                         <kpi.icon className="w-4 h-4" />
                      </div>
                      <MoreVertical className="w-4 h-4 text-slate-300" />
                   </div>
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{kpi.label}</p>
                   <p className="text-3xl font-black text-slate-900">{kpi.val}</p>
                </Card>
              ))}
           </div>

           <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <ScrollArea className="w-full whitespace-nowrap mb-8 pb-3">
                <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 w-max inline-flex">
                  {role === 'buyer' && (
                    <>
                      <TabsTrigger value="overview" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <LayoutGrid className="w-3.5 h-3.5" /> Discovery
                      </TabsTrigger>
                      <TabsTrigger value="tours" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Calendar className="w-3.5 h-3.5" /> Tour Lifecycle
                      </TabsTrigger>
                      <TabsTrigger value="deals" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Target className="w-3.5 h-3.5" /> My Deals
                      </TabsTrigger>
                    </>
                  )}
                  {role === 'agent' && (
                    <>
                      <TabsTrigger value="overview" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Users className="w-3.5 h-3.5" /> Lead Pipeline
                      </TabsTrigger>
                      <TabsTrigger value="listings" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Building2 className="w-3.5 h-3.5" /> Listings
                      </TabsTrigger>
                      <TabsTrigger value="calendar" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Calendar className="w-3.5 h-3.5" /> Calendar
                      </TabsTrigger>
                    </>
                  )}
                  {role === 'tenant' && (
                    <>
                      <TabsTrigger value="overview" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Home className="w-3.5 h-3.5" /> Rental Search
                      </TabsTrigger>
                      <TabsTrigger value="agreements" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <FileText className="w-3.5 h-3.5" /> Agreements
                      </TabsTrigger>
                      <TabsTrigger value="maintenance" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Wrench className="w-3.5 h-3.5" /> Service Requests
                      </TabsTrigger>
                    </>
                  )}
                </TabsList>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>

              {/* BUYER CONTENT */}
              {role === 'buyer' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <TabsContent value="overview" className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white">
                           <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6">Recently Viewed</h4>
                           <div className="space-y-4">
                              {[
                                { title: "Oberoi Sky City", price: "₹ 4.5 Cr", loc: "Borivali East" },
                                { title: "Lodha Park", price: "₹ 8.2 Cr", loc: "Worli" }
                              ].map((p, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border group cursor-pointer hover:border-primary/20 transition-all">
                                   <div className="w-14 h-14 bg-slate-200 rounded-xl relative overflow-hidden shrink-0">
                                      <Image src={`https://picsum.photos/seed/prop${i}/100/100`} fill alt="P" className="object-cover" />
                                   </div>
                                   <div className="flex-1">
                                      <p className="font-black text-sm text-slate-900 group-hover:text-primary transition-colors">{p.title}</p>
                                      <p className="text-[10px] text-muted-foreground uppercase font-bold">{p.loc} • {p.price}</p>
                                   </div>
                                   <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-all" />
                                </div>
                              ))}
                           </div>
                        </Card>
                        <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white">
                           <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6">Market Trends</h4>
                           <div className="space-y-6">
                              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
                                 <TrendingUp className="w-8 h-8 text-emerald-600" />
                                 <div>
                                    <p className="text-sm font-black text-emerald-700 uppercase">Prices are rising</p>
                                    <p className="text-xs text-emerald-600 font-medium">+12.4% appreciation in your saved localities.</p>
                                 </div>
                              </div>
                              <Button variant="outline" className="w-full h-12 rounded-xl border-2 font-bold gap-2">
                                 Explore Data Hub <TrendingUp className="w-4 h-4" />
                              </Button>
                           </div>
                        </Card>
                     </div>
                  </TabsContent>
                  <TabsContent value="tours" className="space-y-6">
                     {[
                       { id: 'T-102', property: 'Piramal Aranya', status: 'Confirmed', date: 'Oct 28, 2024', time: '11:00 AM' },
                       { id: 'T-101', property: 'Godrej Urban Park', status: 'Pending', date: 'Nov 02, 2024', time: '04:30 PM' }
                     ].map((tour, i) => (
                       <Card key={i} className="border-none shadow-lg rounded-3xl bg-white p-6 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl transition-all">
                          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary border shrink-0">
                             <Calendar className="w-8 h-8" />
                          </div>
                          <div className="flex-1 space-y-1">
                             <div className="flex items-center gap-3">
                                <Badge className={cn(
                                  "border-none font-black text-[8px] uppercase tracking-widest px-2",
                                  tour.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                                )}>{tour.status}</Badge>
                                <span className="text-[10px] font-black text-slate-400 uppercase">{tour.id}</span>
                             </div>
                             <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors">{tour.property}</h4>
                             <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">{tour.date} • {tour.time}</p>
                          </div>
                          <div className="flex gap-2 w-full md:w-auto">
                             <Button variant="outline" size="sm" className="flex-1 md:flex-none rounded-xl h-10 border-2 font-bold">Reschedule</Button>
                             <Button size="sm" className="flex-1 md:flex-none rounded-xl h-10 font-bold px-6 shadow-lg">Start Interaction</Button>
                          </div>
                       </Card>
                     ))}
                  </TabsContent>
                </div>
              )}

              {/* AGENT CONTENT */}
              {role === 'agent' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <TabsContent value="overview" className="space-y-6">
                     <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                        <CardHeader className="bg-slate-50/50 p-10 border-b">
                           <div className="flex justify-between items-center">
                              <CardTitle className="text-2xl font-black uppercase tracking-tight">Lead Pipeline</CardTitle>
                              <Badge className="bg-primary text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase">LIVE</Badge>
                           </div>
                        </CardHeader>
                        <div className="p-0">
                           <table className="w-full">
                              <thead className="bg-slate-50 border-b">
                                 <tr>
                                    <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Prospect</th>
                                    <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Property Interest</th>
                                    <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Status</th>
                                    <th className="px-10 py-5 text-right text-[10px] font-black uppercase text-slate-400">Actions</th>
                                 </tr>
                              </thead>
                              <tbody className="divide-y">
                                 {[
                                   { name: "Anil K.", property: "Skyline Tower A", status: "New", time: "10m ago" },
                                   { name: "Megha S.", property: "Cyber City Phase 2", status: "Contacted", time: "2h ago" },
                                   { name: "Vikram J.", property: "Villa Royale", status: "Converted", time: "Yesterday" }
                                 ].map((lead, i) => (
                                   <tr key={i} className="hover:bg-slate-50 transition-colors">
                                      <td className="px-10 py-6">
                                         <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-xs text-primary">{lead.name.charAt(0)}</div>
                                            <div>
                                               <p className="font-black text-sm text-slate-900">{lead.name}</p>
                                               <p className="text-[9px] text-slate-400 uppercase font-bold">{lead.time}</p>
                                            </div>
                                         </div>
                                      </td>
                                      <td className="px-10 py-6">
                                         <Badge variant="outline" className="border-slate-200 text-slate-600 text-[9px] font-bold uppercase">{lead.property}</Badge>
                                      </td>
                                      <td className="px-10 py-6">
                                         <Badge className={cn(
                                           "border-none text-[8px] font-black uppercase px-2",
                                           lead.status === 'New' ? 'bg-blue-50 text-blue-700' : lead.status === 'Converted' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                                         )}>{lead.status}</Badge>
                                      </td>
                                      <td className="px-10 py-6 text-right">
                                         <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-white border"><MoreVertical className="w-4 h-4" /></Button>
                                      </td>
                                   </tr>
                                 ))}
                              </tbody>
                           </table>
                        </div>
                     </Card>
                  </TabsContent>
                  <TabsContent value="listings" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {[
                       { title: "Skyline Cyber City", status: "Live", views: 420, leads: 12 },
                       { title: "Villa Royale", status: "Pending", views: 85, leads: 2 }
                     ].map((item, i) => (
                       <Card key={i} className="overflow-hidden border-none shadow-md rounded-[2rem] bg-white group hover:shadow-xl transition-all">
                          <div className="relative aspect-video w-full">
                             <Image src={`https://picsum.photos/seed/list${i}/400/300`} fill alt="L" className="object-cover group-hover:scale-105 transition-transform" />
                             <div className="absolute top-4 left-4">
                                <Badge className={cn(
                                  "border-none font-black text-[9px] uppercase px-3 shadow-lg",
                                  item.status === 'Live' ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white'
                                )}>{item.status}</Badge>
                             </div>
                          </div>
                          <div className="p-6 space-y-4">
                             <h4 className="text-xl font-black text-slate-900">{item.title}</h4>
                             <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                                <div>
                                   <p className="text-[9px] font-black uppercase text-slate-400">Total Views</p>
                                   <p className="text-lg font-black text-slate-900">{item.views}</p>
                                </div>
                                <div>
                                   <p className="text-[9px] font-black uppercase text-slate-400">Inquiries</p>
                                   <p className="text-lg font-black text-primary">{item.leads}</p>
                                </div>
                             </div>
                             <Button className="w-full h-12 rounded-xl font-bold gap-2">Manage Listing <ArrowRight className="w-4 h-4" /></Button>
                          </div>
                       </Card>
                     ))}
                  </TabsContent>
                </div>
              )}

              {/* TENANT CONTENT */}
              {role === 'tenant' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <TabsContent value="overview" className="space-y-6">
                     <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white">
                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6">Recent Visits Scheduled</h4>
                        <div className="space-y-4">
                           {[
                             { property: "HSR Layout Studio", date: "Tomorrow, 10:30 AM", status: "Confirmed" },
                             { property: "Koramangala Flat", date: "Friday, 02:00 PM", status: "Requested" }
                           ].map((visit, i) => (
                             <div key={i} className="p-6 bg-slate-50 rounded-3xl border flex items-center justify-between gap-6 group cursor-default">
                                <div className="flex items-center gap-4">
                                   <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                                      <Clock className="w-6 h-6" />
                                   </div>
                                   <div>
                                      <p className="font-black text-slate-900 group-hover:text-primary transition-colors">{visit.property}</p>
                                      <p className="text-[10px] text-slate-400 font-bold uppercase">{visit.date}</p>
                                   </div>
                                </div>
                                <Badge className={cn(
                                  "border-none text-[8px] font-black uppercase px-3 py-1",
                                  visit.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'
                                )}>{visit.status}</Badge>
                             </div>
                           ))}
                        </div>
                     </Card>
                  </TabsContent>
                  <TabsContent value="agreements" className="space-y-6">
                     <Card className="p-10 border-none shadow-xl rounded-[3rem] bg-slate-900 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5">
                           <ShieldCheck className="w-48 h-48" />
                        </div>
                        <div className="relative z-10 space-y-8">
                           <div className="space-y-2">
                              <Badge className="bg-emerald-500 text-white border-none font-black text-[9px] uppercase px-4">Active Lease</Badge>
                              <h3 className="text-3xl font-black font-headline">Lodha Belmondo - Unit 4B</h3>
                              <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Lease ID: PNX-AG-99214</p>
                           </div>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-white/10">
                              <div>
                                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Monthly Rent</p>
                                 <p className="text-xl font-black text-emerald-400">₹ 45,000</p>
                              </div>
                              <div>
                                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Due Date</p>
                                 <p className="text-xl font-black text-white">5th Oct</p>
                              </div>
                              <div>
                                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Expiry</p>
                                 <p className="text-xl font-black text-amber-400">45 Days</p>
                              </div>
                              <div>
                                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Status</p>
                                 <p className="text-xl font-black text-emerald-400">Paid</p>
                              </div>
                           </div>
                           <div className="flex gap-4">
                              <Button className="h-12 px-8 rounded-xl font-bold bg-white text-slate-900 hover:bg-slate-100 shadow-xl">Pay Rent Online</Button>
                              <Button variant="outline" className="h-12 px-8 rounded-xl border-white/20 text-white hover:bg-white/10 font-bold">Download Agreement</Button>
                           </div>
                        </div>
                     </Card>
                  </TabsContent>
                  <TabsContent value="maintenance" className="space-y-6">
                     <div className="flex justify-between items-center mb-6">
                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">Active Service Requests</h4>
                        <Button className="rounded-xl h-10 font-bold gap-2">Raise Ticket <Plus className="w-4 h-4" /></Button>
                     </div>
                     {[
                       { id: 'SR-842', type: 'Plumbing', status: 'In Progress', date: '2 days ago' },
                       { id: 'SR-840', type: 'Electrical', status: 'Completed', date: '15 days ago' }
                     ].map((req, i) => (
                       <Card key={i} className="p-6 border-none shadow-sm rounded-3xl bg-white ring-1 ring-slate-100 flex items-center justify-between gap-6 hover:shadow-md transition-all">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-primary">
                                <Wrench className="w-6 h-6" />
                             </div>
                             <div>
                                <p className="font-black text-slate-900">{req.type}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">{req.id} • {req.date}</p>
                             </div>
                          </div>
                          <Badge className={cn(
                            "border-none text-[8px] font-black uppercase px-3 py-1",
                            req.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                          )}>{req.status}</Badge>
                       </Card>
                     ))}
                  </TabsContent>
                </div>
              )}
           </Tabs>
        </main>
      </div>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t p-4 flex gap-3 shadow-2xl">
         <Button className="flex-1 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
            {role === 'agent' ? 'Manage Leads' : role === 'tenant' ? 'Pay Rent' : 'Search Hub'}
         </Button>
         <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2">
            <Plus className="w-6 h-6" />
         </Button>
         <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2">
            <Bot className="w-6 h-6" />
         </Button>
      </div>
    </div>
  );
}
