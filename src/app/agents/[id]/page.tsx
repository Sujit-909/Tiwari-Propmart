"use client";

import { useState, use } from 'react';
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
  History,
  Mail,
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
  Plus,
  MessageSquareText,
  Bot
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

// Expanded Mock Data for single expert
const EXPERT_DATA = {
  id: "E-4421",
  name: "Siddharth Malhotra",
  role: "Individual Agent",
  experience: "12+ Years",
  location: "Bandra West, Mumbai",
  image: "https://picsum.photos/seed/expert1/400/400",
  rating: 4.9,
  verified: true,
  topPerformer: true,
  stats: {
    casesHandled: 480,
    dealsClosed: 312,
    activeAssignments: 24,
    successRate: 94
  },
  expertise: ["Luxury Resale", "Investment Strategy", "Commercial Leasing"],
  bio: "Siddharth is a distinguished consultant specializing in high-ticket luxury assets in South Mumbai and Bandra. Known for zero-spam communication and a highly analytical approach to property valuation.",
  achievements: [
    "Broker of the Year 2023 - MMR Region",
    "Closed deal worth ₹85Cr in Worli",
    "Pioneer in NRI Digital Transitions"
  ],
  cases: [
    { type: "Residential", count: 210, success: "98%" },
    { type: "Commercial", count: 85, success: "92%" },
    { type: "Rental", count: 185, success: "100%" }
  ],
  currentProperties: [
    { id: "P-101", title: "Oberoi Sky City Penthouse", status: "Active", type: "Sale" },
    { id: "P-102", title: "Lodha Park - World One", status: "In Progress", type: "Sale" },
    { id: "P-103", title: "Piramal Aranya - Sea View", status: "Pending", type: "Lease" }
  ],
  feedback: [
    { user: "Ananya S.", rating: 5, comment: "Extremely professional. Saved us 2 Cr on negotiation.", sentiment: "Positive" },
    { user: "Rahul V.", rating: 5, comment: "Zero spam, direct data. Best agent in Mumbai.", sentiment: "Positive" },
    { user: "Priya M.", rating: 4, comment: "Process was smooth, though legal took longer than expected.", sentiment: "Neutral" }
  ],
  governance: {
    escalations: 2,
    resolutionRate: "100%",
    avgResponseTime: "Under 2 Hours",
    status: "Clean"
  }
};

export default function ExpertProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [isContactMasked, setIsContactMasked] = useState(true);

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Requested",
      description: "Siddharth's team will confirm the slot within 15 minutes.",
    });
    setIsConsultOpen(false);
  };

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
                  <div className="relative w-48 h-48 mx-auto">
                    <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                    <div className="relative w-48 h-48 rounded-[3.5rem] overflow-hidden border-4 border-white shadow-2xl">
                      <Image src={EXPERT_DATA.image} fill alt={EXPERT_DATA.name} className="object-cover" />
                    </div>
                    {EXPERT_DATA.topPerformer && (
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-xl whitespace-nowrap">
                        ⭐ Top Performer
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">{EXPERT_DATA.name}</h1>
                    <p className="text-sm font-bold text-primary uppercase tracking-widest">{EXPERT_DATA.role}</p>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground mt-2">
                       <MapPin className="w-3.5 h-3.5" />
                       <span className="text-xs font-medium">{EXPERT_DATA.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                     <div className="p-3 bg-slate-50 rounded-2xl border text-center">
                        <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Rating</p>
                        <p className="font-black text-lg text-slate-900 flex items-center justify-center gap-1">
                           {EXPERT_DATA.rating} <Star className="w-3 h-3 fill-primary text-primary" />
                        </p>
                     </div>
                     <div className="p-3 bg-slate-50 rounded-2xl border text-center">
                        <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Exp</p>
                        <p className="font-black text-lg text-slate-900">{EXPERT_DATA.experience}</p>
                     </div>
                  </div>

                  <div className="space-y-3 pt-4">
                     <div className="flex items-center gap-3 text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-2xl border border-emerald-100">
                        <ShieldCheck className="w-4 h-4" />
                        PropNavX Verified Profile
                     </div>
                  </div>
               </div>
            </Card>

            <Card className="p-6 border-none shadow-xl rounded-[2rem] bg-slate-900 text-white overflow-hidden relative">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Target className="w-20 h-20" />
               </div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4">Core Expertise</h4>
               <div className="flex flex-wrap gap-2">
                  {EXPERT_DATA.expertise.map(e => (
                    <Badge key={e} className="bg-white/10 text-white hover:bg-white/20 border-none px-3 py-1 rounded-lg text-[9px] font-bold uppercase">
                       {e}
                    </Badge>
                  ))}
               </div>
            </Card>
          </aside>

          {/* 2. CENTER PANEL: DETAILED TABS */}
          <main className="lg:col-span-6 space-y-8">
            <Tabs defaultValue="overview" className="w-full">
              <ScrollArea className="w-full whitespace-nowrap mb-8 pb-3">
                <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 w-max inline-flex">
                  {[
                    { val: 'overview', label: 'Overview', icon: LayoutGrid },
                    { val: 'cases', label: 'Cases', icon: Target },
                    { val: 'properties', label: 'Current', icon: Building2 },
                    { val: 'deals', label: 'Deals', icon: TrendingUp },
                    { val: 'feedback', label: 'Feedback', icon: MessageSquareText },
                    { val: 'testimonials', label: 'Quotes', icon: Star },
                    { val: 'governance', label: 'Governance', icon: ShieldAlert }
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

              {/* TAB 1: OVERVIEW */}
              <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-white">
                  <div className="space-y-8">
                     <section className="space-y-4">
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Professional Narrative</h3>
                        <p className="text-slate-600 leading-relaxed text-lg font-medium">{EXPERT_DATA.bio}</p>
                     </section>
                     <Separator className="opacity-50" />
                     <section className="space-y-4">
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Key Achievements</h3>
                        <div className="grid grid-cols-1 gap-3">
                           {EXPERT_DATA.achievements.map((a, i) => (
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

              {/* TAB 2: CASES HANDLED */}
              <TabsContent value="cases" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {EXPERT_DATA.cases.map((c, i) => (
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
                   <h3 className="text-xl font-black mb-8 uppercase tracking-tight">Performance Index</h3>
                   <div className="space-y-8">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                           <span>Negotiation Success</span>
                           <span>98%</span>
                        </div>
                        <Progress value={98} className="h-1.5" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                           <span>Timeline Adherence</span>
                           <span>92%</span>
                        </div>
                        <Progress value={92} className="h-1.5" />
                      </div>
                   </div>
                </Card>
              </TabsContent>

              {/* TAB 3: CURRENT ASSIGNMENTS */}
              <TabsContent value="properties" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 {EXPERT_DATA.currentProperties.map((p) => (
                   <Card key={p.id} className="p-6 border-none shadow-xl rounded-[2rem] bg-white hover:shadow-2xl transition-all group">
                      <div className="flex items-center justify-between gap-6">
                         <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                               <Building2 className="w-7 h-7" />
                            </div>
                            <div>
                               <div className="flex items-center gap-2 mb-1">
                                  <Badge className="bg-primary/5 text-primary border-none text-[8px] uppercase font-black">{p.type}</Badge>
                                  <span className="text-[10px] font-bold text-slate-400">ID: {p.id}</span>
                               </div>
                               <h4 className="font-black text-lg text-slate-900">{p.title}</h4>
                            </div>
                         </div>
                         <Badge className={cn(
                           "border-none font-black text-[9px] uppercase tracking-widest py-1.5 px-4 rounded-xl shadow-sm",
                           p.status === 'Active' ? "bg-emerald-50 text-emerald-700" : p.status === 'In Progress' ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"
                         )}>
                            {p.status}
                         </Badge>
                      </div>
                   </Card>
                 ))}
              </TabsContent>

              {/* TAB 5: FEEDBACK */}
              <TabsContent value="feedback" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <Card className="p-10 border-none shadow-xl rounded-[2.5rem] bg-white">
                   <div className="flex items-center justify-between mb-10">
                      <h3 className="text-xl font-black uppercase tracking-tight">Customer Sentiment</h3>
                      <div className="flex items-center gap-2">
                         <span className="text-3xl font-black text-primary">{EXPERT_DATA.rating}</span>
                         <div className="flex gap-0.5">
                            {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
                         </div>
                      </div>
                   </div>
                   <div className="space-y-6">
                      {EXPERT_DATA.feedback.map((f, i) => (
                        <div key={i} className="p-6 bg-slate-50 rounded-3xl border space-y-4">
                           <div className="flex justify-between items-center">
                              <p className="font-black text-sm text-slate-900">{f.user}</p>
                              <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold text-[8px] uppercase">Verified Interaction</Badge>
                           </div>
                           <p className="text-sm text-slate-600 font-medium italic">"{f.comment}"</p>
                           <div className="flex gap-0.5">
                              {[...Array(f.rating)].map((_, idx) => <Star key={idx} className="w-3 h-3 fill-primary text-primary" />)}
                           </div>
                        </div>
                      ))}
                   </div>
                </Card>
              </TabsContent>

              {/* TAB 7: GOVERNANCE */}
              <TabsContent value="governance" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <Card className="p-10 border-none shadow-xl rounded-[3rem] bg-yellow-50/50 border-2 border-yellow-200/50">
                    <div className="flex items-center gap-4 mb-8">
                       <ShieldAlert className="w-10 h-10 text-yellow-600" />
                       <div>
                          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Accountability Layer</h3>
                          <p className="text-xs font-bold text-yellow-700 uppercase tracking-widest">Platform Compliance & Grievances</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-6">
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Active Escalations</span>
                             <span className="font-black text-xl text-slate-900">{EXPERT_DATA.governance.escalations}</span>
                          </div>
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Resolution Rate</span>
                             <span className="font-black text-xl text-emerald-600">{EXPERT_DATA.governance.resolutionRate}</span>
                          </div>
                       </div>
                       <div className="space-y-6">
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Avg Response Time</span>
                             <span className="font-black text-lg text-primary">{EXPERT_DATA.governance.avgResponseTime}</span>
                          </div>
                          <div className="flex justify-between items-center border-b pb-4 border-yellow-100">
                             <span className="text-xs font-bold text-slate-500 uppercase">Audit Status</span>
                             <Badge className="bg-emerald-500 text-white border-none font-black text-[9px] uppercase px-4">{EXPERT_DATA.governance.status}</Badge>
                          </div>
                       </div>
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
                          <Phone className="w-5 h-5" /> +91 98XXX X4421
                       </Button>
                       <Button variant="outline" className="w-full h-14 rounded-2xl border-2 border-emerald-100 text-emerald-600 hover:bg-emerald-50 font-black gap-3 text-sm">
                          <MessageCircle className="w-5 h-5 fill-emerald-600/10" /> WhatsApp Direct
                       </Button>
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

            <div className="p-8 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/20 text-center space-y-4">
               <Bot className="w-10 h-10 text-primary mx-auto opacity-30" />
               <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed tracking-wider">
                  "Our AI suggests connecting with Siddharth for South Mumbai luxury assets based on his 100% resolution track record."
               </p>
            </div>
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

      {/* CONSULTATION MODAL */}
      <Dialog open={isConsultOpen} onOpenChange={setIsConsultOpen}>
         <DialogContent className="max-w-xl rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl">
            <div className="bg-slate-900 p-10 text-white text-center relative">
               <button 
                  onClick={() => setIsConsultOpen(false)}
                  className="absolute right-6 top-6 w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white"
               >
                  <X className="w-5 h-5" />
               </button>
               <DialogHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Zap className="w-7 h-7 text-primary" />
                  </div>
                  <DialogTitle className="text-3xl font-black">Expert Consultation</DialogTitle>
                  <DialogDescription className="text-slate-400">Book a performance-guaranteed slot with {EXPERT_DATA.name}.</DialogDescription>
               </DialogHeader>
            </div>
            <form onSubmit={handleConsultSubmit} className="p-10 space-y-8">
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Target Date</Label>
                     <Input type="date" required className="h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                     <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Time Window</Label>
                     <Select required>
                        <SelectTrigger className="h-12 rounded-xl">
                           <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                           <SelectItem value="morning">Morning (10-12 PM)</SelectItem>
                           <SelectItem value="afternoon">Afternoon (2-4 PM)</SelectItem>
                           <SelectItem value="evening">Evening (5-7 PM)</SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
               </div>

               <div className="space-y-2">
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
                        className="flex flex-col items-center justify-center p-4 border-2 rounded-2xl hover:border-primary transition-all text-slate-500 focus:bg-primary/5 focus:border-primary focus:text-primary group"
                       >
                          <mode.icon className="w-5 h-5 mb-2 group-focus:scale-110 transition-transform" />
                          <span className="text-[8px] font-black uppercase tracking-widest">{mode.label}</span>
                       </button>
                     ))}
                  </div>
               </div>

               <div className="space-y-2">
                  <Label className="font-black uppercase text-[10px] tracking-widest text-slate-400">Requirement Brief</Label>
                  <Textarea placeholder="Mention property ID or investment target..." className="rounded-2xl min-h-[100px] p-4" />
               </div>

               <div className="space-y-4">
                  <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/30">
                     Confirm Engagement Slot <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <p className="text-[9px] text-center text-muted-foreground font-medium px-4 leading-relaxed italic">
                     * By submitting, you agree to the PropNavX engagement terms. Consultation slots are verified based on availability and background requirement check.
                  </p>
               </div>
            </form>
         </DialogContent>
      </Dialog>
    </div>
  );
}