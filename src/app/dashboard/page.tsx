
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
  Ban,
  TrendingDown,
  Download,
  MessageSquare,
  Repeat,
  Circle,
  Pencil,
  Trash2,
  CalendarCheck,
  BarChart3,
  Layers,
  PieChart as PieIcon,
  Flag,
  UserX,
  ShieldQuestion,
  Activity,
  UserMinus,
  ExternalLink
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Cell, Pie } from 'recharts';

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
  status?: string;
  notes?: string;
  filters?: string[];
  lastMsg?: string;
}

const MOCK_ACTIVITIES: Record<string, ActivityItem[]> = {
  viewed: [
    { id: '1', title: 'Oberoi Sky City', location: 'Borivali East', city: 'Mumbai', price: '3.2 Cr', date: 'Today', image: 'https://picsum.photos/seed/view1/200/200', type: 'Apartment' },
    { id: '2', title: 'Lodha Park', location: 'Worli', city: 'Mumbai', price: '12.5 Cr', date: 'Today', image: 'https://picsum.photos/seed/view2/200/200', type: 'Apartment' },
    { id: '3', title: 'Godrej Urban Park', location: 'Chandivali', city: 'Mumbai', price: '1.8 Cr', date: 'Yesterday', image: 'https://picsum.photos/seed/view3/200/200', type: 'Apartment' },
    { id: '4', title: 'Prestige Ferns', location: 'HSR Layout', city: 'Bangalore', price: '2.5 Cr', date: 'Last Week', image: 'https://picsum.photos/seed/view4/200/200', type: 'Apartment' },
  ],
  shortlisted: [
    { id: 's1', title: 'Piramal Aranya', location: 'Byculla', city: 'Mumbai', price: '5.8 Cr', date: 'Today', image: 'https://picsum.photos/seed/s1/200/200', type: 'Apartment', notes: 'Top floor has exceptional view of Mazgaon.' },
    { id: 's2', title: 'Sobha Dream Acres', location: 'Panathur', city: 'Bangalore', price: '1.2 Cr', date: 'Yesterday', image: 'https://picsum.photos/seed/s2/200/200', type: 'Apartment', notes: 'Check for OC certificate status.' },
  ],
  contacted: [
    { id: 'c1', title: 'Skyline Cyber City', location: 'Noida 62', city: 'Noida', price: '85 L', date: 'Today', image: 'https://picsum.photos/seed/c1/200/200', type: 'Apartment', status: 'Responded', lastMsg: 'Shared floor plan via WhatsApp.' },
    { id: 'c2', title: 'Lodha Park', location: 'Worli', city: 'Mumbai', price: '12.5 Cr', date: 'Oct 25', image: 'https://picsum.photos/seed/c2/200/200', type: 'Apartment', status: 'Pending', lastMsg: 'Awaiting call back from agent.' },
  ],
  searched: [
    { id: 'sr1', title: '3BHK Apartments in Bandra', location: 'Bandra West', city: 'Mumbai', price: '₹ 5Cr - 10Cr', date: 'Today', image: '', type: 'Search Query', filters: ['3 BHK', 'Verified', 'Parking'] },
    { id: 'sr2', title: 'Villas in Whitefield', location: 'Whitefield', city: 'Bangalore', price: '₹ 3Cr+', date: 'Yesterday', image: '', type: 'Search Query', filters: ['Villa', 'Ready to Move'] },
  ]
};

const MOCK_DEALS = [
  { id: 'D-882', title: 'Piramal Aranya', value: '₹ 5.8 Cr', stage: 'Negotiation', progress: 40, agent: 'Siddharth M.' },
  { id: 'D-915', title: 'Oberoi Sky City', value: '₹ 3.2 Cr', stage: 'Token Paid', progress: 60, agent: 'Amit Singh' },
  { id: 'D-771', title: 'Lodha World View', value: '₹ 12.5 Cr', stage: 'Agreement', progress: 85, agent: 'Siddharth M.' }
];

const MOCK_TOURS = [
  { id: 'T-102', property: 'Piramal Aranya', date: 'OCT 28, 2024', time: '11:00 AM', status: 'CONFIRMED' },
  { id: 'T-101', property: 'Godrej Urban Park', date: 'NOV 02, 2024', time: '04:30 PM', status: 'PENDING' }
];

const MOCK_LEADS = [
  { id: 'l1', prospect: 'Anil K.', initial: 'A', time: '10M AGO', interest: 'SKYLINE TOWER A', status: 'NEW' },
  { id: 'l2', prospect: 'Megha S.', initial: 'M', time: '2H AGO', interest: 'CYBER CITY PHASE 2', status: 'CONTACTED' },
  { id: 'l3', prospect: 'Vikram J.', initial: 'V', time: 'YESTERDAY', interest: 'VILLA ROYALE', status: 'CONVERTED' },
];

const MOCK_LISTINGS = [
  { id: 'P-101', title: 'Skyline Residency', location: 'Borivali', price: '1.25 Cr', status: 'Active', views: 1240, shortlisted: 85, enquiries: 12, image: 'https://picsum.photos/seed/lst1/200/200' },
  { id: 'P-102', title: 'Lakeside Penthouse', location: 'Worli', price: '8.5 Cr', status: 'Under Review', views: 850, shortlisted: 42, enquiries: 5, image: 'https://picsum.photos/seed/lst2/200/200' },
  { id: 'P-103', title: 'Cyber City Hub', location: 'Noida', price: '45 L', status: 'Sold', views: 3200, shortlisted: 156, enquiries: 48, image: 'https://picsum.photos/seed/lst3/200/200' },
];

const MOCK_SCHEDULE = [
  { id: 'EV-101', type: 'Site Visit', buyer: 'Anil K.', property: 'Skyline Residency', time: 'Today, 02:30 PM', status: 'Scheduled', notes: 'First-time visitor, very interested in top floor.' },
  { id: 'EV-102', type: 'Call', buyer: 'Megha S.', property: 'Lakeside Penthouse', time: 'Tomorrow, 11:00 AM', status: 'Scheduled', notes: 'Discuss pricing and stamp duty breakdown.' },
  { id: 'EV-103', type: 'Follow-up', buyer: 'Vikram J.', property: 'Cyber City Hub', time: 'Yesterday', status: 'Completed', notes: 'Finalized token amount.' },
];

const ACTIVITY_LOG = [
  { date: 'Today', action: 'Contacted Agent', property: 'Lodha Park' },
  { date: 'Today', action: 'Viewed Property', property: 'Oberoi Sky City' },
  { date: 'Yesterday', action: 'Scheduled Tour', property: 'Godrej Urban Park' },
  { date: 'Oct 25', action: 'Shortlisted', property: 'Piramal Aranya' }
];

const TENANT_VISITS = [
  { id: 'v1', property: 'HSR Layout Studio', time: 'TOMORROW, 10:30 AM', status: 'CONFIRMED' },
  { id: 'v2', property: 'Koramangala Flat', time: 'FRIDAY, 02:00 PM', status: 'REQUESTED' }
];

const TENANT_SERVICE_REQUESTS = [
  { id: 'SR-8812', service: 'AC Maintenance', vendor: 'Rapid AC Care', date: 'Oct 26, 2024', status: 'In Progress' },
  { id: 'SR-7421', service: 'Leaky Faucet', vendor: 'PlumbFast Experts', date: 'Oct 15, 2024', status: 'Resolved' }
];

// --- ADMIN SPECIFIC MOCK DATA ---
const ADMIN_LEAD_TRENDS = [
  { day: 'Mon', leads: 45 },
  { day: 'Tue', leads: 52 },
  { day: 'Wed', leads: 48 },
  { day: 'Thu', leads: 70 },
  { day: 'Fri', leads: 65 },
  { day: 'Sat', leads: 90 },
  { day: 'Sun', leads: 110 },
];

const ADMIN_SOURCE_DATA = [
  { name: 'Website', value: 450, color: '#2563eb' },
  { name: 'WhatsApp', value: 380, color: '#10b981' },
  { name: 'Direct Call', value: 210, color: '#f59e0b' },
  { name: 'Campaign', value: 200, color: '#8b5cf6' },
];

const ADMIN_FAKE_LOGS = [
  { id: 'F-102', user: 'Rajesh K.', mobile: '+91 98XXX 221XX', reason: 'High Frequency Requests', score: 92, status: 'Flagged' },
  { id: 'F-105', user: 'Unknown User', mobile: '+91 77XXX 881XX', reason: 'Duplicate ID detected', score: 85, status: 'Review' },
  { id: 'F-110', user: 'Prop Agent X', mobile: '+91 91XXX 001XX', reason: 'Fake Listing Pattern', score: 98, status: 'High Risk' },
];

const ADMIN_BLOCKED_LIST = [
  { name: 'Amit V.', mobile: '+91 98214 77211', reason: 'Policy Violation - Multiple Fakes', date: '24 Oct 2024', type: 'Permanent' },
  { name: 'Suresh M.', mobile: '+91 98311 00212', reason: 'Spamming Agent Network', date: '20 Oct 2024', type: 'Temporary' },
  { name: 'John Doe', mobile: '+1 202 XXX XXXX', reason: 'Invalid Payment Data', date: '15 Oct 2024', type: 'Permanent' },
];

const ADMIN_RISK_ZONES = [
  { area: 'Dharavi Slum Cluster', city: 'Mumbai', incidents: 14, status: 'High', audit: 'Active' },
  { area: 'Illegal Colony B', city: 'Noida', incidents: 8, status: 'Medium', audit: 'Scheduled' },
  { area: 'Disputed Zone C', city: 'Gurgaon', incidents: 12, status: 'High', audit: 'Active' },
];

export default function DashboardPage() {
  const [role, setRole] = useState<DashboardRole>('buyer');
  const [activeTab, setActiveTab] = useState('deals');
  const [agentSubTab, setAgentSubTab] = useState('pipeline');
  const [tenantSubTab, setTenantSubTab] = useState('rental-search');
  
  // Lead Capture State
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [leadAction, setLeadAction] = useState<LeadActionType>('visit');
  const [activeLeadProperty, setActiveLeadProperty] = useState({ id: '', name: '' });

  // Activity Sheet State
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [activityType, setActivityType] = useState<'searched' | 'viewed' | 'shortlisted' | 'contacted'>('viewed');
  
  // Admin Insight Modal State
  const [activeAdminMetric, setActiveAdminMetric] = useState<string | null>(null);
  const [isAdminInsightOpen, setIsAdminInsightOpen] = useState(false);

  // Advisor Connect State
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [advisorNeed, setAdvisorType] = useState('Investment Advice');

  // Expert State
  const [isExpertPhoneVisible, setIsExpertPhoneVisible] = useState(false);

  // Communication Log State
  const [isCommLogOpen, setIsCommLogOpen] = useState(false);
  const [activeCommProperty, setActiveCommProperty] = useState('');

  // Reschedule Visit State
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [activeRescheduleProperty, setActiveRescheduleProperty] = useState('');

  const openActivity = (type: any) => {
    if (role === 'admin') {
      setActiveAdminMetric(type);
      setIsAdminInsightOpen(true);
      return;
    }
    setActivityType(type);
    setIsActivityOpen(true);
  };

  const openLeadAction = (type: LeadActionType, name: string, id: string) => {
    setLeadAction(type);
    setActiveLeadProperty({ id, name });
    setIsLeadCaptureOpen(true);
  };

  const currentActivityList = useMemo(() => {
    return MOCK_ACTIVITIES[activityType] || [];
  }, [activityType]);

  const ROLE_CONFIG = {
    buyer: {
      label: "Buyer Dashboard",
      kpis: [
        { id: 'searched', label: "Searched", v: "15", icon: Search, color: "text-blue-600", sub: "LAST: TODAY", growth: "+12%" },
        { id: 'viewed', label: "Viewed", v: "24", icon: Eye, color: "text-purple-600", sub: "LAST: 2H AGO", growth: "+12%" },
        { id: 'shortlisted', label: "Shortlisted", v: "12", icon: Star, color: "text-amber-500", sub: "LAST: YESTERDAY", growth: "+12%" },
        { id: 'contacted', label: "Contacted", v: "08", icon: Phone, color: "text-emerald-600", sub: "LAST: 3 DAYS AGO", growth: "+12%" }
      ]
    },
    agent: {
      label: "Agent Command",
      kpis: [
        { id: 'total-listed', label: "Total Listed", v: "24", icon: Building2, color: "text-blue-600", sub: "LAST 30D", growth: "+5%" },
        { id: 'active-listings', label: "Active Listings", v: "18", icon: Zap, color: "text-emerald-600", sub: "LIVE NOW", growth: "0%" },
        { id: 'enquiries', label: "Buyer Enquiries", v: "142", icon: Users, color: "text-primary", sub: "LAST 24H", growth: "+12%" },
        { id: 'scheduled', label: "Scheduled Visits", v: "08", icon: Clock, color: "text-amber-600", sub: "THIS WEEK", growth: "+8%" }
      ]
    },
    tenant: {
      label: "Tenant Hub",
      kpis: [
        { id: 'saved', label: "SAVED", v: "05", icon: Star, color: "text-blue-600", growth: "+12%" },
        { id: 'requests', label: "REQUESTS", v: "02", icon: Wrench, color: "text-amber-600", growth: "+12%" },
        { id: 'visits', label: "VISITS", v: "03", icon: MapPin, color: "text-emerald-600", growth: "+12%" },
        { id: 'agreements', label: "AGREEMENTS", v: "01", icon: FileText, color: "text-primary", growth: "+12%" }
      ]
    },
    admin: {
      label: "Admin Command",
      kpis: [
        { id: 'total-leads', label: "System Leads", v: "1,240", icon: Users, color: "text-blue-600", sub: "Free: 840 | Plan: 400" },
        { id: 'fake-identified', label: "Fake Flagged", v: "84", icon: ShieldX, color: "text-red-600", sub: "Resolved: 72" },
        { id: 'blocked', label: "Blocked Users", v: "12", icon: Ban, color: "text-slate-900", sub: "Last: 2h ago" },
        { id: 'risk-zones', label: "High Risk Zones", v: "05", icon: AlertTriangle, color: "text-amber-600", sub: "Audit Active" }
      ]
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
                    onClick={() => { setRole(r); setActiveTab('deals'); }}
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
           <Link href="/post">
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
                      <ShieldCheck className="w-4 h-4" />
                   </div>
                </div>
                <div className="space-y-1">
                   <h3 className="text-xl font-black text-slate-900">{role === 'admin' ? 'Master Admin' : 'Rahul Sharma'}</h3>
                   <div className="flex flex-col items-center gap-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                         {role === 'tenant' ? 'Verified Tenant' : role === 'agent' ? 'Expert Agent' : 'Verified Buyer'}
                      </p>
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
          {(role === 'buyer' || role === 'tenant' || role === 'agent') && (
            <>
              {/* Plan Card */}
              <Card className="border-none shadow-lg rounded-[2rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                 <div className="flex justify-between items-center">
                    <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400">Your Plan</h4>
                    <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase px-2">Active</Badge>
                 </div>
                 <div className="space-y-4">
                    <p className="text-xl font-black text-slate-900 leading-tight">Premium Ecosystem Access</p>
                    <div className="flex justify-between items-end">
                       <div className="space-y-0.5">
                          <p className="text-[8px] font-black text-slate-400 uppercase">Valid Till</p>
                          <p className="text-[10px] font-bold text-slate-700">30 June 2026</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[8px] font-black text-slate-400 uppercase">Visits Left</p>
                          <Badge variant="outline" className="text-primary font-black border-primary/20 text-[10px]">05 Credits</Badge>
                       </div>
                    </div>
                    <Button variant="outline" className="w-full h-11 rounded-xl border-2 font-black uppercase text-[9px] tracking-widest hover:bg-primary/5">Upgrade Plan</Button>
                 </div>
              </Card>

              {/* Dedicated Expert */}
              <Card className="border-none shadow-lg rounded-[2rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                 <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" /> Dedicated Expert
                 </h4>
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden relative border shadow-sm">
                       <Image src="https://picsum.photos/seed/amit/200/200" fill alt="Expert" className="object-cover" />
                    </div>
                    <div className="space-y-0.5">
                       <p className="font-black text-sm text-slate-900">Amit Singh</p>
                       <p className="text-[10px] font-bold text-slate-400 uppercase">Senior RM • 5Y Exp.</p>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <button 
                      onClick={() => setIsExpertPhoneVisible(!isExpertPhoneVisible)}
                      className="w-full h-10 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 font-black uppercase text-[9px] tracking-widest border border-slate-100 gap-2 flex items-center justify-center transition-all"
                    >
                       <Phone className="w-3.5 h-3.5" /> {isExpertPhoneVisible ? "+91 98214 77XXX" : "Reveal Contact"}
                    </button>
                    <Button variant="outline" className="w-full h-10 rounded-xl border-2 border-emerald-100 text-emerald-600 hover:bg-emerald-50 font-black uppercase text-[9px] tracking-widest gap-2">
                       <MessageCircle className="w-3.5 h-3.5" /> Connect on WhatsApp
                    </Button>
                 </div>
              </Card>

              {/* 🧠 AI Intelligence Card */}
              <Card className="border-none shadow-2xl rounded-[2.5rem] bg-primary text-white p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                  <Bot className="w-32 h-32" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">AI Intelligence</h4>
                  </div>
                  
                  <p className="text-lg font-medium leading-relaxed italic">
                    {role === 'tenant' 
                      ? "\"Your agreement for 'Lodha Belmondo' expires in 45 days. Renew now to lock in current rental rates before the annual hike.\""
                      : role === 'agent'
                      ? "\"Current market analysis shows a 14% increase in interest for projects in your area. Consider boosting your 'Skyline' listing to capture this surge.\""
                      : "\"High-floor units in Borivali are seeing 8% monthly demand growth. Best time to finalize your bid on 'Sky City' is this week.\""}
                  </p>

                  <Button variant="outline" className="w-full h-12 rounded-xl border-white/20 bg-white/10 text-white hover:bg-white/20 font-black uppercase text-[9px] tracking-widest shadow-xl">
                    Get Detailed Analysis
                  </Button>
                </div>
              </Card>

              {/* Priority Tasks for Agent */}
              {role === 'agent' && (
                <Card className="border-none shadow-lg rounded-[2rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                   <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Priority Tasks
                   </h4>
                   <div className="space-y-4">
                      {[
                        { t: "Call Anil K.", d: "Today, 2PM", i: Phone },
                        { t: "Vetting: Lakeside", d: "Pending Doc", i: ShieldAlert },
                        { t: "Visit: Skyline", d: "Tomorrow", i: MapPin }
                      ].map((task, i) => (
                        <div key={i} className="flex gap-3 items-center">
                           <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                              <task.i className="w-4 h-4" />
                           </div>
                           <div className="space-y-0.5">
                              <p className="text-xs font-black text-slate-900">{task.t}</p>
                              <p className="text-[9px] font-bold text-slate-400 uppercase">{task.d}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </Card>
              )}

              {/* Service Connect */}
              <Card className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white p-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                    <Bot className="w-32 h-32" />
                 </div>
                 <div className="relative z-10 space-y-6">
                    <div className="space-y-1">
                       <p className="text-[10px] font-black uppercase tracking-widest text-primary">Service Connect</p>
                       <p className="text-sm font-light leading-relaxed">
                          Need professional investment or legal advice for your next move?
                       </p>
                    </div>
                    <Button 
                      onClick={() => setIsAdvisorOpen(true)}
                      className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[9px] tracking-widest gap-2"
                    >
                       Request Callback <ArrowRight className="w-4 h-4" />
                    </Button>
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
        </aside>

        {/* MAIN DASHBOARD AREA */}
        <main className="lg:col-span-9 space-y-8">
           
           {/* KPI GRID */}
           <div className="space-y-4">
              <h3 className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 px-2">
                 Property Activity Matrix
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {currentConfig.kpis.map((kpi, i) => (
                  <Card 
                    key={i} 
                    onClick={() => openActivity(kpi.id)}
                    className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 group hover:shadow-md hover:ring-primary/20 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <div className="flex justify-between items-start mb-2">
                        <div className={cn("p-2 rounded-lg bg-slate-50 group-hover:bg-primary/5 transition-colors", kpi.color)}>
                          <kpi.icon className="w-4 h-4" />
                        </div>
                        <MoreVertical className="w-4 h-4 text-slate-300" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{kpi.label}</p>
                    <div className="flex items-baseline gap-2">
                       <p className="text-3xl font-black text-slate-900">{(kpi as any).val || (kpi as any).v}</p>
                       {(kpi as any).growth && (
                          <span className="text-[9px] font-black text-emerald-600">{(kpi as any).growth}</span>
                       )}
                    </div>
                    {(kpi as any).sub && (
                       <p className="text-[8px] font-bold text-slate-400 uppercase mt-1">{(kpi as any).sub}</p>
                    )}
                  </Card>
                ))}
              </div>
           </div>

           {/* AGENT / BUILDER CONTENT */}
           {role === 'agent' && (
             <div className="space-y-8 animate-in fade-in duration-500">
                <Tabs value={agentSubTab} onValueChange={setAgentSubTab} className="w-full">
                  <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 inline-flex">
                    <TabsTrigger value="pipeline" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Users className="w-3.5 h-3.5" /> Lead Pipeline
                    </TabsTrigger>
                    <TabsTrigger value="listings" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Building2 className="w-3.5 h-3.5" /> My Listings
                    </TabsTrigger>
                    <TabsTrigger value="calendar" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Calendar className="w-3.5 h-3.5" /> Calendar
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="pipeline" className="pt-8">
                     <Card className="border-none shadow-xl rounded-[3rem] p-0 bg-white ring-1 ring-slate-100 overflow-hidden">
                        <div className="px-10 py-10 flex justify-between items-center">
                           <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Lead Pipeline</h3>
                           <Badge className="bg-primary text-white border-none px-4 py-1 font-black text-[9px] uppercase tracking-widest rounded-lg animate-pulse">Live</Badge>
                        </div>

                        <div className="overflow-x-auto">
                           <Table>
                              <TableHeader className="bg-slate-50/50">
                                 <TableRow className="border-slate-100">
                                    <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Prospect</TableHead>
                                    <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Property Interest</TableHead>
                                    <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Status</TableHead>
                                    <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                                 </TableRow>
                              </TableHeader>
                              <TableBody>
                                 {MOCK_LEADS.map((lead) => (
                                    <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                                       <TableCell className="py-8 pl-10">
                                          <div className="flex items-center gap-4">
                                             <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs border border-primary/20">
                                                {lead.initial}
                                             </div>
                                             <div>
                                                <p className="font-black text-slate-900 text-sm">{lead.prospect}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase">{lead.time}</p>
                                             </div>
                                          </div>
                                       </TableCell>
                                       <TableCell className="py-8 text-center">
                                          <Badge variant="outline" className="rounded-full border-slate-200 text-slate-500 font-black text-[9px] uppercase px-4 py-1 group-hover:border-primary/20 transition-all">
                                             {lead.interest}
                                          </Badge>
                                       </TableCell>
                                       <TableCell className="py-8 text-center">
                                          <Badge className={cn(
                                             "border-none font-black text-[9px] uppercase px-4 py-1 rounded-full",
                                             lead.status === 'NEW' ? "bg-blue-50 text-blue-600" : 
                                             lead.status === 'CONTACTED' ? "bg-amber-50 text-amber-600" : 
                                             "bg-emerald-50 text-emerald-600"
                                          )}>
                                             {lead.status}
                                          </Badge>
                                       </TableCell>
                                       <TableCell className="py-8 pr-10 text-right">
                                          <Button variant="ghost" size="icon" className="rounded-xl hover:bg-white shadow-sm border border-transparent hover:border-slate-200">
                                             <MoreVertical className="w-5 h-5 text-slate-400" />
                                          </Button>
                                       </TableCell>
                                    </TableRow>
                                 ))}
                              </TableBody>
                           </Table>
                        </div>
                     </Card>
                  </TabsContent>

                  <TabsContent value="listings" className="pt-8">
                     <Card className="border-none shadow-xl rounded-[3rem] p-0 bg-white ring-1 ring-slate-100 overflow-hidden">
                        <div className="px-10 py-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                           <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Active Inventory</h3>
                           <div className="flex gap-3 w-full sm:w-auto">
                              <div className="relative flex-1 sm:w-64">
                                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                 <Input placeholder="Search listings..." className="h-10 pl-9 rounded-xl border-slate-200 bg-slate-50 shadow-inner" />
                              </div>
                              <Button className="h-10 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 shadow-lg">
                                 <Plus className="w-4 h-4" /> Add New
                              </Button>
                           </div>
                        </div>

                        <div className="overflow-x-auto">
                           <Table>
                              <TableHeader className="bg-slate-50/50">
                                 <TableRow className="border-slate-100">
                                    <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Property Asset</TableHead>
                                    <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Pricing</TableHead>
                                    <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Engagement</TableHead>
                                    <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Status</TableHead>
                                    <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                                 </TableRow>
                              </TableHeader>
                              <TableBody>
                                 {MOCK_LISTINGS.map((listing) => (
                                    <TableRow key={listing.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                                       <TableCell className="py-8 pl-10">
                                          <div className="flex items-center gap-4">
                                             <div className="w-16 h-16 rounded-xl relative overflow-hidden shrink-0 border">
                                                <Image src={listing.image} fill alt="P" className="object-cover" />
                                             </div>
                                             <div>
                                                <p className="font-black text-slate-900 text-sm">{listing.title}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                                                   <MapPin className="w-3 h-3 text-primary" /> {listing.location}
                                                </p>
                                             </div>
                                          </div>
                                       </TableCell>
                                       <TableCell className="py-8 text-center">
                                          <p className="font-black text-primary text-sm">₹ {listing.price}</p>
                                          <p className="text-[9px] font-bold text-slate-400 uppercase">PV ID: {listing.id}</p>
                                       </TableCell>
                                       <TableCell className="py-8 text-center">
                                          <div className="flex justify-center gap-6">
                                             <div className="text-center">
                                                <p className="text-[10px] font-black text-slate-900">{listing.views}</p>
                                                <p className="text-[8px] font-bold text-slate-400 uppercase">Views</p>
                                             </div>
                                             <div className="text-center">
                                                <p className="text-[10px] font-black text-slate-900">{listing.shortlisted}</p>
                                                <p className="text-[8px] font-bold text-slate-400 uppercase">Saved</p>
                                             </div>
                                             <div className="text-center">
                                                <p className="text-[10px] font-black text-slate-900">{listing.enquiries}</p>
                                                <p className="text-[8px] font-bold text-slate-400 uppercase">Lead</p>
                                             </div>
                                          </div>
                                       </TableCell>
                                       <TableCell className="py-8 text-center">
                                          <Badge className={cn(
                                             "border-none font-black text-[9px] uppercase px-4 py-1 rounded-full",
                                             listing.status === 'Active' ? "bg-emerald-50 text-emerald-600" : 
                                             listing.status === 'Under Review' ? "bg-blue-50 text-blue-600" : 
                                             "bg-slate-900 text-white"
                                          )}>
                                             {listing.status}
                                          </Badge>
                                       </TableCell>
                                       <TableCell className="py-8 pr-10 text-right">
                                          <div className="flex justify-end gap-2">
                                             <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl hover:bg-primary/5 hover:border-primary/20">
                                                <Pencil className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                                             </Button>
                                             <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl hover:bg-rose-50 hover:border-rose-100">
                                                <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-rose-500" />
                                             </Button>
                                          </div>
                                       </TableCell>
                                    </TableRow>
                                 ))}
                              </TableBody>
                           </Table>
                        </div>
                     </Card>
                  </TabsContent>

                  <TabsContent value="calendar" className="pt-8">
                     <Card className="border-none shadow-xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                           <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Visit & Call Schedule</h3>
                           <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-1.5 font-black text-[10px] uppercase tracking-widest">3 Events Today</Badge>
                        </div>

                        <div className="space-y-4">
                           {MOCK_SCHEDULE.map((event) => (
                             <div key={event.id} className="p-6 bg-slate-50/50 border rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-primary/20 transition-all">
                                <div className="flex items-center gap-6">
                                   <div className={cn(
                                     "w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border group-hover:scale-105 transition-transform",
                                     event.type === 'Site Visit' ? "bg-primary text-white" : "bg-white text-primary"
                                   )}>
                                      {event.type === 'Site Visit' ? <MapPin className="w-7 h-7" /> : <Phone className="w-7 h-7" />}
                                   </div>
                                   <div className="space-y-1">
                                      <div className="flex items-center gap-2">
                                         <Badge variant="outline" className="border-slate-200 text-[8px] font-black uppercase text-slate-400">{event.type}</Badge>
                                         <span className="text-[9px] font-black text-primary uppercase">#{event.id}</span>
                                      </div>
                                      <p className="text-lg font-black text-slate-900">{event.buyer} • <span className="font-bold text-slate-500">{event.property}</span></p>
                                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-1.5">
                                         <Clock className="w-3.5 h-3.5" /> {event.time}
                                      </p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-6">
                                   <div className="hidden lg:block max-w-[200px] text-right">
                                      <p className="text-[10px] font-medium text-slate-400 italic line-clamp-1">"{event.notes}"</p>
                                   </div>
                                   <Badge className={cn(
                                     "border-none font-black text-[9px] uppercase px-4 py-1.5 rounded-full",
                                     event.status === 'Scheduled' ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                                   )}>
                                      {event.status}
                                   </Badge>
                                   <div className="flex gap-2">
                                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-white shadow-sm">
                                         <CalendarCheck className="w-5 h-5 text-slate-400" />
                                      </Button>
                                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-white shadow-sm">
                                         <MoreVertical className="w-5 h-5 text-slate-400" />
                                      </Button>
                                   </div>
                                </div>
                             </div>
                           ))}
                        </div>
                     </Card>
                  </TabsContent>
                </Tabs>
             </div>
           )}

           {/* TENANT CONTENT */}
           {role === 'tenant' && (
             <div className="space-y-8 animate-in fade-in duration-500">
                <Tabs value={tenantSubTab} onValueChange={setTenantSubTab} className="w-full">
                  <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 inline-flex">
                    <TabsTrigger value="rental-search" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Home className="w-3.5 h-3.5" /> Rental Search
                    </TabsTrigger>
                    <TabsTrigger value="agreements" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <FileText className="w-3.5 h-3.5" /> Agreements
                    </TabsTrigger>
                    <TabsTrigger value="service-requests" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Wrench className="w-3.5 h-3.5" /> Service Requests
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="rental-search" className="pt-8">
                     <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-white">
                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-8">Recent Visits Scheduled</h3>
                        <div className="space-y-4">
                           {TENANT_VISITS.map((visit) => (
                             <div key={visit.id} className="p-6 bg-slate-50/50 border rounded-3xl flex items-center justify-between group hover:border-primary/20 transition-all">
                                <div className="flex items-center gap-6">
                                   <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border">
                                      <Clock className="w-6 h-6" />
                                   </div>
                                   <div>
                                      <p className="text-xl font-black text-slate-900">{visit.property}</p>
                                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-0.5">{visit.time}</p>
                                   </div>
                                </div>
                                <Badge className={cn(
                                  "border-none font-black text-[9px] uppercase px-4 py-1 rounded-full",
                                  visit.status === 'CONFIRMED' ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-500"
                                )}>
                                   {visit.status}
                                </Badge>
                             </div>
                           ))}
                        </div>
                     </Card>
                  </TabsContent>

                  {/* AGREEMENTS TAB */}
                  <TabsContent value="agreements" className="pt-8 space-y-8">
                     <Card className="border-none shadow-3xl rounded-[3rem] bg-slate-900 text-white p-10 md:p-12 relative overflow-hidden group">
                        <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none">
                           <ShieldCheck className="w-80 h-80" />
                        </div>

                        <div className="relative z-10 space-y-10">
                           <div className="space-y-4">
                              <Badge className="bg-emerald-500 text-white border-none px-4 py-1 font-black text-[9px] uppercase tracking-widest rounded-lg">Active Lease</Badge>
                              <div className="space-y-1">
                                 <h3 className="text-4xl font-black tracking-tight">Lodha Belmondo - Unit 4B</h3>
                                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Lease ID: PNX-AG-99214</p>
                              </div>
                           </div>

                           <div className="pt-8 border-t border-white/5 flex flex-wrap items-end gap-x-16 gap-y-8">
                              <div className="space-y-1">
                                 <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Monthly Rent</p>
                                 <p className="text-3xl font-black text-emerald-400">₹ 45,000</p>
                              </div>
                              <div className="space-y-1">
                                 <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Due Date</p>
                                 <p className="text-3xl font-black text-white">5th Oct</p>
                              </div>
                              <div className="space-y-1">
                                 <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Expiry</p>
                                 <p className="text-3xl font-black text-amber-400">45 Days</p>
                              </div>
                              <div className="space-y-1">
                                 <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Status</p>
                                 <p className="text-3xl font-black text-emerald-400">Paid</p>
                              </div>
                           </div>

                           <div className="flex flex-wrap gap-4 pt-4">
                              <Button className="h-14 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-xs uppercase tracking-widest shadow-2xl">
                                 Pay Rent Online
                              </Button>
                              <Button variant="outline" className="h-14 px-10 rounded-2xl border-white/10 text-white bg-white/5 hover:bg-white/10 font-black text-xs uppercase tracking-widest">
                                 <Download className="w-4 h-4 mr-2" /> Download Agreement
                              </Button>
                           </div>
                        </div>
                     </Card>
                  </TabsContent>

                  <TabsContent value="service-requests" className="pt-8 space-y-8">
                     <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-white ring-1 ring-slate-100">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                           <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Active Maintenance Ledger</h3>
                           <Badge className="bg-primary/5 text-primary border-primary/20 px-4 py-1 font-black text-[9px] uppercase tracking-widest">2 Open Tickets</Badge>
                        </div>

                        <div className="space-y-4">
                           {TENANT_SERVICE_REQUESTS.map((request) => (
                             <div key={request.id} className="p-6 bg-slate-50/50 border rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-primary/20 transition-all">
                                <div className="flex items-center gap-6">
                                   <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border group-hover:bg-primary group-hover:text-white transition-all">
                                      <Wrench className="w-6 h-6" />
                                   </div>
                                   <div className="space-y-0.5">
                                      <div className="flex items-center gap-2">
                                         <p className="text-lg font-black text-slate-900">{request.service}</p>
                                         <span className="text-[9px] font-black text-slate-400 uppercase">#{request.id}</span>
                                      </div>
                                      <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5">
                                         <UserCheck className="w-3 h-3" /> {request.vendor} • {request.date}
                                      </p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-6">
                                   <Badge className={cn(
                                     "border-none font-black text-[9px] uppercase px-4 py-1.5 rounded-full",
                                     request.status === 'Resolved' ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-600"
                                   )}>
                                      {request.status}
                                   </Badge>
                                   <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-white shadow-sm border border-transparent hover:border-slate-200">
                                      <ChevronRight className="w-5 h-5 text-slate-400" />
                                   </Button>
                                </div>
                             </div>
                           ))}
                        </div>

                        <div className="mt-10 pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                                 <Bot className="w-6 h-6" />
                              </div>
                              <p className="text-[11px] font-medium text-slate-500 italic max-w-xs">
                                 "Our vendor SLA ensures a technician visit within 4 hours for emergency plumbing or electrical issues."
                              </p>
                           </div>
                           <Button className="h-12 px-8 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20">
                              Raise New Ticket <Plus className="w-4 h-4 ml-2" />
                           </Button>
                        </div>
                     </Card>
                  </TabsContent>
                </Tabs>
             </div>
           )}

           {role === 'buyer' && (
             <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <ScrollArea className="w-full whitespace-nowrap mb-8 pb-3">
                  <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 w-max inline-flex">
                    <TabsTrigger value="discovery" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <LayoutGrid className="w-3.5 h-3.5" /> Discovery
                    </TabsTrigger>
                    <TabsTrigger value="tours" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Calendar className="w-3.5 h-3.5" /> Tour Lifecycle
                    </TabsTrigger>
                    <TabsTrigger value="deals" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Target className="w-3.5 h-3.5" /> My Deals
                    </TabsTrigger>
                  </TabsList>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>

                <div className="animate-in fade-in duration-500">
                  <TabsContent value="deals" className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {MOCK_DEALS.map((deal) => (
                          <Card key={deal.id} className="border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden group hover:shadow-2xl transition-all">
                             <div className="p-10 space-y-8">
                                <div className="flex justify-between items-start">
                                   <div className="space-y-1">
                                      <h4 className="text-3xl font-black text-slate-900 tracking-tight">{deal.title}</h4>
                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DEAL ID: {deal.id}</p>
                                   </div>
                                   <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] uppercase px-3 py-1">
                                      {deal.stage}
                                   </Badge>
                                </div>

                                <div className="space-y-3">
                                   <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400">
                                      <span>Closure Progress</span>
                                      <span>{deal.progress}%</span>
                                   </div>
                                   <Progress value={deal.progress} className="h-2" />
                                </div>

                                <div className="grid grid-cols-2 gap-8 py-6 border-t border-b border-slate-50">
                                   <div className="space-y-1">
                                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Deal Value</p>
                                      <p className="text-2xl font-black text-slate-900">{deal.value}</p>
                                   </div>
                                   <div className="space-y-1 text-right">
                                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Assigned Agent</p>
                                      <p className="text-xl font-black text-slate-900">{deal.agent}</p>
                                   </div>
                                </div>

                                <div className="flex gap-4">
                                   <Button variant="outline" className="flex-1 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest border-2">
                                      View History
                                   </Button>
                                   <Button className="flex-1 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 gap-2">
                                      Continue Process <ArrowRight className="w-4 h-4" />
                                   </Button>
                                </div>
                             </div>
                          </Card>
                        ))}
                     </div>
                  </TabsContent>

                  <TabsContent value="tours" className="space-y-6">
                    <div className="flex flex-col gap-6">
                      {MOCK_TOURS.map((tour) => (
                        <Card key={tour.id} className="border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden group hover:shadow-2xl transition-all">
                          <div className="p-8 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                              <div className="w-14 h-14 bg-slate-50 rounded-2xl border flex items-center justify-center text-primary group-hover:bg-primary/5 transition-colors">
                                <Calendar className="w-6 h-6" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Badge className={cn(
                                    "border-none font-black text-[9px] uppercase px-3 py-1",
                                    tour.status === 'CONFIRMED' ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-600"
                                  )}>
                                    {tour.status}
                                  </Badge>
                                  <span className="text-[10px] font-black uppercase tracking-widest">{tour.id}</span>
                                </div>
                                <h4 className="text-2xl font-black text-slate-900">{tour.property}</h4>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                  {tour.date} • {tour.time}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-3">
                              <Button 
                                variant="outline" 
                                className="rounded-xl h-11 px-6 font-bold border-2"
                                onClick={() => { setActiveRescheduleProperty(tour.property); setIsRescheduleOpen(true); }}
                              >
                                Reschedule
                              </Button>
                              <Button 
                                onClick={() => { setActiveCommProperty(tour.property); setIsCommLogOpen(true); }}
                                className="rounded-xl h-11 px-8 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20"
                              >
                                Start Interaction
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="discovery" className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white">
                           <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6">Recently Viewed</h4>
                           <div className="space-y-6">
                              {MOCK_ACTIVITIES.viewed.slice(0, 2).map((p, i) => (
                                <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4 group hover:border-primary/20 transition-all">
                                   <div className="flex items-center gap-4">
                                      <div className="w-16 h-16 bg-slate-200 rounded-2xl relative overflow-hidden shrink-0 shadow-sm">
                                         <Image src={p.image} fill alt="P" className="object-cover" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                         <p className="font-black text-base text-slate-900 group-hover:text-primary transition-colors truncate">{p.title}</p>
                                         <p className="text-[10px] text-muted-foreground uppercase font-bold">{p.location} • {p.price}</p>
                                      </div>
                                   </div>
                                   <div className="pt-4 border-t flex flex-wrap gap-2 items-center justify-between">
                                      <div className="flex gap-2">
                                         <Button 
                                           variant="outline" 
                                           size="sm" 
                                           className="h-9 rounded-xl font-black uppercase text-[9px] tracking-widest border-2 gap-2 text-primary border-primary/10 bg-primary/5"
                                           onClick={() => openLeadAction('visit', p.title, p.id)}
                                         >
                                            <Calendar className="w-3.5 h-3.5" /> Tour
                                         </Button>
                                         <Button 
                                           variant="outline" 
                                           size="sm" 
                                           className="h-9 rounded-xl font-black uppercase text-[9px] tracking-widest border-2 gap-2"
                                           onClick={() => openLeadAction('call', p.title, p.id)}
                                         >
                                            <Phone className="w-3.5 h-3.5" /> Call
                                         </Button>
                                      </div>
                                      <Link href={`/property/${p.id}`}>
                                         <Button variant="ghost" size="sm" className="h-9 px-4 rounded-xl font-black uppercase text-[9px] tracking-widest gap-2 text-slate-400 hover:text-primary">
                                            Details <ArrowRight className="w-3.5 h-3.5" />
                                         </Button>
                                      </Link>
                                   </div>
                                </div>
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
             </Tabs>
           )}

           {role === 'admin' && (
             <Tabs defaultValue="leads" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <ScrollArea className="w-full whitespace-nowrap mb-8 pb-3">
                  <TabsList className="bg-white border-2 p-1.5 h-14 rounded-2xl shadow-sm gap-2 w-max inline-flex">
                    <TabsTrigger value="leads" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Fingerprint className="w-3.5 h-3.5" /> Lead Oversight
                    </TabsTrigger>
                    <TabsTrigger value="risks" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <AlertTriangle className="w-3.5 h-3.5" /> Risk Assessment
                    </TabsTrigger>
                    <TabsTrigger value="services" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2 data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                      <Zap className="w-3.5 h-3.5" /> Service Audit
                    </TabsTrigger>
                  </TabsList>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>

                <TabsContent value="leads" className="space-y-8 animate-in fade-in duration-500">
                   <Card className="border-none shadow-xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                         <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Active Lead Ledger</h3>
                         <div className="flex gap-3 w-full sm:w-auto">
                            <Button variant="outline" className="h-10 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 border-2">
                               <Download className="w-4 h-4" /> Export CSV
                            </Button>
                            <Button className="h-10 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 shadow-lg">
                               <Activity className="w-4 h-4" /> Run Integrity Scan
                            </Button>
                         </div>
                      </div>
                      <div className="overflow-x-auto">
                         <Table>
                            <TableHeader className="bg-slate-50/50">
                               <TableRow className="border-slate-100">
                                  <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Lead Origin</TableHead>
                                  <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Trust Score</TableHead>
                                  <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Action Required</TableHead>
                                  <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                               </TableRow>
                            </TableHeader>
                            <TableBody>
                               {[
                                 { id: 'LD-921', user: 'Anil Gupta', city: 'Mumbai', source: 'Direct Search', score: 85, action: 'Assign RM', status: 'Priority' },
                                 { id: 'LD-882', user: 'Megha Singh', city: 'Noida', source: 'Instagram Ads', score: 92, action: 'None', status: 'Vetted' },
                                 { id: 'LD-741', user: 'Vikram Joshi', city: 'Pune', source: 'Referral', score: 98, action: 'Finalize KYC', status: 'High Intent' }
                               ].map((lead) => (
                                 <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors border-slate-100 group">
                                    <TableCell className="py-8 pl-10">
                                       <div className="flex items-center gap-4">
                                          <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs">
                                             {lead.user.charAt(0)}
                                          </div>
                                          <div>
                                             <p className="font-black text-slate-900 text-sm">{lead.user} • <span className="font-bold text-primary">{lead.id}</span></p>
                                             <p className="text-[10px] font-bold text-slate-400 uppercase">{lead.city} • {lead.source}</p>
                                          </div>
                                       </div>
                                    </TableCell>
                                    <TableCell className="py-8 text-center">
                                       <div className="flex flex-col items-center gap-1.5">
                                          <span className="text-sm font-black text-slate-900">{lead.score}%</span>
                                          <div className="w-20 h-1 bg-slate-100 rounded-full overflow-hidden">
                                             <div className="h-full bg-emerald-500" style={{ width: `${lead.score}%` }} />
                                          </div>
                                       </div>
                                    </TableCell>
                                    <TableCell className="py-8 text-center">
                                       <Badge className="bg-primary/5 text-primary border-primary/20 font-black text-[8px] uppercase px-3 py-1 rounded-lg">
                                          {lead.action}
                                       </Badge>
                                    </TableCell>
                                    <TableCell className="py-8 pr-10 text-right">
                                       <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-slate-50">
                                          <ChevronRight className="w-5 h-5 text-slate-400" />
                                       </Button>
                                    </TableCell>
                                 </TableRow>
                               ))}
                            </TableBody>
                         </Table>
                      </div>
                   </Card>
                </TabsContent>
             </Tabs>
           )}
        </main>
      </div>

      {/* ADMIN INSIGHT DIALOG (PREMIUM MODAL) */}
      <Dialog open={isAdminInsightOpen} onOpenChange={setIsAdminInsightOpen}>
        <DialogContent className="max-w-[1100px] w-full rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col bg-white">
          {activeAdminMetric && (
            <>
              {/* STICKY HEADER */}
              <div className="bg-slate-900 p-10 text-white shrink-0 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px]" />
                 <DialogClose className="absolute right-8 top-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
                    <X className="w-5 h-5" />
                 </DialogClose>
                 
                 <div className="relative z-10 flex items-center gap-8">
                    <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center border border-white/10 shadow-inner">
                       {activeAdminMetric === 'total-leads' && <Users className="w-10 h-10 text-primary" />}
                       {activeAdminMetric === 'fake-identified' && <ShieldX className="w-10 h-10 text-red-500" />}
                       {activeAdminMetric === 'blocked' && <Ban className="w-10 h-10 text-slate-400" />}
                       {activeAdminMetric === 'risk-zones' && <AlertTriangle className="w-10 h-10 text-amber-500" />}
                    </div>
                    <div className="space-y-1">
                       <DialogHeader>
                          <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30 font-black uppercase text-[10px] tracking-widest px-4 mb-2 rounded-lg">Real-time Intelligence</Badge>
                          <DialogTitle className="text-4xl font-black tracking-tight text-white uppercase leading-none">
                             {activeAdminMetric === 'total-leads' && "System Lead Intelligence"}
                             {activeAdminMetric === 'fake-identified' && "Fake Account Detection Console"}
                             {activeAdminMetric === 'blocked' && "User Access Restrictions"}
                             {activeAdminMetric === 'risk-zones' && "High Risk Territory Audit"}
                          </DialogTitle>
                       </DialogHeader>
                    </div>
                 </div>
              </div>

              {/* SCROLLABLE BODY */}
              <div className="flex-1 overflow-y-auto custom-modal-scrollbar p-10 bg-slate-50/50">
                 {activeAdminMetric === 'total-leads' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          {[
                            { l: "Total Active Leads", v: "1,240", i: Users, c: "text-blue-600" },
                            { l: "Paid/Plan Leads", v: "400", i: Star, c: "text-amber-500" },
                            { l: "Direct Enquiries", v: "840", i: Phone, c: "text-emerald-600" },
                            { l: "Weekly Growth", v: "+12.4%", i: TrendingUp, c: "text-primary" }
                          ].map((s, i) => (
                            <Card key={i} className="p-6 border-none shadow-sm rounded-3xl bg-white ring-1 ring-slate-100">
                               <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{s.l}</p>
                               <div className="flex items-center justify-between">
                                  <span className={cn("text-2xl font-black", s.c)}>{s.v}</span>
                                  <s.i className="w-4 h-4 opacity-20" />
                               </div>
                            </Card>
                          ))}
                       </div>

                       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <Card className="lg:col-span-8 p-8 border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100">
                             <div className="flex justify-between items-center mb-8">
                                <h4 className="font-black text-xl uppercase tracking-tight flex items-center gap-2">
                                   <TrendingUp className="w-5 h-5 text-primary" /> Weekly Inflow Trend
                                </h4>
                                <Badge className="bg-slate-50 text-slate-400 border-none font-bold text-[9px] uppercase tracking-widest px-4">Last 7 Days</Badge>
                             </div>
                             <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                   <AreaChart data={ADMIN_LEAD_TRENDS}>
                                      <defs>
                                         <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                         </linearGradient>
                                      </defs>
                                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} />
                                      <YAxis hide />
                                      <RechartsTooltip />
                                      <Area type="monotone" dataKey="leads" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
                                   </AreaChart>
                                </ResponsiveContainer>
                             </div>
                          </Card>
                          
                          <Card className="lg:col-span-4 p-8 border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100">
                             <h4 className="font-black text-xl uppercase tracking-tight mb-8 flex items-center gap-2">
                                <PieIcon className="w-5 h-5 text-primary" /> Source Distribution
                             </h4>
                             <div className="h-48 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                   <PieChart>
                                      <Pie
                                         data={ADMIN_SOURCE_DATA}
                                         cx="50%"
                                         cy="50%"
                                         innerRadius={40}
                                         outerRadius={60}
                                         paddingAngle={5}
                                         dataKey="value"
                                      >
                                         {ADMIN_SOURCE_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                         ))}
                                      </Pie>
                                   </PieChart>
                                </ResponsiveContainer>
                             </div>
                             <div className="mt-6 space-y-3">
                                {ADMIN_SOURCE_DATA.map((s, i) => (
                                   <div key={i} className="flex justify-between items-center text-[10px] font-black uppercase">
                                      <div className="flex items-center gap-2">
                                         <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                                         <span className="text-slate-500">{s.name}</span>
                                      </div>
                                      <span className="text-slate-900">{s.value}</span>
                                   </div>
                                ))}
                             </div>
                          </Card>
                       </div>

                       <Card className="border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                          <div className="p-8 border-b bg-slate-50/50">
                             <h4 className="font-black text-xl uppercase tracking-tight">Recent Lead Activity</h4>
                          </div>
                          <Table>
                             <TableBody>
                                {[
                                  { user: "Sunil M.", action: "Booked Site Visit", target: "Lodha Park", time: "10m ago" },
                                  { user: "Priya R.", action: "Viewed Legal Report", target: "Sky City", time: "25m ago" },
                                  { user: "Amit K.", action: "Applied Home Loan", target: "N/A", time: "1h ago" }
                                ].map((act, i) => (
                                  <TableRow key={i} className="hover:bg-slate-50/50 border-slate-50">
                                     <TableCell className="py-6 pl-10">
                                        <div className="flex items-center gap-3">
                                           <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black">{act.user.charAt(0)}</div>
                                           <p className="font-black text-sm">{act.user}</p>
                                        </div>
                                     </TableCell>
                                     <TableCell className="py-6 font-bold text-slate-500 uppercase text-[10px] tracking-widest">{act.action}</TableCell>
                                     <TableCell className="py-6 font-black text-primary text-xs">{act.target}</TableCell>
                                     <TableCell className="py-6 pr-10 text-right text-[10px] font-bold text-slate-400 uppercase">{act.time}</TableCell>
                                  </TableRow>
                                ))}
                             </TableBody>
                          </Table>
                       </Card>
                    </div>
                 )}

                 {activeAdminMetric === 'fake-identified' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          {[
                            { l: "Total Flagged", v: "84", i: ShieldX, c: "text-red-600" },
                            { l: "Resolved Cases", v: "72", i: CheckCircle2, c: "text-emerald-600" },
                            { l: "Pending Review", v: "12", i: Clock, c: "text-amber-500" },
                            { l: "Auto Detected", v: "85%", i: Bot, c: "text-primary" }
                          ].map((s, i) => (
                            <Card key={i} className="p-6 border-none shadow-sm rounded-3xl bg-white ring-1 ring-slate-100">
                               <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{s.l}</p>
                               <div className="flex items-center justify-between">
                                  <span className={cn("text-2xl font-black", s.c)}>{s.v}</span>
                                  <s.i className="w-4 h-4 opacity-20" />
                               </div>
                            </Card>
                          ))}
                       </div>

                       <Card className="border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                          <div className="p-10 border-b bg-red-50/30 flex justify-between items-center">
                             <div>
                                <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Detection Queue</h4>
                                <p className="text-xs font-bold text-red-600 uppercase tracking-widest">High Integrity Risk Profiles</p>
                             </div>
                             <Badge className="bg-red-500 text-white border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-lg animate-pulse">Audit Required</Badge>
                          </div>
                          <Table>
                             <TableHeader className="bg-slate-50/50">
                                <TableRow className="border-slate-100">
                                   <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">Profile Identity</TableHead>
                                   <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Anomaly Reason</TableHead>
                                   <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Risk Score</TableHead>
                                   <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Mod Actions</TableHead>
                                </TableRow>
                             </TableHeader>
                             <TableBody>
                                {ADMIN_FAKE_LOGS.map((log) => (
                                   <TableRow key={log.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                                      <TableCell className="py-8 pl-10">
                                         <div className="space-y-1">
                                            <p className="font-black text-slate-900 text-sm">{log.user}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{log.mobile}</p>
                                         </div>
                                      </TableCell>
                                      <TableCell className="py-8 text-center font-bold text-slate-500 uppercase text-[10px] tracking-tight">{log.reason}</TableCell>
                                      <TableCell className="py-8 text-center">
                                         <Badge className={cn(
                                            "border-none font-black text-[10px] uppercase px-3 py-1 rounded-lg",
                                            log.score > 90 ? "bg-red-50 text-red-600" : "bg-orange-50 text-orange-600"
                                         )}>
                                            {log.score}% CONFIDENCE
                                         </Badge>
                                      </TableCell>
                                      <TableCell className="py-8 pr-10 text-right">
                                         <div className="flex justify-end gap-2">
                                            <Button variant="outline" size="sm" className="h-8 rounded-xl font-black uppercase text-[8px] tracking-widest border-2">Review</Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl text-red-500 hover:bg-red-50"><ShieldAlert className="w-4 h-4" /></Button>
                                         </div>
                                      </TableCell>
                                   </TableRow>
                                ))}
                             </TableBody>
                          </Table>
                       </Card>
                    </div>
                 )}

                 {activeAdminMetric === 'blocked' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <Card className="p-8 border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 flex flex-col items-center text-center space-y-3">
                             <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg"><Ban className="w-6 h-6" /></div>
                             <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Blacklisted</p>
                                <p className="text-4xl font-black text-slate-900">12</p>
                             </div>
                             <Badge variant="outline" className="text-[8px] font-black uppercase border-slate-200">System Wide</Badge>
                          </Card>
                          <Card className="p-8 border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 flex flex-col items-center text-center space-y-3">
                             <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center"><Clock className="w-6 h-6" /></div>
                             <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Temporary Holds</p>
                                <p className="text-4xl font-black text-blue-600">08</p>
                             </div>
                             <Badge variant="outline" className="text-[8px] font-black uppercase border-blue-100 text-blue-600">Auto-Expire Enabled</Badge>
                          </Card>
                          <Card className="p-8 border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 flex flex-col items-center text-center space-y-3">
                             <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center"><ShieldX className="w-6 h-6" /></div>
                             <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Permanent Bans</p>
                                <p className="text-4xl font-black text-red-600">04</p>
                             </div>
                             <Badge variant="outline" className="text-[8px] font-black uppercase border-red-100 text-red-600">Manual Override Req.</Badge>
                          </Card>
                       </div>

                       <Card className="border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                          <div className="p-10 border-b bg-slate-50/50 flex justify-between items-center">
                             <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Restriction Ledger</h4>
                             <div className="relative w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input placeholder="Search blocked users..." className="h-10 pl-9 rounded-xl border-slate-200 bg-white" />
                             </div>
                          </div>
                          <Table>
                             <TableHeader className="bg-slate-50/50">
                                <TableRow className="border-slate-100">
                                   <TableHead className="py-6 pl-10 font-black text-[10px] uppercase text-slate-400 tracking-widest">User Profile</TableHead>
                                   <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Reason for Block</TableHead>
                                   <TableHead className="py-6 text-center font-black text-[10px] uppercase text-slate-400 tracking-widest">Type</TableHead>
                                   <TableHead className="py-6 pr-10 text-right font-black text-[10px] uppercase text-slate-400 tracking-widest">Actions</TableHead>
                                </TableRow>
                             </TableHeader>
                             <TableBody>
                                {ADMIN_BLOCKED_LIST.map((user, i) => (
                                   <TableRow key={i} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                                      <TableCell className="py-8 pl-10">
                                         <div className="space-y-1">
                                            <p className="font-black text-slate-900 text-sm">{user.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase">{user.mobile}</p>
                                         </div>
                                      </TableCell>
                                      <TableCell className="py-8 text-center text-xs font-bold text-slate-500 uppercase leading-relaxed max-w-[200px]">{user.reason}</TableCell>
                                      <TableCell className="py-8 text-center">
                                         <Badge className={cn(
                                            "border-none font-black text-[9px] uppercase px-3 py-1 rounded-full",
                                            user.type === 'Permanent' ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                                         )}>{user.type}</Badge>
                                      </TableCell>
                                      <TableCell className="py-8 pr-10 text-right">
                                         <Button variant="outline" size="sm" className="rounded-xl h-8 font-black uppercase text-[8px] tracking-widest border-2">Lift Restriction</Button>
                                      </TableCell>
                                   </TableRow>
                                ))}
                             </TableBody>
                          </Table>
                       </Card>
                    </div>
                 )}

                 {activeAdminMetric === 'risk-zones' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                       <div className="p-8 bg-amber-50 border-2 border-dashed border-amber-200 rounded-[3rem] flex items-center gap-10">
                          <div className="w-20 h-20 bg-amber-500 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-amber-500/20 shrink-0"><AlertTriangle className="w-10 h-10" /></div>
                          <div className="space-y-2">
                             <h4 className="text-3xl font-black text-amber-900 uppercase tracking-tight leading-none">Security Escalation Protocol</h4>
                             <p className="text-amber-800 text-sm font-medium leading-relaxed">
                                AI has flagged 5 zones as "High Risk" based on legal disputes, illegal colony patterns, and high fraud density. 
                                <span className="font-black underline ml-2">Audit cycle active for NCR and MMR.</span>
                             </p>
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {ADMIN_RISK_ZONES.map((zone, i) => (
                             <Card key={i} className="p-8 border-none shadow-lg rounded-[2.5rem] bg-white ring-1 ring-slate-100 space-y-6 flex flex-col group hover:-translate-y-1 transition-all duration-300">
                                <div className="flex justify-between items-start">
                                   <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors"><MapPin className="w-6 h-6" /></div>
                                   <Badge className={cn(
                                      "border-none font-black text-[9px] uppercase px-3 py-1 rounded-full",
                                      zone.status === 'High' ? "bg-red-50 text-red-600" : "bg-orange-50 text-orange-600"
                                   )}>{zone.status} Risk</Badge>
                                </div>
                                <div className="space-y-1">
                                   <h5 className="text-xl font-black text-slate-900 uppercase tracking-tight">{zone.area}</h5>
                                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{zone.city}</p>
                                </div>
                                <div className="pt-6 border-t flex items-center justify-between">
                                   <div className="text-center">
                                      <p className="text-[10px] font-black text-slate-900">{zone.incidents}</p>
                                      <p className="text-[8px] font-bold text-slate-400 uppercase">Incidents</p>
                                   </div>
                                   <div className="text-center">
                                      <p className="text-[10px] font-black text-emerald-600">{zone.audit}</p>
                                      <p className="text-[8px] font-bold text-slate-400 uppercase">Audit Status</p>
                                   </div>
                                </div>
                                <Button className="w-full h-10 rounded-xl font-black uppercase text-[9px] tracking-widest shadow-xl shadow-primary/10 mt-auto">Details</Button>
                             </Card>
                          ))}
                       </div>
                    </div>
                 )}
              </div>

              {/* STICKY FOOTER ACTIONS */}
              <div className="bg-white border-t p-8 shrink-0 shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
                 <div className="flex flex-col sm:flex-row justify-between items-center gap-6 max-w-5xl mx-auto">
                    <div className="flex items-center gap-6">
                       <div className="flex -space-x-3">
                          {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-black">Admin</div>)}
                       </div>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">
                          "Internal Audit Trail Logged as SID: PNX-ADMIN-942"
                       </p>
                    </div>
                    <div className="flex gap-4 w-full sm:w-auto">
                       <DialogClose asChild>
                          <Button variant="ghost" className="flex-1 sm:flex-initial h-14 px-8 rounded-2xl font-black uppercase text-[10px] tracking-widest text-slate-400">Close Panel</Button>
                       </DialogClose>
                       
                       {activeAdminMetric === 'total-leads' && (
                          <Button className="flex-1 sm:flex-[2] h-14 px-10 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-primary/30 gap-3">
                             <Users className="w-4 h-4" /> Global Lead View
                          </Button>
                       )}
                       {activeAdminMetric === 'fake-identified' && (
                          <Button className="flex-1 sm:flex-[2] h-14 px-10 rounded-2xl bg-red-600 hover:bg-red-700 font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-red-200 gap-3 text-white">
                             <ShieldX className="w-4 h-4" /> Mass Verification
                          </Button>
                       )}
                       {activeAdminMetric === 'blocked' && (
                          <Button className="flex-1 sm:flex-[2] h-14 px-10 rounded-2xl bg-slate-900 hover:bg-slate-800 font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-slate-200 gap-3 text-white">
                             <UserMinus className="w-4 h-4" /> Export Blacklist
                          </Button>
                       )}
                       {activeAdminMetric === 'risk-zones' && (
                          <Button className="flex-1 sm:flex-[2] h-14 px-10 rounded-2xl bg-amber-500 hover:bg-amber-600 font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-amber-100 gap-3 text-white">
                             <ShieldAlert className="w-4 h-4" /> Deploy Auditors
                          </Button>
                       )}
                    </div>
                 </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ACTIVITY DETAIL DRAWER */}
      <Sheet open={isActivityOpen} onOpenChange={setIsActivityOpen}>
        <SheetContent side="right" className="w-full sm:max-w-2xl p-0 overflow-hidden border-none shadow-3xl bg-slate-50 flex flex-col">
          <div className="bg-slate-900 p-8 text-white relative shrink-0">
             <div className="absolute top-0 right-0 p-6 opacity-10"><History className="w-24 h-24 text-primary" /></div>
             <SheetHeader className="text-left">
                <div className="flex items-center gap-3 mb-2">
                   <Badge className="bg-primary/20 text-primary border-none uppercase font-black text-[9px] tracking-widest">Audit Ledger</Badge>
                   <Badge variant="outline" className="text-slate-400 border-white/10 text-[9px] font-bold">2024 Cycle</Badge>
                </div>
                <SheetTitle className="text-3xl font-black tracking-tight capitalize text-white">{activityType} Analysis</SheetTitle>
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
                          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-2 flex items-center justify-between">
                             <span>{time}</span>
                             {activityType === 'shortlisted' && <button className="text-primary hover:underline">Compare All</button>}
                          </h4>
                          <div className="grid grid-cols-1 gap-4">
                             {items.map(item => (
                               <Card key={item.id} className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-all group bg-white rounded-3xl ring-1 ring-slate-100">
                                  <div className="flex flex-col sm:flex-row">
                                     {item.image && (
                                       <div className="w-full sm:w-32 h-32 relative overflow-hidden shrink-0">
                                          <Image src={item.image} fill alt="P" className="object-cover group-hover:scale-110 transition-transform" />
                                       </div>
                                     )}
                                     <div className="flex-1 p-6 space-y-4">
                                        <div className="flex justify-between items-start gap-4">
                                           <div className="space-y-1">
                                              <h5 className="font-black text-lg text-slate-900 group-hover:text-primary transition-colors leading-tight">{item.title}</h5>
                                              <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-1.5 uppercase">
                                                 <MapPin className="w-3 h-3 text-primary" /> {item.location}, {item.city}
                                              </p>
                                           </div>
                                           <div className="text-right shrink-0">
                                              <p className="text-lg font-black text-slate-900 tracking-tighter">{item.price}</p>
                                              <Badge variant="outline" className="text-[8px] font-black uppercase border-slate-100 text-slate-400 mt-1">{item.type}</Badge>
                                           </div>
                                        </div>

                                        {/* Activity Specific Metadata */}
                                        {activityType === 'searched' && item.filters && (
                                           <div className="flex flex-wrap gap-1.5">
                                              {item.filters.map(f => (
                                                <Badge key={f} variant="secondary" className="bg-slate-50 text-slate-500 border-none font-bold text-[8px] px-2">{f}</Badge>
                                              ))}
                                           </div>
                                        )}

                                        {activityType === 'shortlisted' && item.notes && (
                                           <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100/50">
                                              <p className="text-[10px] font-medium text-amber-700 italic">"Note: {item.notes}"</p>
                                           </div>
                                        )}

                                        {activityType === 'contacted' && (
                                           <div className="space-y-2">
                                              <div className="flex items-center gap-2">
                                                 <Badge className={cn(
                                                   "border-none font-black text-[8px] uppercase px-2 py-0.5",
                                                   item.status === 'Responded' ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700"
                                                 )}>{item.status}</Badge>
                                                 <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">• Last Interaction</span>
                                              </div>
                                              <p className="text-xs text-slate-600 font-medium line-clamp-1 italic">"{item.lastMsg}"</p>
                                           </div>
                                        )}

                                        {/* Action Bar */}
                                        <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                                           <div className="flex flex-wrap gap-2">
                                              {(activityType === 'viewed' || activityType === 'shortlisted' || activityType === 'contacted') && (
                                                <>
                                                  <Button 
                                                    variant="outline" 
                                                    size="sm" 
                                                    className="h-9 rounded-xl font-black uppercase text-[9px] tracking-widest border-2 gap-2 text-primary border-primary/10 bg-primary/5"
                                                    onClick={() => openLeadAction('visit', item.title, item.id)}
                                                  >
                                                     <Calendar className="w-3.5 h-3.5" /> Tour
                                                  </Button>
                                                  <Button 
                                                    variant="outline" 
                                                    size="sm" 
                                                    className="h-9 rounded-xl font-black uppercase text-[9px] tracking-widest border-2 gap-2"
                                                    onClick={() => openLeadAction('call', item.title, item.id)}
                                                  >
                                                     <Phone className="w-3.5 h-3.5" /> Call
                                                  </Button>
                                                </>
                                              )}
                                              {activityType === 'searched' && (
                                                <Link href="/search">
                                                   <Button size="sm" className="h-9 rounded-xl font-black uppercase text-[9px] tracking-widest gap-2">
                                                      <Search className="w-3.5 h-3.5" /> Redo Search
                                                   </Button>
                                                </Link>
                                              )}
                                           </div>
                                           <Link href={`/property/${item.id}`}>
                                              <Button variant="ghost" size="sm" className="text-primary font-black uppercase text-[10px] tracking-widest gap-1 p-0 hover:bg-transparent">
                                                  Details <ArrowRight className="w-3 h-3" />
                                              </Button>
                                           </Link>
                                        </div>
                                     </div>
                                  </div>
                               </Card>
                             ))}
                          </div>
                       </div>
                     );
                   })}
                   
                   {/* Recommended at Bottom */}
                   <div className="pt-10 space-y-6">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <Sparkles className="w-4 h-4" />
                         </div>
                         <h5 className="font-black text-sm uppercase tracking-widest text-slate-900">Recommended for You</h5>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         {[1, 2].map(i => (
                           <div key={i} className="group relative aspect-square rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer">
                              <Image src={`https://picsum.photos/seed/rec${i}/400/400`} fill alt="Rec" className="object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex flex-col justify-end">
                                 <p className="text-white font-black text-xs leading-tight">Piramal Aranya Unit {i}B</p>
                                 <p className="text-primary font-bold text-[10px]">₹ 6.2 Cr</p>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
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

      {/* COMMUNICATION LOG DIALOG */}
      <Dialog open={isCommLogOpen} onOpenChange={setIsCommLogOpen}>
         <DialogContent className="max-w-xl rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl h-[85vh] flex flex-col bg-white">
            <div className="bg-slate-900 p-10 text-white shrink-0">
               <DialogClose className="absolute right-6 top-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
                  <X className="w-5 h-5" />
               </DialogClose>
               <DialogHeader>
                  <div className="flex items-center gap-3 mb-2">
                     <MessageSquare className="w-6 h-6 text-primary" />
                     <DialogTitle className="text-2xl font-black tracking-tight uppercase">Communication Log</DialogTitle>
                  </div>
                  <DialogDescription className="text-slate-400 text-base font-light">
                     Live interaction ledger for your ongoing tour lifecycle.
                  </DialogDescription>
               </DialogHeader>
            </div>

            <ScrollArea className="flex-1 p-10 bg-slate-50/50">
               <div className="space-y-8">
                  {/* Agent Message */}
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-xs shrink-0 border border-primary/20">A</div>
                     <div className="space-y-2 max-w-[85%]">
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Agent: Amit Singh • 2 Days Ago</p>
                        <Card className="p-5 rounded-2xl rounded-tl-none border-slate-100 shadow-sm bg-white">
                           <p className="text-sm text-slate-700 leading-relaxed font-medium">
                              "Shared floor plan and price breakdown via WhatsApp. Awaiting review."
                           </p>
                        </Card>
                     </div>
                  </div>

                  {/* User Message */}
                  <div className="flex items-start flex-row-reverse gap-4">
                     <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black text-xs shrink-0">R</div>
                     <div className="space-y-2 max-w-[85%] text-right">
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mr-1">You • Today</p>
                        <Card className="p-5 rounded-2xl rounded-tr-none border-none shadow-sm bg-primary text-white">
                           <p className="text-sm leading-relaxed font-medium">
                              "Please share the OC/CC certificates for tower B."
                           </p>
                        </Card>
                     </div>
                  </div>
               </div>
            </ScrollArea>

            <div className="p-8 bg-white border-t space-y-4 shrink-0 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
               <div className="space-y-2">
                  <Textarea 
                    placeholder="Add a new remark to the audit trail..." 
                    className="rounded-2xl min-h-[100px] p-5 border-slate-100 bg-slate-50/50 text-sm font-medium resize-none focus-visible:ring-primary/20"
                  />
               </div>
               <Button 
                 className="w-full h-14 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] shadow-xl shadow-primary/20 gap-2"
                 onClick={() => {
                   toast({ title: "Remark Posted", description: "Communication successfully logged in the audit trail." });
                   setIsCommLogOpen(false);
                 }}
               >
                  Post Remark <ArrowRight className="w-4 h-4" />
               </Button>
            </div>
         </DialogContent>
      </Dialog>

      {/* RESCHEDULE VISIT DIALOG */}
      <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
         <DialogContent className="max-w-md sm:max-w-lg rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl bg-white">
            <div className="bg-slate-900 p-5 text-white relative shrink-0">
               <DialogClose className="absolute right-4 top-4 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
                  <X className="w-3.5 h-3.5" />
               </DialogClose>
               <DialogHeader>
                  <div className="mx-auto w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <DialogTitle className="text-xl font-black tracking-tight text-center uppercase">Reschedule Visit</DialogTitle>
                  <DialogDescription className="text-slate-400 text-center text-xs font-light mt-0.5">
                     Proposed new timing for {activeRescheduleProperty}
                  </DialogDescription>
               </DialogHeader>
            </div>
            
            <div className="p-6 space-y-3">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <Label className="text-[9px] font-black uppercase tracking-widest text-slate-400">New Date</Label>
                     <Input type="date" className="h-10 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs" />
                  </div>
                  <div className="space-y-1">
                     <Label className="text-[9px] font-black uppercase tracking-widest text-slate-400">New Slot</Label>
                     <Select defaultValue="morning">
                        <SelectTrigger className="h-10 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs">
                           <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-none shadow-2xl">
                           <SelectItem value="morning">Morning (10-12 PM)</SelectItem>
                           <SelectItem value="afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                           <SelectItem value="evening">Evening (5-7 PM)</SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
               </div>

               <div className="space-y-1">
                  <Label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Reason for Rescheduling</Label>
                  <Textarea 
                    placeholder="Add remarks..." 
                    className="rounded-xl min-h-[70px] p-3 border-slate-100 bg-slate-50/50 text-xs font-medium resize-none"
                  />
               </div>

               <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-[8px] text-center text-slate-500 font-medium leading-relaxed italic uppercase">
                     * Subject to availability. Confirmation will be sent shortly.
                  </p>
               </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t shrink-0">
               <div className="flex gap-3">
                 <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-12 rounded-xl font-black uppercase text-[10px] tracking-widest text-slate-400 hover:text-slate-600">
                      Cancel
                   </Button>
                 </DialogClose>
                 <Button 
                   className="flex-[2] h-12 rounded-xl font-black uppercase text-[10px] tracking-[0.1em] shadow-xl shadow-primary/30"
                   onClick={() => {
                     toast({ title: "Reschedule Proposed", description: "A new timing proposal has been sent to the agent." });
                     setIsRescheduleOpen(false);
                   }}
                 >
                    Propose New Timing <ArrowRight className="w-4 h-4 ml-2" />
                 </Button>
               </div>
            </div>
         </DialogContent>
      </Dialog>

      {/* LEAD CAPTURE SYSTEM */}
      <LeadCaptureDialog 
        isOpen={isLeadCaptureOpen} 
        onOpenChange={setIsLeadCaptureOpen} 
        actionType={leadAction}
        propertyId={activeLeadProperty.id}
        propertyName={activeLeadProperty.name}
      />
    </div>
  );
}
