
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
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown,
  MapPin, 
  Brain, 
  Info, 
  Clock, 
  Download, 
  Users, 
  Zap, 
  Target, 
  Building2, 
  ArrowRight,
  Filter,
  Search,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  Landmark,
  Layers,
  ChevronRight,
  RotateCcw,
  Banknote,
  Star,
  ArrowUpRight,
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TREND_DATA = [
  { time: '2020', price: 4200, rent: 15 },
  { time: '2021', price: 4800, rent: 18 },
  { time: '2022', price: 5500, rent: 22 },
  { time: '2023', price: 7200, rent: 28 },
  { time: '2024', price: 9800, rent: 35 },
];

const INSIGHTS = [
  { label: "Fastest Growing Nearby", value: "Dommasandra", sub: "+32% Growth", icon: TrendingUp, color: "text-emerald-600" },
  { label: "Affordable Hotspot", value: "Electronic City Ph 2", sub: "₹ 5.5K/sq.ft", icon: Zap, color: "text-blue-600" },
  { label: "Luxury Growth Zone", value: "Indiranagar Ph 1", sub: "Top 5% ROI", icon: Star, color: "text-primary" },
  { label: "Highest Rental Yield", value: "Whitefield Hope Farm", sub: "5.2% p.a.", icon: Building2, color: "text-orange-600" }
];

export default function PriceTrend() {
  const [timeRange, setTimeRange] = useState('3yr');
  const [mode, setIntent] = useState<'buy' | 'rent'>('buy');

  return (
    <section className="space-y-8 py-16 bg-white rounded-[3rem] shadow-sm border ring-1 ring-slate-100 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-12 relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
          <div className="space-y-3">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black uppercase text-[10px] tracking-widest rounded-lg">Market Intelligence</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">Price Trend <span className="text-primary">in Your Locality</span></h2>
            <p className="text-slate-500 text-sm font-medium max-w-xl leading-relaxed">Track property price movement, rental growth, and investment potential in your preferred area.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl border shadow-sm shrink-0">
             <div className="flex bg-slate-100 p-1 rounded-xl border">
                {(['buy', 'rent'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setIntent(m)}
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
                <SelectTrigger className="w-[120px] h-9 border-none bg-slate-50 font-black text-[10px] uppercase rounded-xl">
                   <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-none shadow-2xl">
                   <SelectItem value="6m">6 Months</SelectItem>
                   <SelectItem value="1yr">1 Year</SelectItem>
                   <SelectItem value="3yr">3 Years</SelectItem>
                   <SelectItem value="5yr">5 Years</SelectItem>
                </SelectContent>
             </Select>
          </div>
        </div>

        {/* TOP FILTER BAR */}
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
           <Button className="h-10 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2 shadow-lg shadow-primary/20">
              <Search className="w-3.5 h-3.5" /> REFRESH DATA
           </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* MAIN CHART PANEL */}
           <div className="lg:col-span-8 space-y-6">
              <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                 <div className="p-8 border-b bg-slate-50/50 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                          <TrendingUp className="w-6 h-6" />
                       </div>
                       <h4 className="text-xl font-black uppercase tracking-tight">Price Trajectory</h4>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="text-right">
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Avg Price / Sq.ft</p>
                          <p className="text-lg font-black text-slate-900">₹ 9,800</p>
                       </div>
                       <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] px-3 py-1.5">
                          <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> 18.2% YoY
                       </Badge>
                    </div>
                 </div>
                 <div className="p-8 h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={TREND_DATA}>
                          <defs>
                             <linearGradient id="colorTrend" x1="0" x1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                             </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} dy={10} />
                          <YAxis hide />
                          <RechartsTooltip 
                             contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '16px'}}
                             itemStyle={{fontSize: '12px', fontWeight: '900'}}
                             labelStyle={{fontSize: '10px', fontWeight: '900', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase'}}
                          />
                          <Area 
                            type="monotone" 
                            name={mode === 'buy' ? 'Avg Price (₹)' : 'Rental Value (₹)'}
                            dataKey={mode === 'buy' ? 'price' : 'rent'} 
                            stroke="#2563eb" 
                            strokeWidth={3} 
                            fillOpacity={1} 
                            fill="url(#colorTrend)" 
                            animationDuration={1500}
                          />
                       </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </Card>

              {/* DATA STRIP */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {[
                   { l: "Rental Yield", v: "5.2%", i: Banknote, c: "text-emerald-600" },
                   { l: "Demand Score", v: "92/100", i: Users, c: "text-primary" },
                   { l: "Supply Index", v: "Low", i: Layers, c: "text-amber-600" },
                   { l: "Investment Score", v: "High", i: Award, c: "text-indigo-600" }
                 ].map((stat, i) => (
                   <Card key={i} className="p-4 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 text-center space-y-1 group hover:shadow-md transition-all">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{stat.l}</p>
                      <p className={cn("text-lg font-black", stat.c)}>{stat.v}</p>
                   </Card>
                 ))}
              </div>
           </div>

           {/* RIGHT: INSIGHTS & CTA */}
           <div className="lg:col-span-4 space-y-6">
              <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Nearby Intelligence</h4>
                 <div className="grid grid-cols-1 gap-3">
                    {INSIGHTS.map((insight, i) => (
                      <Card key={i} className="p-4 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 flex items-center gap-4 group hover:ring-primary/20 transition-all">
                         <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                            <insight.icon className="w-5 h-5" />
                         </div>
                         <div className="min-w-0">
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{insight.label}</p>
                            <p className="font-black text-sm text-slate-900 truncate">{insight.value}</p>
                            <p className={cn("text-[9px] font-bold uppercase", insight.color)}>{insight.sub}</p>
                         </div>
                      </Card>
                    ))}
                 </div>
              </div>

              <Card className="p-6 bg-slate-900 text-white rounded-[2.5rem] relative overflow-hidden group shadow-2xl">
                 <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                    <Brain className="w-20 h-20 text-primary" />
                 </div>
                 <div className="relative z-10 space-y-6">
                    <div className="space-y-1">
                       <Badge className="bg-primary text-white border-none font-black text-[8px] uppercase tracking-widest">Decision Matrix</Badge>
                       <p className="text-2xl font-black tracking-tight leading-tight">It's a <span className="text-emerald-400">Great Time</span> to Buy!</p>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">AI analysis suggests supply will tighten in next 6 months due to local transit rollout.</p>
                    <div className="flex flex-col gap-2">
                       <Button className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 font-black uppercase text-[10px] tracking-widest shadow-xl">Connect Advisor</Button>
                       <Button variant="outline" className="w-full h-11 rounded-xl border-white/20 text-white font-black uppercase text-[10px] tracking-widest">Download Report</Button>
                    </div>
                 </div>
              </Card>
           </div>
        </div>
      </div>
    </section>
  );
}
