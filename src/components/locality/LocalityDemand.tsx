
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend
} from 'recharts';
import { 
  Search, 
  TrendingUp, 
  MapPin, 
  Users, 
  Zap, 
  Building2, 
  ArrowRight,
  Filter,
  Eye,
  MessageSquare,
  Calendar,
  Phone,
  Star,
  Brain,
  Layers,
  RotateCcw,
  BarChart3,
  Target,
  PieChart as PieIcon,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Landmark,
  Scale,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DEMAND_TREND = [
  { day: 'Mon', searches: 4200, enquiries: 850 },
  { day: 'Tue', searches: 4800, enquiries: 920 },
  { day: 'Wed', searches: 5100, enquiries: 1100 },
  { day: 'Thu', searches: 4900, enquiries: 1050 },
  { day: 'Fri', searches: 6200, enquiries: 1400 },
  { day: 'Sat', searches: 8500, enquiries: 1900 },
  { day: 'Sun', searches: 9200, enquiries: 2100 },
];

const TYPE_DEMAND = [
  { name: '1 BHK', value: 15, color: '#94a3b8' },
  { name: '2 BHK', value: 35, color: '#6366f1' },
  { name: '3 BHK', value: 42, color: '#2563eb' },
  { name: '4+ BHK', value: 8, color: '#1e40af' },
];

const INSIGHTS = [
  { label: "Most Demanded", value: "3 BHK Apartment", sub: "42% of total volume", icon: Building2, color: "text-primary" },
  { label: "Hot Budget", value: "₹ 1.5 - 2.5 Cr", sub: "Peak enquiry range", icon: Landmark, color: "text-emerald-600" },
  { label: "Buyer Segment", value: "Families (3-5)", sub: "92% high-intent buyers", icon: Users, color: "text-blue-600" },
  { label: "Demand/Supply", value: "High Demand", sub: "Low inventory available", icon: Target, color: "text-orange-600" }
];

export default function LocalityDemand() {
  const [timeRange, setTimeRange] = useState('7d');
  const [mode, setMode] = useState<'buy' | 'rent'>('buy');

  const mainMetrics = [
    { label: "Total Searches", value: "45k+", icon: Search, color: "text-blue-600", trend: "+12%" },
    { label: "Property Views", value: "120k+", icon: Eye, color: "text-purple-600", trend: "+18%" },
    { label: "Enquiries", value: "8.5k", icon: MessageSquare, color: "text-emerald-600", trend: "+5%" },
    { label: "Tour Requests", value: "2.1k", icon: Calendar, color: "text-primary", trend: "+14%" },
  ];

  const secondaryMetrics = [
    { label: "Call Owner Clicks", value: "5.4k", icon: Phone },
    { label: "Shortlisted", value: "12k+", icon: Star },
    { label: "Active Buyers", value: "15k+", icon: Users },
    { label: "Demand Growth", value: "+14%", icon: TrendingUp, highlight: true }
  ];

  return (
    <section className="space-y-8 py-16 bg-white rounded-[3rem] shadow-sm border ring-1 ring-slate-100 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/30 to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-12 relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
          <div className="space-y-3">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[10px] tracking-widest rounded-lg">Real-time Demand Intelligence</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">Demand <span className="text-primary">in Your Locality</span></h2>
            <p className="text-slate-500 text-sm font-medium max-w-xl leading-relaxed">Understand how many buyers and renters are actively searching, viewing, and enquiring in your preferred area.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl border shadow-sm shrink-0">
             <div className="flex bg-slate-100 p-1 rounded-xl border">
                {(['buy', 'rent'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={cn(
                      "px-6 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                      mode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    {m}
                  </button>
                ))}
             </div>
             <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[140px] h-9 border-none bg-slate-50 font-black text-[10px] uppercase rounded-xl">
                   <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-none shadow-2xl">
                   <SelectItem value="today">Today</SelectItem>
                   <SelectItem value="7d">Last 7 Days</SelectItem>
                   <SelectItem value="30d">Last 30 Days</SelectItem>
                   <SelectItem value="90d">Last 90 Days</SelectItem>
                </SelectContent>
             </Select>
          </div>
        </div>

        {/* TOP FILTER DASHBOARD */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
           <Select defaultValue="bangalore">
              <SelectTrigger className="h-10 rounded-xl bg-white border-slate-200 font-bold text-[10px] uppercase">
                 <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
                 <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                 <SelectItem value="mumbai">Mumbai</SelectItem>
                 <SelectItem value="bangalore">Bangalore</SelectItem>
                 <SelectItem value="noida">Noida</SelectItem>
              </SelectContent>
           </Select>
           <Input placeholder="LOCALITY (E.G. WHITEFIELD)" className="h-10 rounded-xl bg-white border-slate-200 text-[10px] font-bold uppercase" />
           <Input placeholder="PINCODE" className="h-10 rounded-xl bg-white border-slate-200 text-[10px] font-bold uppercase" />
           <Select defaultValue="apt">
              <SelectTrigger className="h-10 rounded-xl bg-white border-slate-200 font-bold text-[10px] uppercase">
                 <Building2 className="w-3.5 h-3.5 mr-2 text-primary" />
                 <SelectValue />
              </SelectTrigger>
              <SelectContent>
                 <SelectItem value="apt">Apartment</SelectItem>
                 <SelectItem value="villa">Villa</SelectItem>
                 <SelectItem value="plot">Plot</SelectItem>
              </SelectContent>
           </Select>
           <Button className="h-10 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/95 text-white">
              <RotateCcw className="w-3.5 h-3.5" /> SYNC DEMAND
           </Button>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
           {mainMetrics.map((m, i) => (
             <Card key={i} className="p-6 border-none shadow-sm rounded-3xl bg-white ring-1 ring-slate-100 group hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-3">
                   <div className={cn("p-2 rounded-xl bg-slate-50 group-hover:bg-primary/5 transition-colors", m.color)}>
                      <m.icon className="w-4 h-4" />
                   </div>
                   <div className="flex items-center gap-1 text-emerald-600 font-black text-[10px]">
                      <ArrowUpRight className="w-3 h-3" /> {m.trend}
                   </div>
                </div>
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">{m.label}</p>
                <p className="text-3xl font-black text-slate-900 tracking-tight">{m.value}</p>
             </Card>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* LEFT: DEMAND VISUALIZATIONS */}
           <div className="lg:col-span-8 space-y-8">
              <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                 <div className="p-8 border-b bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                          <BarChart3 className="w-6 h-6" />
                       </div>
                       <div className="space-y-0.5">
                          <h4 className="text-xl font-black uppercase tracking-tight">Demand Velocity</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Search vs Enquiry Momentum</p>
                       </div>
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] px-3 py-1.5 flex items-center gap-1.5 animate-pulse shadow-sm">
                       <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                       Very High Demand
                    </Badge>
                 </div>
                 <div className="p-8 h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={DEMAND_TREND}>
                          <defs>
                             <linearGradient id="colorSearches" x1="0" x1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                             </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} dy={10} />
                          <YAxis hide />
                          <RechartsTooltip 
                             contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '16px'}}
                             itemStyle={{fontSize: '12px', fontWeight: '900'}}
                             labelStyle={{fontSize: '10px', fontWeight: '900', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase'}}
                          />
                          <Area 
                            type="monotone" 
                            name="Searches"
                            dataKey="searches" 
                            stroke="#2563eb" 
                            strokeWidth={3} 
                            fillOpacity={1} 
                            fill="url(#colorSearches)" 
                            animationDuration={1500}
                          />
                          <Area 
                            type="monotone" 
                            name="Enquiries"
                            dataKey="enquiries" 
                            stroke="#10b981" 
                            strokeWidth={2}
                            fill="transparent"
                            strokeDasharray="5 5"
                          />
                          <Legend verticalAlign="top" height={36} align="right" iconType="circle" />
                       </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </Card>

              {/* SECONDARY STATS GRID */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {secondaryMetrics.map((stat, i) => (
                   <Card key={i} className={cn("p-5 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 flex flex-col justify-between group hover:shadow-md transition-all", stat.highlight && "bg-primary/5 border-primary/20 ring-primary/10")}>
                      <div className="flex justify-between items-start mb-3">
                         <stat.icon className={cn("w-4 h-4", stat.highlight ? "text-primary" : "text-slate-400")} />
                         {stat.highlight && <Sparkles className="w-3 h-3 text-primary animate-pulse" />}
                      </div>
                      <div>
                         <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                         <p className={cn("text-xl font-black", stat.highlight ? "text-primary" : "text-slate-900")}>{stat.value}</p>
                      </div>
                   </Card>
                 ))}
              </div>
           </div>

           {/* RIGHT: PROPERTY TYPE BREAKDOWN & INSIGHTS */}
           <div className="lg:col-span-4 space-y-6">
              <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-8">
                 <div className="space-y-1">
                    <h4 className="text-base font-black uppercase tracking-tight flex items-center gap-2">
                       <PieIcon className="w-5 h-5 text-primary" /> Demand by BHK
                    </h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">Configuration Interest %</p>
                 </div>
                 
                 <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={TYPE_DEMAND} layout="vertical" margin={{ left: -20, right: 30 }}>
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#64748b'}} />
                          <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}} />
                          <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={20}>
                             {TYPE_DEMAND.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.color} />
                             ))}
                          </Bar>
                       </BarChart>
                    </ResponsiveContainer>
                 </div>

                 <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-2">Strategic Insights</h4>
                    <div className="grid grid-cols-1 gap-4">
                       {INSIGHTS.map((insight, i) => (
                         <div key={i} className="flex items-center gap-4 group">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors border border-slate-100">
                               <insight.icon className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                               <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{insight.label}</p>
                               <p className="font-black text-xs text-slate-900 truncate leading-none mb-1">{insight.value}</p>
                               <p className={cn("text-[9px] font-bold uppercase", insight.color)}>{insight.sub}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </Card>

              {/* AI INVESTMENT OPPORTUNITY SCORE */}
              <Card className="p-8 bg-slate-900 text-white rounded-[2.5rem] relative overflow-hidden group shadow-3xl">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                    <Brain className="w-24 h-24 text-primary" />
                 </div>
                 <div className="relative z-10 space-y-8">
                    <div className="space-y-1">
                       <Badge className="bg-primary text-white border-none font-black text-[9px] uppercase tracking-[0.2em] px-3 py-1">Investment Score</Badge>
                       <div className="flex items-baseline gap-2">
                          <p className="text-6xl font-black tracking-tighter">94</p>
                          <span className="text-slate-500 font-bold uppercase text-xs">/ 100</span>
                       </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-light italic">
                       "High liquidity detected. Supply vs Demand gap is widening, suggesting a 12-15% rental hike potential in the next 12 months."
                    </p>
                    <div className="pt-4 border-t border-white/10">
                       <Button className="w-full h-12 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black uppercase text-[10px] tracking-[0.2em] shadow-2xl">
                          Request Callback <ArrowRight className="w-4 h-4 ml-2" />
                       </Button>
                    </div>
                 </div>
              </Card>
           </div>
        </div>

        {/* BOTTOM ACTION RAIL */}
        <div className="mt-12 pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-10">
              <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black">Expert</div>)}
              </div>
              <p className="text-xs font-bold text-slate-500 leading-tight">
                 <span className="text-primary font-black uppercase tracking-widest block mb-1">Collaborative Data</span>
                 Used by 500+ verified professionals to assist clients in this area.
              </p>
           </div>
           <div className="flex gap-4 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-initial h-14 px-10 rounded-2xl border-2 font-black uppercase text-xs tracking-widest hover:bg-primary/5">Locality Comparison</Button>
              <Button className="flex-1 md:flex-[2] h-14 px-12 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-3xl shadow-primary/20 bg-primary hover:bg-primary/95 text-white">
                 Explore High-Demand Properties
              </Button>
           </div>
        </div>
      </div>
    </section>
  );
}
