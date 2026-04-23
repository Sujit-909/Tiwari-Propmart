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
  Loader2,
  ShieldAlert,
  ShieldX,
  AlertTriangle,
  Fingerprint,
  Ban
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

type DashboardRole = 'buyer' | 'agent' | 'tenant' | 'admin';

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

const ADMIN_RISK_ZONES = [
  { sector: 'Sector 62, Noida', level: 'High', reason: 'Abnormal spam traffic detected from 3 IPs.', trend: 'Increasing' },
  { sector: 'Bandra West, Mumbai', level: 'Low', reason: '98% verified transaction rate.', trend: 'Stable' },
  { sector: 'Indiranagar, Bangalore', level: 'Medium', reason: 'High duplicate listing signal in plots.', trend: 'Decreasing' }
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
    },
    admin: {
      label: "Admin Command",
      kpis: [
        { id: 'total-leads', label: "System Leads", val: "1,240", icon: Users, color: "text-blue-600", sub: "Free: 840 | Plan: 400" },
        { id: 'fake-identified', label: "Fake Flagged", val: "84", icon: ShieldX, color: "text-red-600", sub: "Resolved: 72" },
        { id: 'blocked', label: "Blocked Users", val: "12", icon: Ban, color: "text-slate-900", sub: "Last: 2h ago" },
        { id: 'risk-zones', label: "High Risk Zones", val: "05", icon: AlertTriangle, color: "text-amber-600", sub: "Audit Active" }
      ],
      aiInsight: "Heuristic analysis indicates a 14% increase in suspicious listings in Noida Extension. Triggering automated KYC re-verification for all posts in this sector."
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
                {(['buyer', 'agent', 'tenant', 'admin'] as DashboardRole[]).map((r) => (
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
            Welcome back, <span className="text-primary">{role === 'admin' ? 'Super Admin' : 'Rahul'}</span>
          </h1>
          <p className="text-muted-foreground font-medium text-lg">
            {role === 'admin' ? 'Ecosystem integrity and lead oversight command center.' : 'Manage your property ecosystem journey from a single unified portal.'}
          </p>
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
                       <SheetDescription className="text-slate-400">Chronological ledger of platform interactions.</SheetDescription>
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
                <Plus className="w-4 h-4" /> {role === 'admin' ? 'Generate Report' : role === 'agent' ? 'Post Property' : role === 'tenant' ? 'New Request' : 'Find Property'}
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
                      <Image src={role === 'admin' ? "https://picsum.photos/seed/admin/200/200" : "https://picsum.photos/seed/rahul/200/200"} fill alt="User" className="object-cover" />
                   </div>
                   <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-xl border-4 border-white flex items-center justify-center text-white shadow-lg">
                      {role === 'admin' ? <ShieldCheck className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                   </div>
                </div>
                <div className="space-y-1">
                   <h3 className="text-xl font-black text-slate-900">{role === 'admin' ? 'Master Admin' : 'Rahul Sharma'}</h3>
                   <div className="flex flex-col items-center gap-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Verified {role}</p>
                      <Badge className="bg-primary text-white border-none font-black text-[7px] uppercase px-2 py-0.5">{role === 'admin' ? 'System Access' : 'Premium Plan'}</Badge>
                   </div>
                </div>
                <div className="pt-4 border-t space-y-1">
                   <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400 px-1">
                      <span>{role === 'admin' ? 'System Health' : 'Trust Score'}</span>
                      <span>{role === 'admin' ? '100%' : '85%'}</span>
                   </div>
                   <Progress value={role === 'admin' ? 100 : 85} className="h-1.5" />
                </div>
             </div>
          </Card>

          {/* Role Specific Sidebar Content */}
          {role === 'buyer' && (
            <>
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
                    </div>
                 </div>
              </Card>
            </>
          )}

          {role === 'admin' && (
            <Card className="border-none shadow-lg rounded-[2rem] bg-slate-900 text-white p-6 space-y-5">
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Admin Quick Actions</h4>
               <div className="space-y-2">
                  <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                     <ShieldCheck className="w-4 h-4 text-emerald-500" /> Verify Pending Posts
                  </Button>
                  <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                     <Users className="w-4 h-4 text-blue-500" /> Audit Agents
                  </Button>
                  <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 text-white hover:bg-white/5 font-bold text-[10px] uppercase tracking-widest justify-start gap-3">
                     <Ban className="w-4 h-4 text-red-500" /> User Blacklist
                  </Button>
               </div>
            </Card>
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
                   {role === 'admin' ? 'View Threat Model' : 'Get Detailed Analysis'}
                </Button>
             </div>
          </Card>
        </aside>

        {/* MAIN DASHBOARD AREA */}
        <main className="lg:col-span-9 space-y-8">
           
           {/* KPI GRID */}
           <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-2">
                 {role === 'admin' ? 'Ecosystem Integrity Matrix' : 'Property Activity Matrix'}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {currentConfig.kpis.map((kpi, i) => (
                  <Card 
                    key={i} 
                    className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 group hover:shadow-md hover:ring-primary/20 transition-all cursor-pointer"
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
                    </div>
                    {(kpi as any).sub && (
                       <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">{(kpi as any).sub}</p>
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
                    </>
                  )}
                  {role === 'admin' && (
                    <>
                      <TabsTrigger value="overview" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Fingerprint className="w-3.5 h-3.5" /> Lead Oversight
                      </TabsTrigger>
                      <TabsTrigger value="risks" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <AlertTriangle className="w-3.5 h-3.5" /> Risk Assessment
                      </TabsTrigger>
                      <TabsTrigger value="services" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                        <Zap className="w-3.5 h-3.5" /> Service Audit
                      </TabsTrigger>
                    </>
                  )}
                  {role === 'agent' && (
                    <TabsTrigger value="overview" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Users className="w-3.5 h-3.5" /> Lead Pipeline
                    </TabsTrigger>
                  )}
                  {role === 'tenant' && (
                    <TabsTrigger value="overview" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Home className="w-3.5 h-3.5" /> Rental Hub
                    </TabsTrigger>
                  )}
                </TabsList>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>

              {/* ADMIN CONTENT */}
              {role === 'admin' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <TabsContent value="overview" className="space-y-6">
                     <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                        <CardHeader className="bg-slate-50/50 p-10 border-b">
                           <div className="flex justify-between items-center">
                              <div>
                                 <CardTitle className="text-2xl font-black uppercase tracking-tight">System Lead Ledger</CardTitle>
                                 <CardDescription className="text-xs font-medium uppercase tracking-widest mt-1">Free vs Service Integrated Tracking</CardDescription>
                              </div>
                              <div className="flex gap-2">
                                 <Badge className="bg-blue-50 text-blue-700 border-none px-4 py-1.5 rounded-lg text-[9px] font-black uppercase">Free: 840</Badge>
                                 <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-1.5 rounded-lg text-[9px] font-black uppercase">Plan: 400</Badge>
                              </div>
                           </div>
                        </CardHeader>
                        <div className="p-0">
                           <table className="w-full">
                              <thead className="bg-slate-50 border-b">
                                 <tr>
                                    <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">User / Source</th>
                                    <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Lead Category</th>
                                    <th className="px-10 py-5 text-left text-[10px] font-black uppercase text-slate-400">Integrity Status</th>
                                    <th className="px-10 py-5 text-right text-[10px] font-black uppercase text-slate-400">Action</th>
                                 </tr>
                              </thead>
                              <tbody className="divide-y">
                                 {[
                                   { name: "Anil Kapoor", source: "Free", cat: "Site Visit", status: "Verified", time: "10m ago", risk: 'Low' },
                                   { name: "Unknown User", source: "Free", cat: "Price Quote", status: "Suspect", time: "2h ago", risk: 'High' },
                                   { name: "Vikram J.", source: "Premium Plan", cat: "Home Loan", status: "Verified", time: "Yesterday", risk: 'Low' },
                                   { name: "Spam Signal #9", source: "Free", cat: "Bulk Inquiry", status: "Blocked", time: "4h ago", risk: 'High' }
                                 ].map((lead, i) => (
                                   <tr key={i} className="hover:bg-slate-50 transition-colors">
                                      <td className="px-10 py-6">
                                         <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-black text-xs text-primary">{lead.name.charAt(0)}</div>
                                            <div>
                                               <p className="font-black text-sm text-slate-900">{lead.name}</p>
                                               <p className="text-[9px] text-slate-400 uppercase font-bold">{lead.time} • Source: {lead.source}</p>
                                            </div>
                                         </div>
                                      </td>
                                      <td className="px-10 py-6">
                                         <Badge variant="outline" className="border-slate-200 text-slate-600 text-[9px] font-bold uppercase">{lead.cat}</Badge>
                                      </td>
                                      <td className="px-10 py-6">
                                         <Badge className={cn(
                                           "border-none text-[8px] font-black uppercase px-2",
                                           lead.status === 'Verified' ? 'bg-emerald-50 text-emerald-700' : lead.status === 'Suspect' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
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

                  <TabsContent value="risks" className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="p-10 border-none shadow-xl rounded-[2.5rem] bg-white">
                           <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">Location Threat Model</h4>
                           <div className="space-y-6">
                              {ADMIN_RISK_ZONES.map((zone, i) => (
                                <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                                   <div className="flex justify-between items-start">
                                      <div className="space-y-1">
                                         <h5 className="font-black text-slate-900">{zone.sector}</h5>
                                         <p className="text-[10px] text-slate-500 font-bold uppercase">Signal: {zone.reason}</p>
                                      </div>
                                      <Badge className={cn(
                                        "border-none text-[8px] font-black uppercase px-3",
                                        zone.level === 'High' ? 'bg-red-500 text-white' : zone.level === 'Medium' ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'
                                      )}>{zone.level} Risk</Badge>
                                   </div>
                                   <div className="flex justify-between items-center pt-3 border-t">
                                      <span className="text-[9px] font-black text-slate-400 uppercase">Threat Trend</span>
                                      <span className="text-xs font-black text-slate-900">{zone.trend}</span>
                                   </div>
                                </div>
                              ))}
                           </div>
                        </Card>

                        <Card className="p-10 border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden">
                           <div className="absolute top-0 right-0 p-8 opacity-10"><ShieldAlert className="w-40 h-40" /></div>
                           <div className="relative z-10 space-y-8">
                              <div className="space-y-2">
                                 <Badge className="bg-primary text-white border-none font-black text-[9px] uppercase px-3">Protocol Update</Badge>
                                 <h4 className="text-2xl font-black">Fraud Prevention Algorithm</h4>
                              </div>
                              <p className="text-slate-400 font-light leading-relaxed">
                                 The system has successfully blocked 12 bot-driven bulk inquiries in the last 24 hours. Behavioral matching is currently at 99.8% precision.
                              </p>
                              <div className="space-y-4">
                                 <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                                    <span>Sync Efficiency</span>
                                    <span>99.8%</span>
                                 </div>
                                 <Progress value={99.8} className="h-1 bg-white/10" />
                              </div>
                              <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-black uppercase text-[10px] tracking-widest shadow-xl">Update Threat DB</Button>
                           </div>
                        </Card>
                     </div>
                  </TabsContent>
                </div>
              )}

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
                              See all activity <ChevronRight className="w-4 h-4 ml-2" />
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
                </div>
              )}
           </Tabs>
        </main>
      </div>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t p-4 flex gap-3 shadow-2xl">
         <Link href="/search" className="flex-1">
            <Button className="w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
               {role === 'admin' ? 'Reports' : role === 'agent' ? 'Manage Leads' : role === 'tenant' ? 'Pay Rent' : 'Search Hub'}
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
    </div>
  );
}
