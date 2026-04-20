"use client";

import { useState } from 'react';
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
  Briefcase
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  // Unified CRM Audit Trail - Linking Tours and Communications
  const tourAuditTrail = [
    { id: 'T-102', property: 'Oberoi Sky City', status: 'Confirmed', time: '10 mins ago', type: 'System Update' },
    { id: 'T-102', property: 'Oberoi Sky City', status: 'Pending Approval', time: '2 hours ago', type: 'User Request' },
    { id: 'T-101', property: 'Lodha Park', status: 'Completed', time: 'Yesterday', type: 'Agent Update' },
  ];

  const commsAuditTrail = [
    { type: 'Call', party: 'Agent Siddharth', time: '1 hour ago', notes: 'Discussed high-floor availability and parking options.', property: 'Oberoi Sky City' },
    { type: 'WhatsApp', party: 'PropNavX Expert', time: '3 hours ago', notes: 'Sent brochure and floor plans for Tower B.', property: 'Piramal Aranya' },
    { type: 'Email', party: 'Lending Partner', time: 'Yesterday', notes: 'Pre-sanction letter for ₹4.5Cr generated.', property: 'General' },
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-black font-headline tracking-tight text-slate-900">
              User <span className="text-primary">Command Center</span>
            </h1>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-3 py-1">
              Active Portfolio
            </Badge>
          </div>
          <p className="text-muted-foreground font-medium text-lg">Manage your site tours, communication logs, and property decisions in one audit trail.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR NAVIGATION */}
        <aside className="lg:col-span-3 space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white ring-1 ring-slate-100">
            <CardHeader className="bg-slate-900 text-white p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl border-2 border-white/20 overflow-hidden relative shadow-xl">
                  <Image src="https://picsum.photos/seed/rahul/100/100" fill alt="User" className="object-cover" />
                </div>
                <div>
                  <div className="font-black text-lg">Rahul Sharma</div>
                  <div className="text-xs text-white/50 font-bold uppercase tracking-tighter">Verified Buyer</div>
                </div>
              </div>
              <Progress value={85} className="h-1.5 bg-white/10" />
            </CardHeader>
            <CardContent className="p-4">
              <nav className="space-y-1">
                <button onClick={() => setActiveTab('overview')} className={cn("w-full flex items-center justify-between p-4 rounded-2xl transition-all", activeTab === 'overview' ? 'bg-primary/5 text-primary shadow-sm' : 'hover:bg-slate-50 text-slate-600')}>
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <LayoutGrid className="w-4 h-4" /> Overview
                  </div>
                </button>
                <button onClick={() => setActiveTab('tours')} className={cn("w-full flex items-center justify-between p-4 rounded-2xl transition-all", activeTab === 'tours' ? 'bg-primary/5 text-primary shadow-sm' : 'hover:bg-slate-50 text-slate-600')}>
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <Calendar className="w-4 h-4" /> Tour Lifecycle
                  </div>
                  <Badge className="bg-primary h-5 px-1.5 text-[9px] font-black">3</Badge>
                </button>
                <button onClick={() => setActiveTab('comms')} className={cn("w-full flex items-center justify-between p-4 rounded-2xl transition-all", activeTab === 'comms' ? 'bg-primary/5 text-primary shadow-sm' : 'hover:bg-slate-50 text-slate-600')}>
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <History className="w-4 h-4" /> CRM Audit Trail
                  </div>
                </button>
              </nav>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-primary/5 border-2 border-dashed border-primary/20 p-8 relative overflow-hidden">
             <Bot className="absolute top-0 right-0 w-24 h-24 text-primary/10 -mr-8 -mt-8" />
             <h4 className="font-black text-lg mb-2 relative z-10">AI CRM Insight</h4>
             <p className="text-xs text-slate-600 leading-relaxed mb-6 relative z-10 font-medium italic">
               "Based on your 3 scheduled visits, your conversion probability for High-Rise units in Mumbai is 78%. We suggest finalizing financing this week."
             </p>
             <Button size="sm" className="w-full rounded-xl font-bold h-10 shadow-lg relative z-10 uppercase tracking-widest text-[9px]">Generate Decision Report</Button>
          </Card>
        </aside>

        {/* MAIN DASHBOARD CONTENT */}
        <main className="lg:col-span-9 space-y-8">
          
          {/* 1. OVERVIEW VIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 border-none shadow-xl rounded-[2rem] bg-white ring-1 ring-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                    <Eye className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Active Discoveries</p>
                  <p className="text-4xl font-black text-slate-900">12</p>
                </Card>
                <Card className="p-8 border-none shadow-xl rounded-[2rem] bg-white ring-1 ring-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Scheduled Lifecycle</p>
                  <p className="text-4xl font-black text-slate-900">03</p>
                </Card>
                <Card className="p-8 border-none shadow-xl rounded-[2rem] bg-white ring-1 ring-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Verified Interactions</p>
                  <p className="text-4xl font-black text-slate-900">42</p>
                </Card>
              </div>

              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white ring-1 ring-slate-100">
                <CardHeader className="p-10 border-b bg-slate-50/50">
                   <div className="flex justify-between items-center">
                      <CardTitle className="text-2xl font-black uppercase tracking-tight">Unified Audit Ledger</CardTitle>
                      <Badge className="bg-primary text-white border-none font-black text-[9px] uppercase tracking-widest px-3 py-1">CRM LIVE</Badge>
                   </div>
                </CardHeader>
                <div className="p-0 overflow-x-auto">
                   <table className="w-full">
                      <thead className="bg-slate-50 border-b">
                         <tr>
                            <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Event Type</th>
                            <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Context</th>
                            <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Interaction / Status</th>
                            <th className="px-10 py-5 text-right text-[10px] font-black uppercase text-slate-400">Timestamp</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y">
                         {commsAuditTrail.map((comm, i) => (
                           <tr key={i} className="hover:bg-slate-50 transition-colors group">
                              <td className="px-10 py-6">
                                 <Badge className="bg-white border-slate-200 text-slate-900 font-black text-[9px] uppercase shadow-sm">
                                    {comm.type}
                                 </Badge>
                              </td>
                              <td className="px-10 py-6 font-black text-sm text-slate-900">
                                 <div className="flex flex-col">
                                    <span>{comm.party}</span>
                                    <span className="text-[10px] text-primary uppercase font-bold">{comm.property}</span>
                                 </div>
                              </td>
                              <td className="px-10 py-6 text-xs text-slate-500 font-medium max-w-xs truncate italic">"{comm.notes}"</td>
                              <td className="px-10 py-6 text-right text-[10px] font-bold text-slate-400 uppercase">{comm.time}</td>
                           </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
              </Card>
            </div>
          )}

          {/* 2. TOURS VIEW */}
          {activeTab === 'tours' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
               <div className="flex justify-between items-center">
                  <h3 className="text-3xl font-black uppercase tracking-tight">Tour Lifecycle Control</h3>
                  <Button className="rounded-xl font-bold h-12 px-8 gap-2 shadow-lg">
                     <Plus className="w-4 h-4" /> Schedule Discovery
                  </Button>
               </div>
               
               <div className="grid grid-cols-1 gap-6">
                  {tourAuditTrail.map((tour, i) => (
                    <Card key={i} className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden group hover:shadow-2xl transition-all">
                       <div className="p-8 flex flex-col md:flex-row items-center gap-10">
                          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border group-hover:border-primary/20 transition-all">
                             <MapPin className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1 space-y-1">
                             <div className="flex items-center gap-3 mb-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Workflow ID: {tour.id}</span>
                                <Badge className={cn(
                                  "border-none font-black text-[8px] uppercase tracking-widest px-2 py-0.5",
                                  tour.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                                )}>
                                  {tour.status}
                                </Badge>
                             </div>
                             <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors">{tour.property}</h4>
                             <p className="text-[10px] font-bold text-slate-400 uppercase">{tour.type} • {tour.time}</p>
                          </div>
                          <div className="flex gap-3">
                             <Button variant="outline" size="sm" className="rounded-xl h-10 font-bold border-2">Full Audit View</Button>
                             <Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl hover:bg-primary hover:text-white transition-colors border shadow-sm">
                                <ArrowRight className="w-5 h-5" />
                             </Button>
                          </div>
                       </div>
                    </Card>
                  ))}
               </div>
            </div>
          )}

          {/* 3. COMMS VIEW */}
          {activeTab === 'comms' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
               <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-black uppercase tracking-tight">Full CRM Audit Trail</h3>
                  <Button variant="outline" className="rounded-xl font-bold h-12 border-2 px-8 shadow-sm">Export Detailed Log (CSV)</Button>
               </div>

               <div className="space-y-4">
                  {commsAuditTrail.map((comm, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-3xl bg-white p-6 ring-1 ring-slate-100 flex items-start gap-6 hover:shadow-md transition-all">
                       <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary shrink-0 border">
                          {comm.type === 'Call' ? <Phone className="w-5 h-5" /> : comm.type === 'WhatsApp' ? <MessageCircle className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                       </div>
                       <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-center">
                             <p className="font-black text-slate-900 uppercase text-xs">
                                {comm.party} <span className="text-primary font-bold lowercase">via {comm.type}</span>
                             </p>
                             <span className="text-[9px] font-bold text-slate-400 uppercase">{comm.time}</span>
                          </div>
                          <p className="text-sm text-slate-600 font-medium leading-relaxed italic">"{comm.notes}"</p>
                          <div className="pt-2 flex items-center gap-2">
                             <ShieldCheck className="w-3 h-3 text-emerald-600" />
                             <span className="text-[8px] font-black uppercase text-emerald-700">Encrypted Communication Recorded</span>
                          </div>
                       </div>
                    </Card>
                  ))}
               </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
