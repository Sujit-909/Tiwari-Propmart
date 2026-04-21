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
  Sparkles,
  ChevronRight,
  Headphones,
  UserCheck,
  Smartphone,
  ChevronLeft,
  Loader2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';

type DashboardRole = 'buyer' | 'agent' | 'tenant';

interface ActivityItem {
  id: string;
  title: string;
  location: string;
  city: string;
  price: string;
  date: string;
  image: string;
  type: string;
}

const MOCK_ACTIVITIES: Record<string, ActivityItem[]> = {
  viewed: [
    { id: '1', title: 'Oberoi Sky City', location: 'Borivali East', city: 'Mumbai', price: '3.2 Cr', date: 'Today', image: 'https://picsum.photos/seed/view1/100/100', type: 'Apartment' },
    { id: '2', title: 'Lodha Park', location: 'Worli', city: 'Mumbai', price: '12.5 Cr', date: 'Today', image: 'https://picsum.photos/seed/view2/100/100', type: 'Apartment' },
    { id: '3', title: 'Godrej Urban Park', location: 'Chandivali', city: 'Mumbai', price: '1.8 Cr', date: 'Yesterday', image: 'https://picsum.photos/seed/view3/100/100', type: 'Apartment' },
    { id: '4', title: 'Prestige Ferns', location: 'HSR Layout', city: 'Bangalore', price: '2.5 Cr', date: 'Last Week', image: 'https://picsum.photos/seed/view4/100/100', type: 'Apartment' },
  ],
  shortlisted: [
    { id: 's1', title: 'Piramal Aranya', location: 'Byculla', city: 'Mumbai', price: '5.8 Cr', date: 'Oct 25', image: 'https://picsum.photos/seed/s1/100/100', type: 'Apartment' },
    { id: 's2', title: 'Sobha Dream Acres', location: 'Panathur', city: 'Bangalore', price: '1.2 Cr', date: 'Oct 24', image: 'https://picsum.photos/seed/s2/100/100', type: 'Apartment' },
  ],
  contacted: [
    { id: 'c1', title: 'Skyline Cyber City', location: 'Noida 62', city: 'Noida', price: '85 L', date: 'Oct 22', image: 'https://picsum.photos/seed/c1/100/100', type: 'Apartment' },
  ]
};

const MOCK_DEALS = [
  { id: 'D-882', title: 'Piramal Aranya', value: '₹ 5.8 Cr', stage: 'Negotiation', progress: 40, date: 'Oct 28', agent: 'Siddharth M.' },
  { id: 'D-915', title: 'Oberoi Sky City', value: '₹ 3.2 Cr', stage: 'Token Paid', progress: 60, date: 'Oct 25', agent: 'Amit Singh' },
  { id: 'D-771', title: 'Lodha World View', value: '₹ 12.5 Cr', stage: 'Agreement', progress: 85, date: 'Oct 20', agent: 'Siddharth M.' }
];

const ACTIVITY_LOG = [
  { date: 'Today', action: 'Contacted Agent', property: 'Lodha Park' },
  { date: 'Today', action: 'Viewed Property', property: 'Oberoi Sky City' },
  { date: 'Yesterday', action: 'Scheduled Tour', property: 'Godrej Urban Park' },
  { date: 'Oct 25', action: 'Shortlisted', property: 'Piramal Aranya' }
];

export default function DashboardPage() {
  const [role, setRole] = useState<DashboardRole>('buyer');
  const [activeTab, setActiveTab] = useState('overview');
  
  // Activity Sheet State
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [activityType, setActivityType] = useState<'searched' | 'viewed' | 'shortlisted' | 'contacted'>('viewed');
  
  // Advisor Connect State
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [advisorNeed, setAdvisorType] = useState('Investment Advice');

  // Expert State
  const [isExpertPhoneVisible, setIsExpertPhoneVisible] = useState(false);

  // Tour Interaction State
  const [isCommLogOpen, setIsCommLogOpen] = useState(false);
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [activeTour, setActiveTour] = useState<any>(null);

  const openActivity = (type: any) => {
    setActivityType(type);
    setIsActivityOpen(true);
  };

  const currentActivityList = useMemo(() => {
    return MOCK_ACTIVITIES[activityType] || [];
  }, [activityType]);

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  const ROLE_CONFIG = {
    buyer: {
      label: "Buyer Dashboard",
      kpis: [
        { id: 'searched', label: "Searched", val: "15", icon: Search, color: "text-blue-600", sub: "Last: Today" },
        { id: 'viewed', label: "Viewed", val: "24", icon: Eye, color: "text-purple-600", sub: "Last: 2h ago" },
        { id: 'shortlisted', label: "Shortlisted", val: "12", icon: Star, color: "text-amber-500", sub: "Last: Yesterday" },
        { id: 'contacted', label: "Contacted", val: "08", icon: Phone, color: "text-emerald-600", sub: "Last: 3 days ago" }
      ],
      aiInsight: "High-floor units in Borivali are seeing 8% monthly demand growth. Best time to finalize your bid on 'Sky City' is this week."
    },
    agent: {
      label: "Agent Command",
      kpis: [
        { id: 'leads', label: "New Leads", val: "42", icon: Users, color: "text-blue-600" },
        { id: 'active', label: "Active", val: "15", icon: TrendingUp, color: "text-emerald-600" },
        { id: 'closed', label: "Closed", val: "08", icon: Award, color: "text-primary" },
        { id: 'listings', label: "Listings", val: "05", icon: Building2, color: "text-purple-600" }
      ],
      aiInsight: "You have 3 'Hot Leads' interested in luxury villas. Follow up within 2 hours to maintain a 92% conversion probability."
    },
    tenant: {
      label: "Tenant Hub",
      kpis: [
        { id: 'saved', label: "Saved", val: "05", icon: Star, color: "text-blue-600" },
        { id: 'requests', label: "Requests", val: "02", icon: Wrench, color: "text-amber-600" },
        { id: 'visits', label: "Visits", val: "03", icon: MapPin, color: "text-emerald-600" },
        { id: 'agreements', label: "Agreements", val: "01", icon: FileText, color: "text-primary" }
      ],
      aiInsight: "Your agreement for 'Lodha Belmondo' expires in 45 days. Renew now to lock in current rental rates before the annual hike."
    }
  };

  const currentConfig = ROLE_CONFIG[role];

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto min-h-screen">
      
      {/* ROLE SWITCHER & HEADER */}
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
           <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="rounded-xl h-11 px-6 font-bold border-2 gap-2">
                  <History className="w-4 h-4" /> Activity Log
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md p-0 overflow-hidden border-none shadow-3xl bg-slate-50">
                 <div className="bg-slate-900 p-8 text-white">
                    <SheetHeader className="text-left">
                       <SheetTitle className="text-white text-2xl font-black">Audit History</SheetTitle>
                       <SheetDescription className="text-slate-400">Chronological ledger of your platform interactions.</SheetDescription>
                    </SheetHeader>
                 </div>
                 <div className="p-8 space-y-6">
                    {ACTIVITY_LOG.map((log, i) => (
                      <div key={i} className="flex gap-4 items-start pb-4 border-b last:border-0 border-slate-200">
                         <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                         <div className="space-y-1">
                            <p className="text-[9px] font-black uppercase text-slate-400">{log.date}</p>
                            <p className="text-sm font-black text-slate-900">{log.action}</p>
                            <p className="text-xs text-primary font-bold">{log.property}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </SheetContent>
           </Sheet>
           <Link href="/search">
              <Button className="rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
                <Plus className="w-4 h-4" /> {role === 'agent' ? 'Post Property' : role === 'tenant' ? 'New Request' : 'Find Property'}
              </Button>
           </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR - PROFILE, AI & SERVICES */}
        <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-32 h-fit">
          {/* Profile Card */}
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
                   <div className="flex flex-col items-center gap-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Verified {role}</p>
                      <Badge className="bg-primary text-white border-none font-black text-[7px] uppercase px-2 py-0.5">Premium Plan</Badge>
                   </div>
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

          {/* Role Specific Sidebar Content */}
          {role === 'buyer' && (
            <>
              {/* Plan Visibility Widget */}
              <Card className="border-none shadow-lg rounded-[2rem] bg-white ring-1 ring-slate-100 p-6 space-y-4">
                 <div className="flex justify-between items-center">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Your Plan</h4>
                    <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase">Active</Badge>
                 </div>
                 <div className="space-y-2">
                    <p className="text-lg font-black text-slate-900 leading-none">Premium Ecosystem Access</p>
                    <div className="flex justify-between items-center pt-2">
                       <div className="space-y-0.5">
                          <p className="text-[8px] font-black text-slate-400 uppercase">Valid Till</p>
                          <p className="text-[10px] font-bold text-slate-700 uppercase">30 June 2026</p>
                       </div>
                       <div className="space-y-0.5 text-right">
                          <p className="text-[8px] font-black text-slate-400 uppercase">Visits Left</p>
                          <Badge variant="outline" className="text-primary font-black text-[9px] border-primary/20">05 Credits</Badge>
                       </div>
                    </div>
                 </div>
                 <Link href="/plans">
                   <Button variant="outline" className="w-full h-10 rounded-xl border-2 font-black uppercase text-[9px] tracking-widest text-primary border-primary/20 hover:bg-primary/5">
                      Upgrade Plan
                   </Button>
                 </Link>
              </Card>

              {/* Relationship Manager Widget */}
              <Card className="border-none shadow-lg rounded-[2rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                 <CardHeader className="bg-slate-50 p-6 border-b">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                       <UserCheck className="w-3.5 h-3.5 text-primary" /> Dedicated Expert
                    </h4>
                 </CardHeader>
                 <CardContent className="p-6 space-y-4">
                    <Link href="/agents/E-4421" className="flex items-center gap-4 group">
                       <div className="w-12 h-12 rounded-2xl overflow-hidden relative border shadow-sm shrink-0">
                          <Image src="https://picsum.photos/seed/expert/100/100" fill alt="RM" className="object-cover group-hover:scale-110 transition-transform" />
                       </div>
                       <div className="min-w-0">
                          <p className="font-black text-sm text-slate-900 truncate group-hover:text-primary transition-colors">Amit Singh</p>
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Senior RM • 5y Exp.</p>
                       </div>
                    </Link>
                    <div className="grid grid-cols-1 gap-2">
                       {!isExpertPhoneVisible ? (
                         <Button onClick={() => setIsExpertPhoneVisible(true)} variant="outline" size="sm" className="h-10 rounded-lg border-2 gap-2 text-[9px] font-black uppercase">
                            <Phone className="w-3 h-3" /> Reveal Contact
                         </Button>
                       ) : (
                         <Button variant="outline" size="sm" className="h-10 rounded-lg border-2 gap-2 text-[10px] font-black text-primary border-primary/20 bg-primary/5">
                            +91 98214 7721
                         </Button>
                       )}
                       <Link href={WHATSAPP_URL} target="_blank">
                         <Button variant="outline" size="sm" className="w-full h-10 rounded-lg border-2 gap-2 text-[9px] font-black uppercase text-emerald-600 border-emerald-100 hover:bg-emerald-50">
                            <MessageCircle className="w-3 h-3" /> Connect on WhatsApp
                         </Button>
                       </Link>
                    </div>
                 </CardContent>
              </Card>

              {/* Advisor Connect */}
              <Card className="border-none shadow-lg rounded-[2rem] bg-slate-900 text-white p-6 space-y-5">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Service Connect</h4>
                 <p className="text-xs font-light leading-relaxed">Need professional investment or legal advice for your next move?</p>
                 <Button 
                   onClick={() => setIsAdvisorOpen(true)}
                   className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 font-black uppercase text-[10px] tracking-widest shadow-xl"
                 >
                    Request Callback <ArrowRight className="w-3.5 h-3.5 ml-2" />
                 </Button>
              </Card>
            </>
          )}

          {/* AI Intelligence Card */}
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

        {/* MAIN DASHBOARD AREA */}
        <main className="lg:col-span-9 space-y-8">
           
           {/* KPI GRID */}
           <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-2">Property Activity Matrix</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {currentConfig.kpis.map((kpi, i) => (
                  <Card 
                    key={i} 
                    className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 group hover:shadow-md hover:ring-primary/20 transition-all cursor-pointer"
                    onClick={() => role === 'buyer' && openActivity(kpi.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                        <div className={cn("p-2 rounded-lg bg-slate-50 group-hover:bg-primary/5 transition-colors", kpi.color)}>
                          <kpi.icon className="w-4 h-4" />
                        </div>
                        <MoreVertical className="w-4 h-4 text-slate-300" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{kpi.label}</p>
                    <div className="flex items-baseline gap-2">
                       <p className="text-3xl font-black text-slate-900">{kpi.val}</p>
                       <span className="text-[8px] font-bold text-emerald-500 uppercase">+12%</span>
                    </div>
                    {(kpi as any).sub && (
                       <p className="text-[8px] font-bold text-slate-400 uppercase mt-1">{(kpi as any).sub}</p>
                    )}
                  </Card>
                ))}
              </div>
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
                              {MOCK_ACTIVITIES.viewed.slice(0, 2).map((p, i) => (
                                <Link href={`/property/${p.id}`} key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border group cursor-pointer hover:border-primary/20 transition-all">
                                   <div className="w-14 h-14 bg-slate-200 rounded-xl relative overflow-hidden shrink-0">
                                      <Image src={p.image} fill alt="P" className="object-cover" />
                                   </div>
                                   <div className="flex-1">
                                      <p className="font-black text-sm text-slate-900 group-hover:text-primary transition-colors">{p.title}</p>
                                      <p className="text-[10px] text-muted-foreground uppercase font-bold">{p.location} • {p.price}</p>
                                   </div>
                                   <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-all" />
                                </Link>
                              ))}
                           </div>
                           <button 
                            onClick={() => openActivity('viewed')}
                            className="w-full mt-6 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 rounded-xl h-12 text-center"
                           >
                              See all activity <ChevronRight className="w-4 h-4 ml-2 inline-block" />
                           </button>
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
                              <Link href="/insights" className="w-full">
                                <Button variant="outline" className="w-full h-12 rounded-xl border-2 font-bold gap-2">
                                   Explore Data Hub <TrendingUp className="w-4 h-4" />
                                </Button>
                              </Link>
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
                             <Button 
                                variant="outline" 
                                size="sm" 
                                className="flex-1 md:flex-none rounded-xl h-10 border-2 font-bold"
                                onClick={() => { setActiveTour(tour); setIsRescheduleOpen(true); }}
                             >
                                Reschedule
                             </Button>
                             <Button 
                                size="sm" 
                                className="flex-1 md:flex-none rounded-xl h-10 font-bold px-6 shadow-lg"
                                onClick={() => setIsCommLogOpen(true)}
                             >
                                Start Interaction
                             </Button>
                          </div>
                       </Card>
                     ))}
                  </TabsContent>
                  <TabsContent value="deals" className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {MOCK_DEALS.map((deal) => (
                          <Card key={deal.id} className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                             <div className="p-8 space-y-6">
                                <div className="flex justify-between items-start">
                                   <div className="space-y-1">
                                      <h4 className="text-2xl font-black text-slate-900">{deal.title}</h4>
                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deal ID: {deal.id}</p>
                                   </div>
                                   <Badge className="bg-primary/10 text-primary border-none font-black text-[10px] uppercase px-3 py-1">
                                      {deal.stage}
                                   </Badge>
                                </div>
                                
                                <div className="space-y-2">
                                   <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                                      <span>Closure Progress</span>
                                      <span>{deal.progress}%</span>
                                   </div>
                                   <Progress value={deal.progress} className="h-1.5" />
                                </div>

                                <div className="grid grid-cols-2 gap-6 py-6 border-y border-slate-50">
                                   <div>
                                      <p className="text-[9px] font-black uppercase text-slate-400 mb-1">Deal Value</p>
                                      <p className="text-xl font-black text-slate-900">{deal.value}</p>
                                   </div>
                                   <div className="text-right">
                                      <p className="text-[9px] font-black uppercase text-slate-400 mb-1">Assigned Agent</p>
                                      <p className="text-sm font-bold text-slate-700">{deal.agent}</p>
                                   </div>
                                </div>

                                <div className="flex gap-3">
                                   <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold border-2">View History</Button>
                                   <Button className="flex-1 rounded-xl h-12 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-primary/20">
                                      Continue Process <ArrowRight className="w-4 h-4 ml-2" />
                                   </Button>
                                </div>
                             </div>
                          </Card>
                        ))}
                     </div>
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
         <Link href="/search" className="flex-1">
            <Button className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
               {role === 'agent' ? 'Manage Leads' : role === 'tenant' ? 'Pay Rent' : 'Search Hub'}
            </Button>
         </Link>
         <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2">
            <Plus className="w-6 h-6" />
         </Button>
         <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2">
            <Bot className="w-6 h-6" />
         </Button>
      </div>

      {/* ACTIVITY DETAIL DRAWER */}
      <Sheet open={isActivityOpen} onOpenChange={setIsActivityOpen}>
        <SheetContent side="right" className="w-full sm:max-w-xl p-0 overflow-hidden border-none shadow-3xl bg-slate-50 flex flex-col">
          <div className="bg-slate-900 p-8 text-white relative shrink-0">
             <div className="absolute top-0 right-0 p-6 opacity-10"><History className="w-24 h-24 text-primary" /></div>
             <SheetHeader className="text-left">
                <Badge className="bg-primary/20 text-primary border-none w-fit mb-2 uppercase font-black text-[9px] tracking-widest">Audit Ledger</Badge>
                <SheetTitle className="text-3xl font-black tracking-tight capitalize text-white">{activityType} Properties</SheetTitle>
                <SheetDescription className="text-slate-400 font-medium">Historical timeline of your property lifecycle interactions.</SheetDescription>
             </SheetHeader>
          </div>
          
          <ScrollArea className="flex-1 p-8">
            <div className="space-y-10 pb-20">
               {currentActivityList.length > 0 ? (
                 <>
                   {/* GROUP BY DATE */}
                   {['Today', 'Yesterday', 'Last Week'].map(time => {
                     const items = currentActivityList.filter(i => i.date === time);
                     if (items.length === 0) return null;
                     return (
                       <div key={time} className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-2">{time}</h4>
                          <div className="grid grid-cols-1 gap-4">
                             {items.map(item => (
                               <Card key={item.id} className="p-4 border-none shadow-sm hover:shadow-md transition-all group cursor-pointer bg-white">
                                  <Link href={`/property/${item.id}`} onClick={() => setIsActivityOpen(false)} className="flex gap-4">
                                     <div className="w-16 h-16 rounded-2xl bg-slate-100 relative overflow-hidden shrink-0 border">
                                        <Image src={item.image} fill alt="P" className="object-cover group-hover:scale-110 transition-transform" />
                                     </div>
                                     <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                           <h5 className="font-black text-sm text-slate-900 truncate group-hover:text-primary transition-colors">{item.title}</h5>
                                           <Badge variant="outline" className="text-[8px] font-black uppercase border-slate-100 text-slate-400">{item.type}</Badge>
                                        </div>
                                        <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-1 mt-0.5">
                                           <MapPin className="w-3 h-3" /> {item.location}, {item.city}
                                        </p>
                                        <div className="flex items-center justify-between mt-2">
                                           <span className="text-xs font-black text-primary">₹ {item.price}</span>
                                           <div className="flex items-center text-[9px] font-black uppercase tracking-widest text-primary hover:bg-primary/5">
                                               Revisit <ArrowRight className="w-3 h-3 ml-1" />
                                           </div>
                                        </div>
                                     </div>
                                  </Link>
                               </Card>
                             ))}
                          </div>
                       </div>
                     );
                   })}
                 </>
               ) : (
                 <div className="py-20 text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
                       <History className="w-8 h-8" />
                    </div>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">No interactions logged for this category.</p>
                 </div>
               )}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* ADVISOR CONNECT DIALOG */}
      <Dialog open={isAdvisorOpen} onOpenChange={setIsAdvisorOpen}>
        <DialogContent className="max-w-md sm:max-w-lg rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col">
           <div className="bg-slate-900 p-8 text-white text-center relative shrink-0">
              <DialogClose className="absolute right-6 top-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
                 <X className="w-4 h-4" />
              </DialogClose>
              <div className="absolute top-0 right-0 p-6 opacity-10"><Sparkles className="w-16 h-16 text-primary" /></div>
              <DialogHeader>
                 <DialogTitle className="text-2xl font-black tracking-tight">Request Expert Callback</DialogTitle>
                 <DialogDescription className="text-slate-400">Speak with a verified PropNavX senior advisor.</DialogDescription>
              </DialogHeader>
           </div>
           
           <ScrollArea className="flex-1">
             <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</Label>
                      <Input placeholder="Enter Name" defaultValue="Rahul Sharma" className="h-11 rounded-xl border-slate-200" />
                   </div>
                   <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mobile Number</Label>
                      <Input placeholder="XXXXX XXXXX" defaultValue="+91 98214 7721" className="h-11 rounded-xl border-slate-200" />
                   </div>
                </div>
                <div className="space-y-2">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email ID</Label>
                   <Input type="email" placeholder="rahul@example.com" className="h-11 rounded-xl border-slate-200" />
                </div>
                <div className="space-y-4">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Service Category</Label>
                   <div className="grid grid-cols-1 gap-2">
                      {['Investment Advice', 'Site Visit Assistance', 'Home Loan Support'].map(type => (
                        <button 
                          key={type}
                          onClick={() => setAdvisorType(type)}
                          className={cn(
                            "w-full h-12 rounded-xl border-2 flex items-center px-4 gap-3 transition-all",
                            advisorNeed === type ? "border-primary bg-primary/5 text-primary shadow-sm" : "border-slate-100 text-slate-500 hover:bg-slate-50"
                          )}
                        >
                           <div className={cn("w-4 h-4 rounded-full border-2 flex items-center justify-center", advisorNeed === type ? "border-primary" : "border-slate-300")}>
                              {advisorNeed === type && <div className="w-2 h-2 rounded-full bg-primary" />}
                           </div>
                           <span className="text-xs font-bold uppercase">{type}</span>
                        </button>
                      ))}
                   </div>
                </div>
                <div className="space-y-2">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Brief Requirement</Label>
                   <Textarea placeholder="Tell us more to match you with the right expert..." className="rounded-xl min-h-[100px] border-slate-200" />
                </div>
                <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                   <Checkbox id="adv-consent" />
                   <Label htmlFor="adv-consent" className="text-[10px] font-medium leading-tight text-slate-500 cursor-pointer">I agree to be contacted by an advisor regarding my request.</Label>
                </div>
             </div>
           </ScrollArea>

           <div className="p-8 bg-slate-50 border-t shrink-0">
             <div className="flex gap-4">
                <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs tracking-widest text-slate-400 hover:text-slate-600">Cancel</Button>
                </DialogClose>
                <Button 
                  onClick={() => {
                    setIsAdvisorOpen(false);
                    toast({ title: "Callback Logged", description: "Our advisor will reach out within 24 hours." });
                  }}
                  className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/30 transition-all hover:scale-[1.01]"
                >
                   Request Callback <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
             </div>
           </div>
        </DialogContent>
      </Dialog>

      {/* RESCHEDULE TOUR DIALOG */}
      <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
         <DialogContent className="max-w-md rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col">
            <div className="bg-primary p-8 text-white text-center shrink-0 relative">
               <DialogClose className="absolute right-6 top-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
                  <X className="w-4 h-4" />
               </DialogClose>
               <DialogHeader>
                  <DialogTitle className="text-2xl font-black">Reschedule Visit</DialogTitle>
                  <DialogDescription className="text-white/70">Proposed new timing for {activeTour?.property}</DialogDescription>
               </DialogHeader>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-8 space-y-6">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400">New Date</Label>
                       <Input type="date" className="rounded-xl h-12 border-slate-200" />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400">New Slot</Label>
                       <Select defaultValue="morning">
                          <SelectTrigger className="h-12 rounded-xl border-slate-200">
                             <SelectValue />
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
                    <Label className="text-[10px] font-black uppercase text-slate-400">Reason for Rescheduling</Label>
                    <Textarea placeholder="Add remarks..." className="rounded-xl min-h-[80px] border-slate-200" />
                 </div>
              </div>
            </ScrollArea>
            <div className="p-8 bg-slate-50 border-t shrink-0">
               <div className="flex gap-4">
                  <DialogClose asChild>
                    <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs tracking-widest text-slate-400">Cancel</Button>
                  </DialogClose>
                  <Button className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl" onClick={() => {
                    setIsRescheduleOpen(false);
                    toast({ title: "Tour Rescheduled", description: "The agent will confirm the new slot shortly." });
                  }}>
                     Propose New Timing
                  </Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>

      {/* COMMUNICATION LOG DIALOG */}
      <Dialog open={isCommLogOpen} onOpenChange={setIsCommLogOpen}>
         <DialogContent className="max-w-xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl h-[600px] flex flex-col">
            <div className="bg-slate-900 p-8 text-white shrink-0 relative">
               <DialogClose className="absolute right-6 top-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
                  <X className="w-4 h-4" />
               </DialogClose>
               <DialogHeader>
                  <div className="flex items-center gap-3 mb-2">
                     <MessageCircle className="w-6 h-6 text-primary" />
                     <DialogTitle className="text-2xl font-black uppercase tracking-tight">Communication Log</DialogTitle>
                  </div>
                  <DialogDescription className="text-slate-400">Live interaction ledger for your ongoing tour lifecycle.</DialogDescription>
               </DialogHeader>
            </div>
            <ScrollArea className="flex-1 p-8 bg-slate-50">
               <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                     <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black text-[10px] shrink-0">A</div>
                     <div className="p-4 bg-white rounded-2xl rounded-tl-none border shadow-sm space-y-1">
                        <p className="text-[9px] font-black uppercase text-slate-400">Agent: Amit Singh • 2 days ago</p>
                        <p className="text-sm text-slate-700">"Shared floor plan and price breakdown via WhatsApp. Awaiting review."</p>
                     </div>
                  </div>
                  <div className="flex gap-4 items-start flex-row-reverse">
                     <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-[10px] shrink-0">R</div>
                     <div className="p-4 bg-primary text-white rounded-2xl rounded-tr-none shadow-md space-y-1">
                        <p className="text-[9px] font-black uppercase text-white/60">You • Today</p>
                        <p className="text-sm">"Please share the OC/CC certificates for tower B."</p>
                     </div>
                  </div>
               </div>
            </ScrollArea>
            <div className="p-6 bg-white border-t space-y-4 shrink-0">
               <Textarea placeholder="Add a new remark to the audit trail..." className="rounded-xl border-slate-100 bg-slate-50 min-h-[60px]" />
               <Button className="w-full h-12 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2">
                  Post Remark <ArrowRight className="w-4 h-4" />
               </Button>
            </div>
         </DialogContent>
      </Dialog>

    </div>
  );
}
