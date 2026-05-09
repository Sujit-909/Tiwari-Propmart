
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  Eye, 
  TrendingUp, 
  Plus, 
  Edit, 
  Share2, 
  Trash2, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  Calendar,
  LayoutGrid,
  BarChart3,
  Search,
  ArrowRight,
  Zap,
  MoreVertical,
  MapPin,
  Target,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const MOCK_STATS = [
  { label: "Total Properties", val: "04", icon: Building2, color: "text-blue-600" },
  { label: "Total Views", val: "1,240", icon: Eye, color: "text-purple-600" },
  { label: "Enquiries", val: "28", icon: MessageSquare, color: "text-emerald-600" },
  { label: "Conversion %", val: "12.4%", icon: TrendingUp, color: "text-primary" }
];

const MOCK_LISTINGS = [
  { id: 'P-101', title: 'Skyline Residency Flat 4B', location: 'Borivali East', price: '1.25 Cr', views: 840, enquiries: 12, tours: 5, status: 'Active', image: 'https://picsum.photos/seed/lst1/200/200', score: 92 },
  { id: 'P-102', title: 'Modern Studio Koramangala', location: 'Bangalore', price: '45 L', views: 400, enquiries: 16, tours: 3, status: 'Active', image: 'https://picsum.photos/seed/lst2/200/200', score: 88 },
];

const MOCK_ENQUIRIES = [
  { id: 'E-921', user: 'Anil Gupta', type: 'Site Visit', time: '10m ago', property: 'P-101', status: 'New' },
  { id: 'E-882', user: 'Megha Singh', type: 'Call Request', time: '2h ago', property: 'P-101', status: 'In-Progress' },
  { id: 'E-741', user: 'Vikram Joshi', type: 'Message', time: 'Yesterday', property: 'P-102', status: 'Responded' }
];

const CHART_DATA = [
  { name: 'Mon', views: 120 },
  { name: 'Tue', views: 150 },
  { name: 'Wed', views: 180 },
  { name: 'Thu', views: 140 },
  { name: 'Fri', views: 210 },
  { name: 'Sat', views: 320 },
  { name: 'Sun', views: 280 },
];

export default function OwnerDashboard() {
  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
        <div className="space-y-4">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-3 py-1">Owner Property Dashboard</Badge>
          <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Manage your <span className="text-primary">Properties</span></h1>
          <p className="text-muted-foreground font-medium">Enquiries, visits, and sales hub for your listed assets.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/post">
            <Button className="rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
              <Plus className="w-4 h-4" /> Add New Property
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR */}
        <aside className="lg:col-span-3 space-y-6">
           <Card className="border-none shadow-xl rounded-[2.5rem] p-8 text-center bg-white ring-1 ring-slate-100">
              <div className="relative w-24 h-24 mx-auto mb-6">
                 <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                 <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                    <Image src="https://picsum.photos/seed/rahul/200/200" fill alt="Owner" className="object-cover" />
                 </div>
              </div>
              <h3 className="text-xl font-black text-slate-900">Rahul Sharma</h3>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Verified Owner</p>
           </Card>

           <Card className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white p-8 space-y-6">
              <h4 className="text-[10px] font-black uppercase text-primary tracking-widest">Quick Actions</h4>
              <div className="space-y-2">
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Zap className="w-4 h-4 text-primary" /> Boost Listing
                 </Button>
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Calendar className="w-4 h-4 text-primary" /> Schedule Visits
                 </Button>
                 <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                    <Users className="w-4 h-4 text-primary" /> Download Leads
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
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{s.label}</p>
                   <p className="text-2xl font-black text-slate-900">{s.val}</p>
                </Card>
              ))}
           </div>

           <Tabs defaultValue="listings" className="w-full">
              <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 inline-flex">
                <TabsTrigger value="listings" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Building2 className="w-3.5 h-3.5" /> My Listings
                </TabsTrigger>
                <TabsTrigger value="enquiries" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <Users className="w-3.5 h-3.5" /> Enquiries
                </TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                  <BarChart3 className="w-3.5 h-3.5" /> Analytics
                </TabsTrigger>
              </TabsList>

              <TabsContent value="listings" className="pt-8 space-y-6">
                 {MOCK_LISTINGS.map((listing) => (
                   <Card key={listing.id} className="overflow-hidden border-none shadow-lg rounded-[2.5rem] bg-white group hover:shadow-2xl transition-all ring-1 ring-slate-100">
                      <div className="flex flex-col md:flex-row h-full">
                         <div className="relative aspect-square md:w-64 h-48 md:h-auto shrink-0 overflow-hidden">
                            <Image src={listing.image} fill alt="Prop" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-4 left-4">
                               <Badge className="bg-emerald-500 text-white border-none font-black text-[8px] uppercase px-3 py-1 shadow-xl">{listing.status}</Badge>
                            </div>
                         </div>
                         <div className="p-8 flex-1 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                               <div className="space-y-1">
                                  <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight">{listing.title}</h4>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary" /> {listing.location} • ID: {listing.id}</p>
                               </div>
                               <div className="text-right">
                                  <p className="text-2xl font-black text-primary tracking-tighter">₹ {listing.price}</p>
                                  <Badge variant="outline" className="text-[8px] font-black uppercase border-primary/20 text-primary mt-1">Lead Score: {listing.score}%</Badge>
                               </div>
                            </div>
                            
                            <div className="grid grid-cols-4 gap-4 py-6 border-t border-slate-50 mt-6">
                               <div className="text-center">
                                  <p className="text-[10px] font-black text-slate-400 uppercase">Views</p>
                                  <p className="font-black text-lg text-slate-900">{listing.views}</p>
                               </div>
                               <div className="text-center border-x border-slate-100">
                                  <p className="text-[10px] font-black text-slate-400 uppercase">Enquiry</p>
                                  <p className="font-black text-lg text-slate-900">{listing.enquiries}</p>
                               </div>
                               <div className="text-center">
                                  <p className="text-[10px] font-black text-slate-400 uppercase">Visits</p>
                                  <p className="font-black text-lg text-slate-900">{listing.tours}</p>
                               </div>
                               <div className="text-center border-l border-slate-100">
                                  <p className="text-[10px] font-black text-slate-400 uppercase">Saved</p>
                                  <p className="font-black text-lg text-slate-900">12</p>
                               </div>
                            </div>

                            <div className="pt-4 flex flex-wrap gap-3">
                               <Button variant="outline" size="sm" className="h-10 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 border-2"><Edit className="w-4 h-4" /> Edit</Button>
                               <Button variant="outline" size="sm" className="h-10 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 border-2"><Share2 className="w-4 h-4" /> Share</Button>
                               <Button className="h-10 px-8 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl ml-auto">View Analytics <ArrowRight className="w-4 h-4 ml-2" /></Button>
                            </div>
                         </div>
                      </div>
                   </Card>
                 ))}
              </TabsContent>

              <TabsContent value="enquiries" className="pt-8">
                 <Card className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white ring-1 ring-slate-100">
                    <div className="p-8 border-b bg-slate-50/50 flex justify-between items-center">
                       <h4 className="text-xl font-black uppercase tracking-tight">Active Buyer Ledger</h4>
                       <Badge className="bg-primary text-white border-none font-black text-[10px] px-4 py-1.5 rounded-lg animate-pulse">Live Feed</Badge>
                    </div>
                    <Table>
                       <TableHeader className="bg-slate-50/50">
                          <TableRow className="border-slate-100">
                             <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Buyer</TableHead>
                             <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Property ID</TableHead>
                             <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Enquiry Type</TableHead>
                             <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Status</TableHead>
                             <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                          </TableRow>
                       </TableHeader>
                       <TableBody>
                          {MOCK_ENQUIRIES.map((enq) => (
                             <TableRow key={enq.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                                <TableCell className="py-8 pl-10">
                                   <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs">{enq.user.charAt(0)}</div>
                                      <div>
                                         <p className="font-black text-slate-900 text-sm">{enq.user}</p>
                                         <p className="text-[10px] font-bold text-slate-400 uppercase">{enq.time}</p>
                                      </div>
                                   </div>
                                </TableCell>
                                <TableCell className="py-8 text-center">
                                   <Badge variant="outline" className="border-slate-200 text-slate-500 font-black text-[9px] uppercase">{enq.property}</Badge>
                                </TableCell>
                                <TableCell className="py-8 text-center font-bold text-slate-600 text-xs uppercase tracking-tight">{enq.type}</TableCell>
                                <TableCell className="py-8 text-center">
                                   <Badge className={cn(
                                      "border-none font-black text-[9px] uppercase px-3 py-1 rounded-full",
                                      enq.status === 'New' ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                                   )}>{enq.status}</Badge>
                                </TableCell>
                                <TableCell className="py-8 pr-10 text-right">
                                   <div className="flex justify-end gap-2">
                                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-white border hover:border-slate-200"><Phone className="w-4 h-4" /></Button>
                                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-white border hover:border-slate-200"><MessageSquare className="w-4 h-4" /></Button>
                                   </div>
                                </TableCell>
                             </TableRow>
                          ))}
                       </TableBody>
                    </Table>
                 </Card>
              </TabsContent>

              <TabsContent value="analytics" className="pt-8 space-y-8">
                 <Card className="border-none shadow-xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden">
                    <h4 className="text-xl font-black uppercase tracking-tight mb-8">Weekly Engagement Trend</h4>
                    <div className="h-64 w-full">
                       <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={CHART_DATA}>
                             <defs>
                                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                   <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                   <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                             <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} />
                             <YAxis hide />
                             <RechartsTooltip />
                             <Area type="monotone" dataKey="views" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                          </AreaChart>
                       </ResponsiveContainer>
                    </div>
                 </Card>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 flex items-center gap-8">
                       <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary shadow-inner">
                          <Target className="w-8 h-8" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Most Viewed Asset</p>
                          <p className="text-xl font-black text-slate-900 tracking-tight">Skyline Residency Flat 4B</p>
                          <p className="text-[10px] font-bold text-emerald-600 uppercase mt-1">High Interest Momentum</p>
                       </div>
                    </Card>
                    <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group">
                       <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                          <Sparkles className="w-32 h-32 text-primary" />
                       </div>
                       <div className="relative z-10 space-y-4">
                          <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Locality Intelligence</p>
                          <p className="text-lg font-bold leading-tight">Prices in Borivali East have appreciated <span className="text-emerald-400">8.2%</span> since your listing went live.</p>
                          <Button variant="outline" className="h-10 rounded-xl border-white/20 text-white font-black uppercase text-[9px] tracking-widest">Update Ask Price</Button>
                       </div>
                    </Card>
                 </div>
              </TabsContent>
           </Tabs>
        </main>
      </div>
    </div>
  );
}
