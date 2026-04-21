"use client";

import { useState, use, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Users, 
  MapPin, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  Zap,
  Briefcase,
  Target,
  LayoutGrid,
  ShieldAlert,
  Calendar,
  MessageCircle,
  Video,
  FileText,
  Building2,
  X,
  ChevronLeft,
  Heart,
  MessageSquareText,
  Bot,
  Sparkles,
  BarChart3,
  CheckCircle,
  Filter,
  Search
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogClose,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { AGENTS } from '@/lib/agents-data';

export default function ExpertProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const expert = AGENTS.find(a => a.id === resolvedParams.id);
  
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [isContactMasked, setIsContactMasked] = useState(true);
  const [ratingFilter, setRatingFilter] = useState<number | 'all'>('all');
  const [interactionMode, setInteractionMode] = useState('video');
  
  // Year Filter for Sales Lifecycle
  const availableYears = useMemo(() => {
    if (!expert) return [];
    const years = expert.salesInvolvement.map(si => si.year);
    return Array.from(new Set(years)).sort((a, b) => Number(b) - Number(a));
  }, [expert]);

  const [selectedYear, setSelectedYear] = useState<string>(availableYears[0] || '');

  const filteredFeedback = useMemo(() => {
    if (!expert) return [];
    if (ratingFilter === 'all') return expert.feedback;
    return expert.feedback.filter(f => f.rating === ratingFilter);
  }, [expert, ratingFilter]);

  const filteredLifecycle = useMemo(() => {
    if (!expert) return [];
    if (!selectedYear) return expert.salesInvolvement;
    return expert.salesInvolvement.filter(si => si.year === selectedYear);
  }, [expert, selectedYear]);

  if (!expert) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-black">Expert Not Found</h2>
          <Link href="/agents">
            <Button variant="outline">Back to Directory</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Requested",
      description: `${expert.name}'s team will confirm the slot within 15 minutes.`,
    });
    setIsConsultOpen(false);
  };

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 md:pb-0">
      {/* HEADER NAVIGATION */}
      <div className="bg-white border-b sticky top-0 z-50 py-4 shadow-sm">
        <div className="container px-4 max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/agents">
            <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500">
              <ChevronLeft className="w-4 h-4" /> Back to Experts
            </Button>
          </Link>
          <div className="flex items-center gap-4">
             <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-full">
                <CheckCircle2 className="w-3 h-3 mr-2" /> Live & Online
             </Badge>
          </div>
        </div>
      </div>

      <div className="container px-4 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 1. LEFT PANEL: PROFILE SUMMARY (STICKY) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-32 space-y-6">
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white ring-1 ring-slate-100">
               <div className="p-8 text-center space-y-6">
                  <div className="relative w-40 h-40 mx-auto">
                    <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                    <div className="relative w-40 h-40 rounded-[3.5rem] overflow-hidden border-4 border-white shadow-2xl">
                      <Image src={expert.image} fill alt={expert.name} className="object-cover" />
                    </div>
                    {expert.topPerformer && (
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-xl whitespace-nowrap">
                        ⭐ Top Performer
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">{expert.name}</h1>
                    <p className="text-sm font-bold text-primary uppercase tracking-widest">{expert.role}</p>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground mt-2">
                       <MapPin className="w-3.5 h-3.5" />
                       <span className="text-xs font-medium">{expert.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                     <div className="p-3 bg-slate-50 rounded-2xl border text-center">
                        <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Rating</p>
                        <p className="font-black text-lg text-slate-900 flex items-center justify-center gap-1">
                           {expert.rating} <Star className="w-3 h-3 fill-primary text-primary" />
                        </p>
                     </div>
                     <div className="p-3 bg-slate-50 rounded-2xl border text-center">
                        <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Exp</p>
                        <p className="font-black text-lg text-slate-900">{expert.experience}</p>
                     </div>
                  </div>

                  <div className="space-y-3 pt-4">
                     <div className="flex items-center gap-3 text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-2xl border border-emerald-100">
                        <ShieldCheck className="w-4 h-4" />
                        Verified Profile
                     </div>
                  </div>
               </div>
            </Card>

            {/* AI Insights - Left */}
            <div className="p-6 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/20 text-center space-y-4">
               <Bot className="w-10 h-10 text-primary mx-auto opacity-30" />
               <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed tracking-wider">
                  "{expert.aiInsight}"
               </p>
            </div>
          </aside>

          {/* 2. CENTER PANEL: DETAILED TABS */}
          <main className="lg:col-span-6 space-y-8">
            
            {/* PERFORMANCE KPI STRIP */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: "Sales (12M)", val: expert.performance.sales12M, icon: TrendingUp },
                 { label: "Total Value", val: expert.performance.totalValue, icon: BarChart3 },
                 { label: "Avg Price", val: expert.performance.avgPrice, icon: Zap },
                 { label: "Success Rate", val: `${expert.performance.successRate}%`, icon: Award }
               ].map((kpi, i) => (
                 <Card key={i} className="p-4 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100">
                    <p className="text-[8px] font-black uppercase text-slate-400 mb-1">{kpi.label}</p>
                    <div className="flex items-center justify-between">
                       <span className="font-black text-lg text-slate-900">{kpi.val}</span>
                       <kpi.icon className="w-4 h-4 text-primary opacity-20" />
                    </div>
                 </Card>
               ))}
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <ScrollArea className="w-full whitespace-nowrap mb-8 pb-3">
                <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 w-max inline-flex">
                  {[
                    { val: 'overview', label: 'Overview', icon: LayoutGrid },
                    { val: 'involvement', label: 'Property Involvement', icon: Building2 },
                    { val: 'cases', label: 'Cases', icon: Target },
                    { val: 'feedback', label: 'Sentiment', icon: MessageSquareText },
                    { val: 'governance', label: 'Audit & Escalations', icon: ShieldAlert }
                  ].map(tab => (
                    <TabsTrigger 
                      key={tab.val}
                      value={tab.val} 
                      className="rounded-xl px-6 font-black uppercase text-[9px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white transition-all"
                    >
                      <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </ScrollArea>

              <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-white">
                  <div className="space-y-8">
                     <section className="space-y-4">
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Professional Narrative</h3>
                        <p className="text-slate-600 leading-relaxed text-lg font-medium">{expert.bio}</p>
                     </section>
                     <Separator className="opacity-50" />
                     <section className="space-y-6">
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Key Achievements</h3>
                        <div className="grid grid-cols-1 gap-3">
                           {expert.achievements.map((a, i) => (
                             <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border items-center">
                                <Award className="w-6 h-6 text-primary" />
                                <span className="font-bold text-slate-700">{a}</span>
                             </div>
                           ))}
                        </div>
                     </section>
                  </div>
                </Card>
              </TabsContent>

              {/* PROPERTY INVOLVEMENT TAB */}
              <TabsContent value="involvement" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <Tabs defaultValue="published" className="w-full">
                    <TabsList className="bg-slate-100 p-1 rounded-xl h-10 mb-6">
                       <TabsTrigger value="published" className="rounded-lg px-6 font-bold text-[10px] uppercase">Active Publishment</TabsTrigger>
                       <TabsTrigger value="lifecycle" className="rounded-lg px-6 font-bold text-[10px] uppercase">Sales Lifecycle Involvement</TabsTrigger>
                    </TabsList>

                    <TabsContent value="published" className="space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {expert.currentProperties.map((p) => (
                            <Card key={p.id} className="overflow-hidden border-none shadow-md rounded-2xl bg-white group hover:shadow-xl transition-all">
                               <div className="relative aspect-video w-full">
                                  <Image src={p.image} fill alt={p.title} className="object-cover group-hover:scale-105 transition-transform" />
                                  <div className="absolute top-3 left-3">
                                     <Badge className={cn(
                                       "border-none font-black text-[8px] uppercase px-3 py-1",
                                       p.status === 'Active' ? "bg-emerald-500 text-white" : "bg-slate-900 text-white"
                                     )}>{p.status}</Badge>
                                  </div>
                               </div>
                               <div className="p-5 space-y-2">
                                  <div className="flex justify-between items-start">
                                     <h4 className="font-black text-slate-900 leading-tight">{p.title}</h4>
                                     <span className="font-black text-primary text-sm">{p.price}</span>
                                  </div>
                                  <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-1">
                                     <MapPin className="w-3 h-3" /> {p.location} • {p.id}
                                  </p>
                               </div>
                            </Card>
                          ))}
                       </div>
                    </TabsContent>

                    <TabsContent value="lifecycle" className="space-y-6">
                       {/* Year Filter for Lifecycle */}
                       <div className="flex items-center justify-between gap-4 mb-8 bg-slate-50 p-2 rounded-2xl border">
                          <span className="text-[10px] font-black text-slate-400 uppercase ml-4">Year:</span>
                          <div className="flex gap-2">
                             {availableYears.map(year => (
                               <button 
                                 key={year}
                                 onClick={() => setSelectedYear(year)}
                                 className={cn(
                                   "h-8 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                                   selectedYear === year ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:bg-white"
                                 )}
                               >
                                  {year}
                               </button>
                             ))}
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {filteredLifecycle.length > 0 ? filteredLifecycle.map((si, i) => (
                            <Card key={i} className="overflow-hidden border-none shadow-md rounded-2xl bg-white group hover:shadow-xl transition-all">
                               <div className="relative aspect-video w-full">
                                  <Image src={si.image} fill alt={si.title} className="object-cover group-hover:scale-105 transition-transform" />
                                  <div className="absolute top-3 right-3">
                                     <Badge className={cn(
                                       "border-none font-black text-[8px] uppercase px-3 py-1 shadow-lg",
                                       si.outcome === 'Sold' ? "bg-emerald-600 text-white" : "bg-primary text-white"
                                     )}>{si.outcome}</Badge>
                                  </div>
                                  <div className="absolute bottom-3 left-3">
                                     <Badge className="bg-black/60 text-white backdrop-blur-md border-none font-black text-[8px] uppercase px-3 py-1">{si.year}</Badge>
                                  </div>
                               </div>
                               <div className="p-5 space-y-3">
                                  <div className="space-y-1">
                                     <h4 className="font-black text-slate-900 leading-tight">{si.title}</h4>
                                     <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-1">
                                        <MapPin className="w-3 h-3" /> {si.location} • {si.propertyId}
                                     </p>
                                  </div>
                                  <div className="pt-3 border-t flex items-center justify-between">
                                     <div className="space-y-0.5">
                                        <p className="text-[8px] font-black text-slate-400 uppercase">Expert Role</p>
                                        <p className="text-xs font-black text-slate-900">{si.role}</p>
                                     </div>
                                     <Badge variant="outline" className="border-slate-200 text-slate-400 text-[8px] font-black uppercase">{si.status}</Badge>
                                  </div>
                               </div>
                            </Card>
                          )) : (
                            <div className="col-span-full py-20 text-center border-2 border-dashed rounded-[2.5rem] bg-slate-50/50">
                               <Search className="w-10 h-10 text-slate-300 mx-auto mb-4" />
                               <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No involvements found for year {selectedYear}.</p>
                            </div>
                          )}
                       </div>
                    </TabsContent>
                 </Tabs>
              </TabsContent>

              <TabsContent value="cases" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {expert.cases.map((c, i) => (
                     <Card key={i} className="p-8 border-none shadow-xl rounded-[2rem] bg-white text-center space-y-3">
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{c.type}</p>
                        <p className="text-4xl font-black text-slate-900">{c.count}</p>
                        <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[9px] uppercase">
                           Success: {c.success}
                        </Badge>
                     </Card>
                   ))}
                </div>
                <Card className="p-10 border-none shadow-xl rounded-[2.5rem] bg-white">
                   <h3 className="text-xl font-black mb-8 uppercase tracking-tight">Timeline & Precision Index</h3>
                   <div className="space-y-8">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                           <span>Negotiation Precision</span>
                           <span>{expert.stats.successRate}%</span>
                        </div>
                        <Progress value={expert.stats.successRate} className="h-1.5" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                           <span>Avg. Deal Closure Velocity</span>
                           <span>{expert.performance.timelineEfficiency}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <Clock className="w-4 h-4 text-primary" />
                           <span className="text-sm font-black text-slate-900">Industry Leader: Top 5%</span>
                        </div>
                      </div>
                   </div>
                </Card>
              </TabsContent>

              {/* ENHANCED SENTIMENT TAB */}
              <TabsContent value="feedback" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {/* 1. CRITERIA BREAKDOWN */}
                <Card className="p-10 border-none shadow-xl rounded-[2.5rem] bg-white">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                      <div className="text-center md:text-left space-y-4">
                         <h3 className="text-xl font-black uppercase tracking-tight">Precision Metrics</h3>
                         <p className="text-xs text-muted-foreground font-medium">Evaluation based on verified client audits.</p>
                         <div className="flex items-center justify-center md:justify-start gap-4">
                            <span className="text-6xl font-black text-primary">{expert.rating}</span>
                            <div className="space-y-1">
                               <div className="flex gap-0.5">
                                  {[1,2,3,4,5].map(i => <Star key={i} className={cn("w-5 h-5 fill-primary text-primary", i > expert.rating && "opacity-20")} />)}
                               </div>
                               <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">98% Sentiment Positive</p>
                            </div>
                         </div>
                      </div>
                      <div className="space-y-4">
                         {[
                           { label: "Market Knowledge", val: expert.criteriaRatings.knowledge, color: "bg-primary" },
                           { label: "Communication", val: expert.criteriaRatings.communication, color: "bg-emerald-500" },
                           { label: "Negotiation Skills", val: expert.criteriaRatings.negotiation, color: "bg-amber-500" },
                           { label: "Responsiveness", val: expert.criteriaRatings.responsiveness, color: "bg-blue-500" }
                         ].map((c, i) => (
                           <div key={i} className="space-y-1.5">
                              <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                                 <span>{c.label}</span>
                                 <span className="text-slate-900">{c.val}%</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                 <div className={cn("h-full transition-all duration-1000", c.color)} style={{ width: `${c.val}%` }} />
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </Card>

                {/* 2. FEEDBACK LIST WITH FILTERS */}
                <Card className="p-10 border-none shadow-xl rounded-[2.5rem] bg-white">
                   <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 border-b pb-6">
                      <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                        <MessageSquareText className="w-6 h-6 text-primary" /> Client Feedbacks
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border">
                         <span className="text-[9px] font-black text-slate-400 uppercase px-3">Filter:</span>
                         {['all', 5, 4, 3, 2, 1].map(r => (
                           <button 
                             key={r}
                             onClick={() => setRatingFilter(r as any)}
                             className={cn(
                               "h-8 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                               ratingFilter === r ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:bg-white"
                             )}
                           >
                              {r === 'all' ? 'All' : `${r}★`}
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-6">
                      {filteredFeedback.length > 0 ? filteredFeedback.map((f, i) => (
                        <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4 hover:shadow-md transition-all group">
                           <div className="flex flex-wrap justify-between items-center gap-4">
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-2xl bg-white border shadow-sm flex items-center justify-center text-primary font-black text-sm">
                                    {f.user.charAt(0)}
                                 </div>
                                 <div>
                                    <p className="font-black text-sm text-slate-900">{f.user}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">{f.date}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4">
                                 <Badge className={cn(
                                   "border-none font-bold text-[8px] uppercase px-3 py-1",
                                   f.sentiment === 'Positive' ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                                 )}>
                                    {f.sentiment} Interaction
                                 </Badge>
                                 <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, idx) => (
                                      <Star key={idx} className={cn("w-3.5 h-3.5", idx < f.rating ? "fill-primary text-primary" : "text-slate-200")} />
                                    ))}
                                 </div>
                              </div>
                           </div>
                           <p className="text-sm text-slate-600 font-medium italic leading-relaxed pl-1">"{f.comment}"</p>
                        </div>
                      )) : (
                        <div className="py-20 text-center border-2 border-dashed rounded-[2.5rem] bg-slate-50/50">
                           <Search className="w-10 h-10 text-slate-300 mx-auto mb-4" />
                           <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No reviews found for this rating.</p>
                        </div>
                      )}
                   </div>
                </Card>
              </TabsContent>

              <TabsContent value="governance" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <Card className="p-10 border-none shadow-xl rounded-[3rem] bg-yellow-50/50 border-2 border-yellow-200/50">
                    <div className="flex items-center gap-4 mb-8">
                       <div className="w-14 h-14 bg-yellow-100 rounded-3xl flex items-center justify-center text-yellow-700 shadow-sm border border-yellow-200">
                          <ShieldAlert className="w-8 h-8" />
                       </div>
                       <div>
                          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Accountability & Compliance</h3>
                          <p className="text-xs font-bold text-yellow-700 uppercase tracking-widest">Platform Resolution Monitoring</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-6">
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Active Escalations</span>
                             <span className="font-black text-xl text-slate-900">{expert.governance.escalations}</span>
                          </div>
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Platform Resolution Rate</span>
                             <span className="font-black text-xl text-emerald-600">{expert.governance.resolutionRate}</span>
                          </div>
                       </div>
                       <div className="space-y-6">
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Avg Response Time</span>
                             <span className="font-black text-lg text-primary">{expert.governance.avgResponseTime}</span>
                          </div>
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Vetting Status</span>
                             <Badge className="bg-emerald-500 text-white border-none font-black text-[9px] uppercase px-4">{expert.governance.status}</Badge>
                          </div>
                    </div>
                    </div>
                    <div className="mt-8 p-4 bg-white/50 rounded-2xl border border-yellow-200 text-[10px] font-medium text-slate-500 italic leading-relaxed">
                       * Every interaction on this profile is logged in the PropNavX Unified Audit Ledger to ensure maximum security for buyers and sellers.
                    </div>
                 </Card>
              </TabsContent>
            </Tabs>
          </main>

          {/* 3. RIGHT PANEL: ACTION CENTER (STICKY) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-32 space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
               <CardHeader className="bg-slate-900 text-white p-8">
                  <CardTitle className="text-xl font-black uppercase tracking-tight">Connect with Expert</CardTitle>
                  <CardDescription className="text-slate-400 text-xs font-bold uppercase tracking-widest">Immediate Engagement Center</CardDescription>
               </CardHeader>
               <CardContent className="p-8 space-y-4">
                  {!isContactMasked ? (
                    <div className="space-y-3 animate-in fade-in duration-300">
                       <Button className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 font-black gap-3 text-sm">
                          <Phone className="w-5 h-5" /> +91 XXXX XXX{expert.id.slice(-3)}
                       </Button>
                       <Link href={WHATSAPP_URL} target="_blank">
                         <Button variant="outline" className="w-full h-14 rounded-2xl border-2 border-emerald-100 text-emerald-600 hover:bg-emerald-50 font-black gap-3 text-sm">
                            <MessageCircle className="w-5 h-5 fill-emerald-600/10" /> WhatsApp Direct
                         </Button>
                       </Link>
                    </div>
                  ) : (
                    <Button 
                      onClick={() => setIsContactMasked(false)}
                      className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 font-black uppercase text-[10px] tracking-widest gap-2 shadow-xl"
                    >
                      <ShieldCheck className="w-4 h-4" /> Unlock Direct Contact
                    </Button>
                  )}

                  <Button variant="outline" className="w-full h-14 rounded-2xl border-2 font-black gap-3 text-sm hover:border-primary transition-all">
                    <MessageSquare className="w-5 h-5" /> Start Platform Chat
                  </Button>

                  <Separator className="my-6" />

                  <Button 
                    className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]"
                    onClick={() => setIsConsultOpen(true)}
                  >
                     <Zap className="w-4 h-4 mr-2" /> Schedule Consultation
                  </Button>
                  
                  <Button variant="ghost" className="w-full h-12 rounded-xl text-slate-400 hover:text-primary gap-2 text-[10px] font-black uppercase tracking-widest">
                     <Heart className="w-4 h-4" /> Shortlist Expert
                  </Button>
               </CardContent>
            </Card>

            <Card className="p-8 bg-emerald-50 rounded-[2.5rem] border-2 border-dashed border-emerald-200 text-center space-y-4">
               <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto opacity-30" />
               <p className="text-[10px] font-black text-emerald-800 uppercase leading-relaxed tracking-wider">
                  "This expert has a 96% retention rate. 278 successful closures managed in last 12 months."
               </p>
            </Card>
          </aside>

        </div>
      </div>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t p-4 flex gap-3 shadow-2xl">
         <Button className="flex-1 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl" onClick={() => setIsConsultOpen(true)}>
            Schedule
         </Button>
         <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2" onClick={() => setIsContactMasked(false)}>
            <Phone className="w-5 h-5" />
         </Button>
         <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2">
            <MessageSquare className="w-5 h-5" />
         </Button>
      </div>

      {/* REFINED CONSULTATION MODAL */}
      <Dialog open={isConsultOpen} onOpenChange={setIsConsultOpen}>
         <DialogContent className="max-w-xl rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col">
            <div className="bg-slate-900 p-10 text-white text-center relative shrink-0">
               {/* Explicit Close Button for better availability */}
               <DialogClose className="absolute right-6 top-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 group">
                  <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
               </DialogClose>

               <DialogHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Zap className="w-7 h-7 text-primary" />
                  </div>
                  <DialogTitle className="text-3xl font-black tracking-tight">Expert Consultation</DialogTitle>
                  <DialogDescription className="text-slate-400 text-lg font-light">Book a performance-guaranteed slot with {expert.name}.</DialogDescription>
               </DialogHeader>
            </div>
            
            <ScrollArea className="flex-1">
              <form onSubmit={handleConsultSubmit} id="consult-form" className="p-10 space-y-8">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Target Date</Label>
                       <Input type="date" required className="h-12 rounded-xl border-slate-100 bg-slate-50/50" />
                    </div>
                    <div className="space-y-2">
                       <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Time Window</Label>
                       <Select required>
                          <SelectTrigger className="h-12 rounded-xl border-slate-100 bg-slate-50/50">
                             <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-2xl">
                             <SelectItem value="morning">Morning (10-12 PM)</SelectItem>
                             <SelectItem value="afternoon">Afternoon (2-4 PM)</SelectItem>
                             <SelectItem value="evening">Evening (5-7 PM)</SelectItem>
                          </SelectContent>
                       </Select>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Interaction Mode</Label>
                    <div className="grid grid-cols-3 gap-3">
                       {[
                         { id: 'video', label: 'Video Call', icon: Video },
                         { id: 'phone', label: 'Phone Call', icon: Phone },
                         { id: 'person', label: 'In-person', icon: Building2 }
                       ].map(mode => (
                         <button 
                          key={mode.id}
                          type="button"
                          onClick={() => setInteractionMode(mode.id)}
                          className={cn(
                            "flex flex-col items-center justify-center p-4 border-2 rounded-2xl transition-all group",
                            interactionMode === mode.id 
                              ? "bg-primary/5 border-primary text-primary" 
                              : "border-slate-100 bg-white text-slate-500 hover:bg-slate-50"
                          )}
                         >
                            <mode.icon className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="text-[8px] font-black uppercase tracking-widest">{mode.label}</span>
                         </button>
                       ))}
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Requirement Brief</Label>
                    <Textarea placeholder="Mention property ID or investment target..." className="rounded-2xl min-h-[100px] p-4 border-slate-100 bg-slate-50/50" />
                 </div>

                 <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                    <p className="text-[9px] text-center text-slate-500 font-medium leading-relaxed italic">
                       * By submitting, you agree to the PropNavX engagement terms. Consultation slots are verified based on availability and background requirement check. A formal invite will be sent to your registered dashboard.
                    </p>
                 </div>
              </form>
            </ScrollArea>

            <div className="p-10 bg-slate-50 border-t shrink-0">
               <div className="flex gap-4">
                 <DialogClose asChild>
                   <Button variant="ghost" type="button" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs tracking-widest text-slate-400 hover:text-slate-600">
                      Cancel
                   </Button>
                 </DialogClose>
                 <Button type="submit" form="consult-form" className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs tracking-[0.1em] shadow-xl shadow-primary/30">
                    Confirm Engagement Slot <ArrowRight className="w-4 h-4 ml-2" />
                 </Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>
    </div>
  );
}
