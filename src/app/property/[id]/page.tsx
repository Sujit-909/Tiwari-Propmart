"use client";

import { useState, use, useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  ShieldCheck, 
  MapPin, 
  Maximize, 
  Zap, 
  Star, 
  Clock, 
  CheckCircle2, 
  ArrowLeft,
  Share2,
  Video,
  FileText,
  Building2,
  Train,
  School,
  Brain,
  TrendingUp,
  CreditCard,
  MessageCircle,
  Phone,
  LayoutGrid,
  ArrowRight,
  Target,
  Sparkles,
  Bed,
  Bath,
  Maximize2,
  Calendar,
  Layers,
  Check,
  Dumbbell,
  Waves,
  Palette,
  HardHat,
  Trophy,
  Download,
  Info,
  ChevronRight,
  UserCheck,
  Smartphone,
  Hospital,
  Coffee,
  ShoppingBag,
  Bus,
  Landmark,
  Wrench,
  TreePine,
  ShieldAlert,
  Flame,
  Gamepad2,
  Music,
  TentTree,
  Heart
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '@/lib/utils';
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';

const MOCK_PROPERTY = {
  id: "PV10241",
  name: "Ishtika Anahata",
  type: "Luxury Apartment",
  listingType: "Sale",
  config: "3.5 BHK + Utility",
  price: "₹ 1.25 Cr",
  priceRange: "₹ 91.36 L – ₹ 1.45 Cr",
  avgPrice: "₹ 7.85 K/sq.ft",
  address: "Western Express Highway, Borivali East, Mumbai",
  city: "Mumbai",
  possession: "Dec 2026",
  updated: "3 days ago",
  postedBy: "Owner",
  furnishing: "Semi-Furnished",
  risk: "Low",
  isRera: true,
  isVerified: true,
  reraId: "P51800003582",
  area: "1,900 sq.ft",
  rooms: "3.5",
  bathrooms: "3",
  balcony: "2 Connected",
  availableFrom: "Immediately",
  project: "Prestige Lakeside Habitat Apartments",
  description: "Experience the pinnacle of urban luxury at Anahata. This limited edition penthouse offers 270-degree views of the national park and the city skyline. Designed for the global elite, every inch reflects our legacy of excellence and transparency.",
  furnishingDetails: ["Chimney", "Wardrobes", "Modular Kitchen", "Lights", "Geyser", "Exhaust Fan", "Fan"],
  amenities: {
    sports: ["Gymnasium", "Swimming Pool", "Cricket", "Tennis", "Yoga Deck"],
    convenience: ["Power Backup", "High-speed Lift", "Day Care Center", "Intercom"],
    safety: ["24x7 Security", "CCTV Surveillance", "Fire Alarm System"],
    leisure: ["Clubhouse", "Party Hall", "Amphitheater", "Indoor Games"],
    environment: ["Central Green Park", "Jogging Track"]
  },
  locality: [
    { label: "Metro Station", dist: "0.2 KM", icon: Train },
    { label: "Elite Public School", dist: "1.5 KM", icon: School },
    { label: "Global Hospital", dist: "2.1 KM", icon: Hospital },
    { label: "Star Mall", dist: "0.8 KM", icon: ShoppingBag },
    { label: "HDFC Bank", dist: "0.3 KM", icon: Landmark },
    { label: "Airport", dist: "12 KM", icon: Target }
  ],
  trendData: [
    { year: '2020', price: 5200 },
    { year: '2021', price: 5800 },
    { year: '2022', price: 6500 },
    { year: '2023', price: 7200 },
    { year: '2024', price: 7850 }
  ],
  builder: {
    name: "Prestige Group",
    experience: "35+ Years",
    totalUnits: 450,
    floors: 64,
    available: 12,
    sold: 438,
    inventory: "Luxury Collection Only"
  }
};

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [leadActionType, setLeadActionType] = useState<LeadActionType>('call');
  const [isLiked, setIsLiked] = useState(false);

  const handleLeadAction = (type: LeadActionType) => {
    setLeadActionType(type);
    setIsLeadCaptureOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pt-24 pb-32">
      <div className="container px-4 max-w-7xl mx-auto space-y-8">
        
        {/* TOP NAVIGATION & ACTIONS */}
        <div className="flex justify-between items-center">
           <Link href="/search">
              <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500 hover:text-primary">
                 <ArrowLeft className="w-4 h-4" /> Back to listings
              </Button>
           </Link>
           <div className="flex gap-3">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={cn("w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-all shadow-sm", isLiked ? "bg-rose-50 border-rose-100 text-rose-500" : "bg-white border-slate-100 text-slate-400")}
              >
                <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
              </button>
              <Button variant="outline" size="icon" className="w-11 h-11 rounded-2xl border-2 shadow-sm text-slate-400 hover:text-primary transition-all">
                 <Share2 className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="w-11 h-11 rounded-2xl border-2 shadow-sm text-slate-400 hover:text-primary transition-all">
                 <Maximize2 className="w-5 h-5" />
              </Button>
           </div>
        </div>

        {/* 🟢 SECTION 1: HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4">
                 <div className="flex flex-wrap items-center gap-3">
                    <Badge className="bg-emerald-600 text-white border-none font-black text-[10px] uppercase px-3 py-1">Verified</Badge>
                    <Badge className="bg-primary text-white border-none font-black text-[10px] uppercase px-3 py-1">RERA</Badge>
                    <div className={cn("flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase border", MOCK_PROPERTY.risk === 'Low' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-amber-600 bg-amber-50 border-amber-100')}>
                       <div className={cn("w-1.5 h-1.5 rounded-full", MOCK_PROPERTY.risk === 'Low' ? 'bg-emerald-600' : 'bg-amber-600')} />
                       {MOCK_PROPERTY.risk} Risk
                    </div>
                 </div>
                 <div className="space-y-1">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">{MOCK_PROPERTY.name}</h1>
                    <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                       <MapPin className="w-4 h-4 text-primary" /> {MOCK_PROPERTY.address}
                    </div>
                 </div>
              </div>

              <div className="flex flex-wrap items-end gap-10 py-6 border-y border-slate-100">
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Price</p>
                    <p className="text-4xl font-black text-primary tracking-tighter">{MOCK_PROPERTY.price}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{MOCK_PROPERTY.avgPrice} / sq.ft</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Price Range</p>
                    <p className="text-xl font-black text-slate-900 tracking-tight">{MOCK_PROPERTY.priceRange}</p>
                 </div>
              </div>
           </div>

           {/* Hero Action Sidebar */}
           <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-32">
              <Button 
                onClick={() => handleLeadAction('call')}
                className="w-full h-16 rounded-[2rem] bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-xs tracking-[0.2em] shadow-2xl"
              >
                 Contact RM <ArrowRight className="w-4 h-4 ml-3" />
              </Button>
              <div className="grid grid-cols-2 gap-3">
                 <Button variant="outline" className="h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest">Connect Responsible Person</Button>
                 <Button variant="outline" className="h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest" onClick={() => handleLeadAction('visit')}>Arrange Tour</Button>
              </div>
           </div>
        </section>

        {/* 🟡 SECTION 2: MEDIA */}
        <section className="space-y-6">
           <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white ring-1 ring-slate-100">
              <Tabs defaultValue="all" className="w-full">
                 <div className="p-6 bg-slate-50/50 border-b flex flex-col sm:flex-row justify-between items-center gap-4">
                    <TabsList className="bg-white p-1 rounded-2xl border h-12 shadow-sm shrink-0">
                       <TabsTrigger value="all" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">All Photos</TabsTrigger>
                       <TabsTrigger value="kitchen" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Kitchen</TabsTrigger>
                       <TabsTrigger value="hall" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Hall</TabsTrigger>
                       <TabsTrigger value="bed" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Bedroom</TabsTrigger>
                       <TabsTrigger value="videos" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2">
                          <Video className="w-3.5 h-3.5" /> Videos
                       </TabsTrigger>
                    </TabsList>
                    <div className="flex gap-2">
                       <Badge variant="outline" className="bg-white text-slate-500 font-bold border-slate-100 px-3 py-1">HD HDR</Badge>
                       <Badge variant="outline" className="bg-white text-slate-500 font-bold border-slate-100 px-3 py-1">Virtual Twin</Badge>
                    </div>
                 </div>
                 <div className="relative aspect-video w-full bg-slate-100">
                    <TabsContent value="all" className="m-0 h-full">
                       <Image src="https://picsum.photos/seed/prop-detail1/1200/800" fill alt="Hero" className="object-cover" />
                    </TabsContent>
                    <TabsContent value="kitchen" className="m-0 h-full">
                       <Image src="https://picsum.photos/seed/kitchen/1200/800" fill alt="Kitchen" className="object-cover" />
                    </TabsContent>
                    <TabsContent value="hall" className="m-0 h-full">
                       <Image src="https://picsum.photos/seed/hall/1200/800" fill alt="Hall" className="object-cover" />
                    </TabsContent>
                    <TabsContent value="videos" className="m-0 h-full flex flex-col items-center justify-center p-12 text-center bg-slate-900 text-white">
                        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-6 border border-white/20">
                           <Video className="w-10 h-10 text-primary" />
                        </div>
                        <h4 className="text-2xl font-black uppercase tracking-tight mb-2">Cinematic Walkthrough</h4>
                        <p className="text-slate-400 max-w-sm font-medium mb-8">Take an immersive high-definition virtual tour through this premium penthouse.</p>
                        <Button className="h-12 px-8 rounded-xl font-bold">Watch Tour Now</Button>
                    </TabsContent>
                 </div>
              </Tabs>
           </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-8 space-y-16">
              
              {/* 🔵 SECTION 3: QUICK SUMMARY */}
              <section className="space-y-6">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <Zap className="w-6 h-6 text-primary" /> Quick Summary
                 </h3>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { l: "Total Area", v: MOCK_PROPERTY.area, i: Maximize2 },
                      { l: "Bedrooms", v: MOCK_PROPERTY.rooms, i: Bed },
                      { l: "Bathrooms", v: MOCK_PROPERTY.bathrooms, i: Bath },
                      { l: "Balconies", v: MOCK_PROPERTY.balcony, i: Layers },
                      { l: "Furnishing", v: MOCK_PROPERTY.furnishing, i: Palette },
                      { l: "Availability", v: MOCK_PROPERTY.availableFrom, i: Clock }
                    ].map((item, i) => (
                      <Card key={i} className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 group hover:shadow-md transition-all">
                         <item.i className="w-6 h-6 text-primary mb-3 opacity-30 group-hover:opacity-100 transition-opacity" />
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{item.l}</p>
                         <p className="text-sm font-black text-slate-900">{item.v}</p>
                      </Card>
                    ))}
                 </div>
              </section>

              {/* 🟣 SECTION 4: PROPERTY DETAILS */}
              <section className="space-y-8">
                 <div className="space-y-4">
                    <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                       <FileText className="w-6 h-6 text-primary" /> Property Narrative
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-lg font-medium italic">"{MOCK_PROPERTY.description}"</p>
                 </div>
                 
                 <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
                    <CardHeader className="bg-slate-50 border-b p-8">
                       <CardTitle className="text-sm uppercase tracking-widest font-black text-slate-500">Asset Information Ledger</CardTitle>
                    </CardHeader>
                    <div className="p-0">
                       <table className="w-full text-sm">
                          <tbody className="divide-y">
                             {[
                               { k: "Listing Intent", v: MOCK_PROPERTY.listingType },
                               { k: "Building Class", v: "Residential Grade A" },
                               { k: "Asset Type", v: MOCK_PROPERTY.type },
                               { k: "Location Hub", v: MOCK_PROPERTY.city },
                               { k: "Macro Locality", v: "East Bangalore" },
                               { k: "Development", v: MOCK_PROPERTY.project }
                             ].map((row, i) => (
                               <tr key={i} className="hover:bg-slate-50 transition-colors">
                                  <td className="py-5 pl-10 font-bold text-slate-400 uppercase text-[10px] tracking-widest w-1/3">{row.k}</td>
                                  <td className="py-5 pr-10 font-black text-slate-900">{row.v}</td>
                               </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </Card>
              </section>

              {/* 🟠 SECTION 5: FURNISHING DETAILS */}
              <section className="space-y-6">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <Building2 className="w-6 h-6 text-primary" /> Furnishing Artifacts
                 </h3>
                 <div className="flex flex-wrap gap-3">
                    {MOCK_PROPERTY.furnishingDetails.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 px-5 py-3 rounded-2xl border-2 border-slate-100 bg-white font-black text-[10px] uppercase tracking-widest text-slate-600">
                         <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {item}
                      </div>
                    ))}
                 </div>
              </section>

              {/* 🔴 SECTION 6: AMENITIES */}
              <section className="space-y-10">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-primary" /> Integrated Lifestyle
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black uppercase text-primary tracking-widest border-b pb-2 flex items-center gap-2">
                          <Dumbbell className="w-4 h-4" /> Sports & Performance
                       </h4>
                       <div className="grid grid-cols-1 gap-3">
                          {MOCK_PROPERTY.amenities.sports.map(a => (
                            <div key={a} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                               <div className="w-2 h-2 rounded-full bg-primary" /> {a}
                            </div>
                          ))}
                       </div>
                    </div>
                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black uppercase text-primary tracking-widest border-b pb-2 flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4" /> Security & Precision
                       </h4>
                       <div className="grid grid-cols-1 gap-3">
                          {MOCK_PROPERTY.amenities.safety.map(a => (
                            <div key={a} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                               <div className="w-2 h-2 rounded-full bg-emerald-500" /> {a}
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </section>

              {/* 🟤 SECTION 7: LOCALITY & COMMUTE */}
              <section className="space-y-8">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" /> Neighborhood Intelligence
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {MOCK_PROPERTY.locality.map((place, i) => (
                      <Card key={i} className="p-6 border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 flex flex-col gap-3">
                         <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary border">
                            <place.icon className="w-5 h-5" />
                         </div>
                         <div className="space-y-0.5">
                            <p className="font-black text-sm text-slate-900 leading-tight">{place.label}</p>
                            <p className="text-[10px] font-black text-primary uppercase">{place.dist} Drive</p>
                         </div>
                      </Card>
                    ))}
                 </div>
              </section>

              {/* ⚫ SECTION 8: MAP VIEW */}
              <section className="space-y-6">
                 <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden h-96 relative">
                    <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center text-center p-12">
                       <MapPin className="w-16 h-16 text-primary opacity-20 mb-4" />
                       <p className="font-black text-slate-400 uppercase tracking-widest mb-4">Interactive Geo-Spatial View</p>
                       <Button variant="outline" className="rounded-xl border-2 font-black uppercase text-[10px] tracking-widest bg-white/50 backdrop-blur-md">Load Map Data</Button>
                    </div>
                    <div className="absolute top-8 left-8 bg-slate-900 text-white p-6 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/10 space-y-1">
                       <p className="text-[8px] font-black uppercase text-primary">Coordinates Synced</p>
                       <p className="text-xs font-mono font-bold">12.9716° N, 77.5946° E</p>
                    </div>
                 </Card>
              </section>

              {/* 🟢 SECTION 9: PRICE TREND */}
              <section className="space-y-8">
                 <div className="flex justify-between items-center px-1">
                    <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                       <TrendingUp className="w-6 h-6 text-primary" /> Market Trajectory
                    </h3>
                    <Badge variant="outline" className="border-primary/20 text-primary font-black uppercase text-[9px] px-3 py-1 bg-primary/5">
                       Local Appreciation: +12% YoY
                    </Badge>
                 </div>
                 <Card className="border-none shadow-xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden">
                    <div className="h-64 w-full">
                       <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={MOCK_PROPERTY.trendData}>
                             <defs>
                                <linearGradient id="colorPrice" x1="0" x1="0" x2="0" y2="1">
                                   <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                                   <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" />
                             <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#64748b'}} />
                             <YAxis hide />
                             <RechartsTooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}} />
                             <Area type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                          </AreaChart>
                       </ResponsiveContainer>
                    </div>
                    <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                             <Brain className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-[10px] font-black uppercase text-slate-400">AI Intelligence</p>
                             <p className="text-xs font-bold text-slate-700">Projected 2026 exit price: ₹ 1.55 Cr+</p>
                          </div>
                       </div>
                       <Button variant="ghost" className="rounded-xl h-10 px-6 font-black uppercase text-[9px] tracking-widest text-primary hover:bg-primary/5">Detailed ROI Report <ChevronRight className="w-4 h-4 ml-2" /></Button>
                    </div>
                 </Card>
              </section>

              {/* 🔵 SECTION 10: OWNER / RESPONSIBLE PERSON */}
              <section className="space-y-6">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <UserCheck className="w-6 h-6 text-primary" /> Verified Ownership
                 </h3>
                 <Card className="border-none shadow-2xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                    <div className="p-10 flex flex-col md:flex-row items-center gap-10">
                       <div className="relative w-32 h-32 shrink-0">
                          <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                          <div className="relative w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl">
                             <Image src="https://picsum.photos/seed/owner1/400/400" fill alt="Owner" className="object-cover" />
                          </div>
                          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-2xl border-4 border-white flex items-center justify-center text-white shadow-xl">
                             <ShieldCheck className="w-5 h-5" />
                          </div>
                       </div>
                       <div className="flex-1 text-center md:text-left space-y-4">
                          <div className="space-y-1">
                             <h4 className="text-3xl font-black text-slate-900 tracking-tight">Rahul Sharma</h4>
                             <p className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                                <Building2 className="w-3.5 h-3.5" /> Verified Owner • Member since 2022
                             </p>
                          </div>
                          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                             <div className="p-3 bg-slate-50 rounded-2xl border flex items-center gap-3">
                                <Phone className="w-4 h-4 text-emerald-600" />
                                <span className="font-black text-sm text-slate-900">+91 XXXX XXXX</span>
                                <Badge className="bg-primary text-white border-none text-[8px] font-black uppercase cursor-pointer" onClick={() => handleLeadAction('unlock')}>Unlock</Badge>
                             </div>
                             <Button variant="outline" className="h-11 rounded-xl border-2 font-black uppercase text-[10px] tracking-widest gap-2">
                                <MessageCircle className="w-4 h-4 text-primary" /> Message Owner
                             </Button>
                          </div>
                       </div>
                    </div>
                    <div className="bg-slate-900 p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                             <Star className="w-5 h-5 text-primary fill-current" />
                          </div>
                          <p className="text-white text-sm font-bold">Recommended: Connect with a PropNavX RM for negotiation support.</p>
                       </div>
                       <Button className="h-11 px-8 rounded-xl font-black uppercase text-[9px] tracking-[0.2em] shadow-xl">Assign RM Now</Button>
                    </div>
                 </Card>
              </section>

              {/* 🟣 SECTION 11: PROPERTY DOCUMENTS */}
              <section className="space-y-6">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" /> Compliance & Documents
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { l: "RERA Certificate", s: "Verified", i: FileText },
                      { l: "Ownership Deed", s: "In Vault", i: Landmark },
                      { l: "Tax Clearances", s: "Pending Scan", i: Zap },
                      { l: "Approval Plan", s: "Authority Verified", i: CheckCircle2 }
                    ].map((doc, i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-primary/20 transition-all group">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                               <doc.i className="w-5 h-5" />
                            </div>
                            <div>
                               <p className="font-black text-sm text-slate-900">{doc.l}</p>
                               <p className="text-[9px] font-black uppercase text-primary tracking-widest">{doc.s}</p>
                            </div>
                         </div>
                         <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-slate-50">
                            <Download className="w-5 h-5 text-slate-300" />
                         </Button>
                      </div>
                    ))}
                 </div>
              </section>

              {/* 🔴 SECTION 12: BUILDER DETAILS */}
              <section className="space-y-8">
                 <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-primary" /> Builder Reputation
                 </h3>
                 <Card className="border-none shadow-xl rounded-[3rem] bg-white ring-1 ring-slate-100 overflow-hidden">
                    <div className="p-10 flex flex-col md:flex-row gap-10 items-start">
                       <div className="w-24 h-24 bg-slate-50 rounded-3xl border-2 flex items-center justify-center p-4 relative shrink-0">
                          <Image src="https://picsum.photos/seed/prestige/200/200" fill alt="Builder" className="object-contain p-4" />
                       </div>
                       <div className="flex-1 space-y-6">
                          <div className="space-y-1">
                             <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{MOCK_PROPERTY.builder.name}</h4>
                             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Industry Leader • {MOCK_PROPERTY.builder.experience} Experience</p>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                             {[
                               { l: "Total Units", v: MOCK_PROPERTY.builder.totalUnits },
                               { l: "Planned Floors", v: MOCK_PROPERTY.builder.floors },
                               { l: "Units Available", v: MOCK_PROPERTY.builder.available, highlight: true },
                               { l: "Units Sold", v: MOCK_PROPERTY.builder.sold }
                             ].map((stat, i) => (
                               <div key={i} className="space-y-1">
                                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">{stat.l}</p>
                                  <p className={cn("text-lg font-black", stat.highlight ? "text-primary" : "text-slate-900")}>{stat.v}</p>
                               </div>
                             ))}
                          </div>
                          <p className="text-sm text-slate-500 font-medium leading-relaxed border-t pt-6">
                             Inventory Status: <span className="font-black text-slate-900 uppercase">{MOCK_PROPERTY.builder.inventory}</span>. High demand project with consistent construction quality audits.
                          </p>
                       </div>
                    </div>
                 </Card>
              </section>

           </div>

           {/* RIGHT COLUMN: STICKY RAIL */}
           <aside className="lg:col-span-4 hidden lg:block sticky top-32 space-y-8">
              <Card className="border-none shadow-2xl rounded-[3rem] bg-white ring-1 ring-slate-100 p-8 space-y-8">
                 <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Transaction Center</p>
                    <h4 className="text-2xl font-black text-slate-900">Immediate Action</h4>
                 </div>
                 
                 <div className="space-y-4">
                    <Button 
                      onClick={() => handleLeadAction('call')}
                      className="w-full h-20 rounded-[2.5rem] bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-xs tracking-[0.2em] shadow-3xl transition-all active:scale-95"
                    >
                       Contact RM <ArrowRight className="w-5 h-5 ml-3" />
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full h-16 rounded-2xl border-2 font-black uppercase text-xs tracking-widest text-primary border-primary/10 bg-primary/5 hover:bg-primary/10"
                      onClick={() => handleLeadAction('visit')}
                    >
                       Arrange Site Visit
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full h-16 rounded-2xl border-2 font-black uppercase text-xs tracking-widest text-slate-500 border-slate-100 hover:bg-slate-50"
                      onClick={() => handleLeadAction('info')}
                    >
                       Request Callback
                    </Button>
                 </div>

                 <div className="pt-8 border-t space-y-6">
                    <div className="flex items-center gap-4 group cursor-default">
                       <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center border border-emerald-100 group-hover:scale-110 transition-transform">
                          <ShieldCheck className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black uppercase text-slate-400">Security Guarantee</p>
                          <p className="text-xs font-bold text-slate-700">100% Verified Legal Documents</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 group cursor-default">
                       <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center border border-primary/10 group-hover:scale-110 transition-transform">
                          <CheckCircle2 className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black uppercase text-slate-400">Zero Spam Shield</p>
                          <p className="text-xs font-bold text-slate-700">Only verified professionals</p>
                       </div>
                    </div>
                 </div>
              </Card>

              {/* Market Comparison Card */}
              <div className="p-10 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                    <TrendingUp className="w-32 h-32" />
                 </div>
                 <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/60 mb-6">Market Insight</h5>
                 <div className="space-y-6 relative z-10">
                    <p className="text-2xl font-black font-headline leading-tight">This project is priced <span className="underline decoration-accent underline-offset-4">8% below</span> locality average.</p>
                    <Button variant="outline" className="w-full h-11 rounded-xl bg-white/10 border-white/20 text-white font-black uppercase text-[9px] tracking-widest backdrop-blur-md">View Comparison Data</Button>
                 </div>
              </div>
           </aside>
        </div>
      </div>

      {/* 🟡 SECTION 13: STICKY ACTION PANEL (MOBILE) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t p-4 flex gap-3 shadow-3xl animate-in slide-in-from-bottom-10 duration-500">
         <Button 
           className="flex-1 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl bg-slate-900"
           onClick={() => handleLeadAction('call')}
         >
            Contact RM
         </Button>
         <Button 
           variant="outline" 
           className="flex-1 h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest text-primary border-primary/20 bg-primary/5"
           onClick={() => handleLeadAction('visit')}
         >
            Arrange Tour
         </Button>
         <Button 
           variant="outline" 
           size="icon" 
           className="h-14 w-14 rounded-2xl border-2 shrink-0"
           onClick={() => handleLeadAction('info')}
         >
            <Phone className="w-5 h-5 text-slate-400" />
         </Button>
      </div>

      {/* LEAD CAPTURE SYSTEM */}
      <LeadCaptureDialog 
        isOpen={isLeadCaptureOpen} 
        onOpenChange={setIsLeadCaptureOpen} 
        actionType={leadActionType}
        propertyId={MOCK_PROPERTY.id}
        propertyName={MOCK_PROPERTY.name}
      />
    </div>
  );
}
