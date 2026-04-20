
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { 
  Heart, 
  Clock, 
  Calendar, 
  Sparkles, 
  TrendingUp, 
  ChevronRight, 
  FileCheck, 
  Landmark, 
  MapPin, 
  Users, 
  Building2, 
  LineChart, 
  LayoutGrid, 
  Briefcase, 
  Zap, 
  ArrowRight,
  Eye,
  MessageSquare,
  History,
  Phone,
  Target,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  Bot,
  Filter,
  Search,
  Calculator,
  Plus
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type UserRole = 'buyer' | 'seller' | 'agent';

export default function DashboardPage() {
  const [role, setRole] = useState<UserRole>('buyer');
  const [activeTab, setActiveTab] = useState('overview');

  const activities = [
    { type: 'view', text: 'You viewed "Oberoi Sky City"', time: '2 hours ago', icon: Eye, color: 'text-blue-500' },
    { type: 'shortlist', text: 'You shortlisted "Lodha World View"', time: '4 hours ago', icon: Heart, color: 'text-red-500' },
    { type: 'alert', text: 'Price drop alert: "Godrej Urban Park" is now ₹1.75 Cr', time: 'Yesterday', icon: Zap, color: 'text-yellow-500' },
    { type: 'visit', text: 'Site visit confirmed for "Piramal Aranya"', time: 'Yesterday', icon: Calendar, color: 'text-green-500' },
  ];

  const tours = [
    { id: 1, name: 'Piramal Aranya', date: 'Oct 28, 2024', time: '11:00 AM', contact: 'Siddharth (Agent)', status: 'Confirmed' },
    { id: 2, name: 'Lodha Park', date: 'Oct 30, 2024', time: '02:30 PM', contact: 'Rohan (Owner)', status: 'Pending' },
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto">
      {/* Role Switcher & Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-black font-headline tracking-tight text-slate-900">
              Welcome back, <span className="text-primary">Rahul</span>
            </h1>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest px-3 py-1">
              Premium {role}
            </Badge>
          </div>
          <p className="text-muted-foreground font-medium">Your personalized real estate command center.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 bg-slate-100 p-1.5 rounded-2xl border">
          {(['buyer', 'seller', 'agent'] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${role === r ? 'bg-white text-primary shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {r} View
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR NAVIGATION */}
        <aside className="lg:col-span-3 space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-900 text-white p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl border-2 border-white/20 overflow-hidden relative shadow-xl">
                  <Image src="https://picsum.photos/seed/rahul/100/100" fill alt="User" className="object-cover" />
                </div>
                <div>
                  <div className="font-black text-lg">Rahul Sharma</div>
                  <div className="text-xs text-white/50 font-bold uppercase tracking-tighter">Verified Member</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span>Profile Strength</span>
                  <span className="text-accent">85%</span>
                </div>
                <Progress value={85} className="h-1.5 bg-white/10" />
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <nav className="space-y-1">
                <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${activeTab === 'overview' ? 'bg-primary/5 text-primary' : 'hover:bg-slate-50 text-slate-600'}`}>
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <LayoutGrid className="w-4 h-4" /> Overview
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-30" />
                </button>
                <button onClick={() => setActiveTab('activity')} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${activeTab === 'activity' ? 'bg-primary/5 text-primary' : 'hover:bg-slate-50 text-slate-600'}`}>
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <History className="w-4 h-4" /> Activity Feed
                  </div>
                  <Badge variant="secondary" className="h-5 px-1.5 text-[9px] font-black">New</Badge>
                </button>
                <button onClick={() => setActiveTab('tours')} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${activeTab === 'tours' ? 'bg-primary/5 text-primary' : 'hover:bg-slate-50 text-slate-600'}`}>
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <Calendar className="w-4 h-4" /> Tours & Schedule
                  </div>
                  <Badge className="bg-primary h-5 px-1.5 text-[9px] font-black">2</Badge>
                </button>
                {role === 'buyer' && (
                  <button onClick={() => setActiveTab('financials')} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${activeTab === 'financials' ? 'bg-primary/5 text-primary' : 'hover:bg-slate-50 text-slate-600'}`}>
                    <div className="flex items-center gap-3 font-bold text-sm">
                      <Landmark className="w-4 h-4" /> Financial Tools
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-30" />
                  </button>
                )}
                {role !== 'buyer' && (
                   <button onClick={() => setActiveTab('leads')} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${activeTab === 'leads' ? 'bg-primary/5 text-primary' : 'hover:bg-slate-50 text-slate-600'}`}>
                    <div className="flex items-center gap-3 font-bold text-sm">
                      <Target className="w-4 h-4" /> Lead Management
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-30" />
                  </button>
                )}
              </nav>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-primary/5 border-2 border-dashed border-primary/20 p-8 relative overflow-hidden">
             <Bot className="absolute top-0 right-0 w-24 h-24 text-primary/10 -mr-8 -mt-8" />
             <h4 className="font-black text-lg mb-2 relative z-10">AI Insights</h4>
             <p className="text-xs text-slate-600 leading-relaxed mb-6 relative z-10">
               "Your search for 3BHKs in Bandra is trending. Prices may rise by 5% next quarter. Act fast!"
             </p>
             <Button size="sm" className="w-full rounded-xl font-bold h-10 shadow-lg relative z-10">Let AI Guide Me</Button>
          </Card>
        </aside>

        {/* MAIN DASHBOARD CONTENT */}
        <main className="lg:col-span-9 space-y-8">
          
          {/* 1. OVERVIEW VIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Top Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {role === 'buyer' && (
                  <>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                          <Eye className="w-5 h-5" />
                        </div>
                        <Badge className="bg-blue-50 text-blue-700 border-none font-black text-[9px] uppercase">+12%</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Properties Viewed</p>
                      <p className="text-3xl font-black text-slate-900">142</p>
                    </Card>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                          <Heart className="w-5 h-5" />
                        </div>
                        <Badge className="bg-red-50 text-red-700 border-none font-black text-[9px] uppercase">4 New</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Shortlisted</p>
                      <p className="text-3xl font-black text-slate-900">12</p>
                    </Card>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                          <Landmark className="w-5 h-5" />
                        </div>
                        <Badge className="bg-green-50 text-green-700 border-none font-black text-[9px] uppercase">Approved</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Loan Eligibility</p>
                      <p className="text-3xl font-black text-slate-900">₹ 4.5Cr</p>
                    </Card>
                  </>
                )}
                {role === 'seller' && (
                   <>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[9px] uppercase">All Active</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Active Listings</p>
                      <p className="text-3xl font-black text-slate-900">03</p>
                    </Card>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <Badge className="bg-purple-50 text-purple-700 border-none font-black text-[9px] uppercase">Weekly</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Impressions</p>
                      <p className="text-3xl font-black text-slate-900">4.2K</p>
                    </Card>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <Badge className="bg-orange-50 text-orange-700 border-none font-black text-[9px] uppercase">8 Pending</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Inquiries</p>
                      <p className="text-3xl font-black text-slate-900">24</p>
                    </Card>
                  </>
                )}
                {role === 'agent' && (
                  <>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                          <Target className="w-5 h-5" />
                        </div>
                        <Badge className="bg-blue-50 text-blue-700 border-none font-black text-[9px] uppercase">High Quality</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Qualified Leads</p>
                      <p className="text-3xl font-black text-slate-900">85</p>
                    </Card>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[9px] uppercase">Monthly</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Conversion Rate</p>
                      <p className="text-3xl font-black text-slate-900">4.2%</p>
                    </Card>
                    <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900">
                          <LineChart className="w-5 h-5" />
                        </div>
                        <Badge className="bg-slate-100 text-slate-700 border-none font-black text-[9px] uppercase">Q3 Forecast</Badge>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Pipeline Value</p>
                      <p className="text-3xl font-black text-slate-900">₹ 152Cr</p>
                    </Card>
                  </>
                )}
              </div>

              {/* Role Specific Content */}
              {role === 'buyer' && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                      <Sparkles className="w-6 h-6 text-primary" /> AI Match Roadmap
                    </h3>
                    <Button variant="ghost" className="font-bold text-xs">Refine Preferences</Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2].map((i) => (
                      <Card key={i} className="group overflow-hidden border-none shadow-xl rounded-[2.5rem] bg-white flex">
                        <div className="relative w-32 shrink-0">
                          <Image src={`https://picsum.photos/seed/p${i}/300/400`} fill alt="Property" className="object-cover" />
                          <div className="absolute top-2 left-2">
                             <Badge className="bg-primary text-white border-none text-[8px] font-black px-1.5 py-0.5 uppercase">98% Match</Badge>
                          </div>
                        </div>
                        <CardContent className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-black text-sm truncate mb-1">Premium 3BHK, Parel</h4>
                            <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-1">
                               <MapPin className="w-3 h-3 text-primary" /> Mumbai South Hub
                            </p>
                          </div>
                          <div className="flex justify-between items-center pt-4 mt-auto border-t">
                             <div className="text-primary font-black text-sm">₹ 5.2 Cr</div>
                             <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-primary/10">
                                <ChevronRight className="w-4 h-4 text-primary" />
                             </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {role === 'seller' && (
                <Card className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white">
                  <CardHeader className="bg-slate-50 border-b p-8 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-xl font-black uppercase tracking-tight">Active Listings Performance</CardTitle>
                      <CardDescription className="text-xs font-bold uppercase tracking-widest mt-1">Live from Marketplace</CardDescription>
                    </div>
                    <Button className="rounded-xl h-10 font-bold gap-2"><Plus className="w-4 h-4" /> Add Property</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-slate-50/50 border-b">
                          <tr>
                            <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Property</th>
                            <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Views</th>
                            <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Shortlists</th>
                            <th className="px-8 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Leads</th>
                            <th className="px-8 py-4 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {[1, 2].map((i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors">
                              <td className="px-8 py-6">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg bg-slate-200 overflow-hidden relative border">
                                     <Image src={`https://picsum.photos/seed/sl${i}/100/100`} fill alt="P" className="object-cover" />
                                  </div>
                                  <div>
                                    <div className="font-bold text-sm">Luxury Flat, Bandra</div>
                                    <div className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Listed: 12 Oct</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-8 py-6 font-bold text-sm">1,240</td>
                              <td className="px-8 py-6 font-bold text-sm">85</td>
                              <td className="px-8 py-6 font-bold text-sm text-primary">12</td>
                              <td className="px-8 py-6 text-right">
                                <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase tracking-widest">Active</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              )}

              {role === 'agent' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-slate-900 text-white space-y-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <TrendingUp className="w-24 h-24 text-primary" />
                      </div>
                      <div className="relative z-10 space-y-6">
                        <h4 className="text-xl font-black uppercase tracking-tight">Sales Pipeline Audit</h4>
                        <div className="space-y-4">
                           <div className="space-y-2">
                             <div className="flex justify-between text-xs font-bold">
                               <span className="text-white/50">Initial Leads</span>
                               <span>850</span>
                             </div>
                             <Progress value={100} className="h-1 bg-white/10" />
                           </div>
                           <div className="space-y-2">
                             <div className="flex justify-between text-xs font-bold">
                               <span className="text-white/50">Qualified Prospects</span>
                               <span className="text-primary">240</span>
                             </div>
                             <Progress value={35} className="h-1 bg-white/10" />
                           </div>
                           <div className="space-y-2">
                             <div className="flex justify-between text-xs font-bold">
                               <span className="text-white/50">Site Visits Planned</span>
                               <span className="text-accent">42</span>
                             </div>
                             <Progress value={15} className="h-1 bg-white/10" />
                           </div>
                        </div>
                      </div>
                   </Card>
                   
                   <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-white border-2 border-dashed flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                             <MessageSquare className="w-5 h-5" />
                          </div>
                          <h4 className="font-black text-lg uppercase tracking-tight">Recent Feedback</h4>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed italic">
                          "Highly impressed with the site visit coordination. Rahul was very detailed. Still deciding on the configuration."
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden relative">
                             <Image src="https://picsum.photos/seed/u22/50/50" fill alt="U" />
                          </div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sanjana R. • 4h ago</span>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full rounded-xl h-12 font-black text-xs uppercase tracking-widest mt-6">View Lead Profile</Button>
                   </Card>
                </div>
              )}
            </div>
          )}

          {/* 2. ACTIVITY FEED VIEW */}
          {activeTab === 'activity' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
                <div className="flex items-center justify-between">
                   <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                      <History className="w-7 h-7 text-primary" /> Real-time Activity Feed
                   </h3>
                   <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="rounded-lg h-9 font-bold gap-2"><Filter className="w-3.5 h-3.5" /> Filter</Button>
                      <Button variant="outline" size="sm" className="rounded-lg h-9 font-bold">Clear All</Button>
                   </div>
                </div>
                
                <Card className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white p-4">
                   <div className="space-y-2">
                      {activities.map((act, i) => (
                        <div key={i} className="flex items-center gap-6 p-6 rounded-3xl hover:bg-slate-50 transition-colors group">
                           <div className={`w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center shrink-0 ${act.color}`}>
                              <act.icon className="w-6 h-6" />
                           </div>
                           <div className="flex-1">
                              <p className="font-black text-slate-900 group-hover:text-primary transition-colors">{act.text}</p>
                              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">{act.time}</p>
                           </div>
                           <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight className="w-4 h-4 text-slate-400" />
                           </Button>
                        </div>
                      ))}
                   </div>
                </Card>
             </div>
          )}

          {/* 3. TOURS & SCHEDULE VIEW */}
          {activeTab === 'tours' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
                <div className="flex items-center justify-between">
                   <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                      <Calendar className="w-7 h-7 text-primary" /> Tours Planned & Schedule
                   </h3>
                   <Button className="rounded-xl font-bold h-11 gap-2"><Plus className="w-4 h-4" /> Schedule Visit</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {tours.map((tour) => (
                      <Card key={tour.id} className="border-none shadow-xl rounded-[3rem] overflow-hidden bg-white group hover:shadow-2xl transition-all">
                         <div className="p-10 space-y-6">
                            <div className="flex justify-between items-start">
                               <Badge className={`border-none font-black text-[10px] uppercase tracking-widest px-3 py-1 ${tour.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'}`}>
                                  {tour.status}
                               </Badge>
                               <button className="text-slate-300 hover:text-primary transition-colors"><MoreVertical className="w-5 h-5" /></button>
                            </div>
                            <div>
                               <h4 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors mb-2">{tour.name}</h4>
                               <p className="text-xs text-muted-foreground font-bold flex items-center gap-2">
                                  <MapPin className="w-3.5 h-3.5 text-primary" /> Near Western Express Highway
                               </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-50">
                               <div className="space-y-1">
                                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Date & Time</p>
                                  <p className="font-black text-sm">{tour.date}</p>
                                  <p className="text-xs font-bold text-slate-400">{tour.time}</p>
                               </div>
                               <div className="space-y-1">
                                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Contact Point</p>
                                  <p className="font-black text-sm">{tour.contact}</p>
                                  <div className="flex items-center gap-1.5 mt-1">
                                     <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                     <span className="text-[9px] font-bold text-emerald-600 uppercase">Available for call</span>
                                  </div>
                               </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                               <Button variant="outline" className="flex-1 rounded-xl font-bold h-11 border-2">Get Directions</Button>
                               <Button className="flex-1 rounded-xl font-bold h-11 shadow-lg shadow-primary/10">Reschedule</Button>
                            </div>
                         </div>
                      </Card>
                   ))}
                </div>

                {/* Calendar View Placeholder */}
                <Card className="border-none shadow-xl rounded-[3.5rem] bg-slate-50 border-2 border-dashed p-12 text-center space-y-6">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm text-slate-400">
                      <LayoutGrid className="w-8 h-8" />
                   </div>
                   <div>
                      <h4 className="font-black text-xl text-slate-900 mb-2">Detailed Monthly Calendar</h4>
                      <p className="text-muted-foreground font-medium text-sm max-w-md mx-auto">
                        Switch to our interactive calendar view to manage slots, avoid conflicts and coordinate multi-property tours.
                      </p>
                   </div>
                   <Button variant="outline" className="rounded-xl font-black text-xs uppercase tracking-widest h-12 px-10 border-2">Activate Grid View</Button>
                </Card>
             </div>
          )}

          {/* 4. FINANCIAL TOOLS VIEW */}
          {activeTab === 'financials' && role === 'buyer' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
               <div className="text-center md:text-left space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                     <Calculator className="w-7 h-7 text-primary" /> Financial Planning Tools
                  </h3>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden group hover:shadow-2xl transition-all">
                     <CardContent className="p-10 space-y-6">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                           <Calculator className="w-7 h-7" />
                        </div>
                        <div>
                           <h4 className="text-2xl font-black text-slate-900 mb-2">EMI Estimator</h4>
                           <p className="text-sm text-slate-500 leading-relaxed font-medium">Model your debt-free journey with AI-driven pre-payment insights and interest saving maps.</p>
                        </div>
                        <Link href="/loan-emi-calculator" className="block pt-4">
                           <Button className="w-full rounded-xl h-12 font-black text-xs uppercase tracking-widest gap-2">Launch Calculator <ArrowRight className="w-4 h-4" /></Button>
                        </Link>
                     </CardContent>
                  </Card>

                  <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden group hover:shadow-2xl transition-all">
                     <CardContent className="p-10 space-y-6">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                           <Landmark className="w-7 h-7" />
                        </div>
                        <div>
                           <h4 className="text-2xl font-black text-slate-900 mb-2">Loan Eligibility Check</h4>
                           <p className="text-sm text-slate-500 leading-relaxed font-medium">Analyze your borrowing capacity against RBI-mandated LTV ratios and top bank spreads.</p>
                        </div>
                        <Link href="/loan-assistance" className="block pt-4">
                           <Button className="w-full rounded-xl h-12 font-black text-xs uppercase tracking-widest gap-2">Check Eligibility <ArrowRight className="w-4 h-4" /></Button>
                        </Link>
                     </CardContent>
                  </Card>
               </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
