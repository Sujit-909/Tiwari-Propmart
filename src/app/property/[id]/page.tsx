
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
              <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500 hover:text-primary transition-all">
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

        {/* 🟢 SECTION 1: HERO OVERVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4">
                 <div className="flex flex-wrap items-center gap-3">
                    <Badge className="bg-emerald-600 text-white border-none font-black text-[10px] uppercase px-3 py-1">Verified Asset</Badge>
                    <Badge className="bg-primary text-white border-none font-black text-[10px] uppercase px-3 py-1">RERA Registered</Badge>
                    <div className={cn("flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase border", MOCK_PROPERTY.risk === 'Low' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-amber-600 bg-amber-50 border-amber-100')}>
                       <div className={cn("w-1.5 h-1.5 rounded-full", MOCK_PROPERTY.risk === 'Low' ? 'bg-emerald-600' : 'bg-amber-600')} />
                       {MOCK_PROPERTY.risk} Market Risk
                    </div>
                 </div>
                 <div className="space-y-1">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none uppercase">{MOCK_PROPERTY.name}</h1>
                    <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                       <MapPin className="w-4 h-4 text-primary" /> {MOCK_PROPERTY.address}
                    </div>
                 </div>
              </div>

              <div className="flex flex-wrap items-end gap-10 py-8 border-y border-slate-100 bg-white/50 rounded-2xl px-6">
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Investment Valuation</p>
                    <p className="text-4xl font-black text-primary tracking-tighter">{MOCK_PROPERTY.price}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{MOCK_PROPERTY.avgPrice}</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Listing Range</p>
                    <p className="text-xl font-black text-slate-900 tracking-tight">{MOCK_PROPERTY.priceRange}</p>
                 </div>
              </div>
           </div>

           <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-32">
              <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                 <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Property Status</p>
                    <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase px-4 py-1.5 rounded-full">Available Now</Badge>
                 </div>
                 <Button 
                   onClick={() => handleLeadAction('call')}
                   className="w-full h-16 rounded-[2rem] bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-xs tracking-[0.2em] shadow-3xl transition-all active:scale-95"
                 >
                    Contact Elite RM <ArrowRight className="w-4 h-4 ml-3" />
                 </Button>
                 <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2" onClick={() => handleLeadAction('visit')}>
                       <Calendar className="w-4 h-4" /> Book Tour
                    </Button>
                    <Button variant="outline" className="h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2">
                       <MessageCircle className="w-4 h-4" /> WhatsApp
                    </Button>
                 </div>
              </Card>
           </div>
        </section>

        {/* 🟡 SECTION 2: VISUAL ARTIFACTS (GALLERY) */}
        <section className="space-y-6">
           <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white ring-1 ring-slate-100">
              <Tabs defaultValue="all" className="w-full">
                 <div className="p-6 bg-slate-50/50 border-b flex flex-col sm:flex-row justify-between items-center gap-4">
                    <TabsList className="bg-white p-1 rounded-2xl border h-12 shadow-sm shrink-0">
                       <TabsTrigger value="all" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Master Gallery</TabsTrigger>
                       <TabsTrigger value="amenities" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Amenities</TabsTrigger>
                       <TabsTrigger value="loc" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Surroundings</TabsTrigger>
                       <TabsTrigger value="videos" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2">
                          <Video className="w-3.5 h-3.5 text-primary" /> Cinematic Tour
                       </TabsTrigger>
                    </TabsList>
                    <div className="flex gap-2">
                       <Badge variant="outline" className="bg-white text-slate-500 font-black text-[9px] uppercase border-slate-100 px-4 py-1.5 rounded-full">RAW HDR</Badge>
                       <Badge variant="outline" className="bg-white text-slate-500 font-black text-[9px] uppercase border-slate-100 px-4 py-1.5 rounded-full">Virtual Twin</Badge>
                    </div>
                 </div>
                 <div className="relative aspect-video w-full bg-slate-100">
                    <TabsContent value="all" className="m-0 h-full">
                       <Image src="https://picsum.photos/seed/prop-details-hero/1600/900" fill alt="Hero" className="object-cover" />
                    </TabsContent>
                    <TabsContent value="videos" className="m-0 h-full flex flex-col items-center justify-center p-12 text-center bg-slate-900 text-white">
                        <div className="w-24 h-24 bg-primary/20 rounded-[2rem] flex items-center justify-center mb-6 border border-white/10 shadow-2xl animate-pulse">
                           <Video className="w-10 h-10 text-primary" />
                        </div>
                        <h4 className="text-3xl font-black uppercase tracking-tight mb-2">360° Immersive Walkthrough</h4>
                        <p className="text-slate-400 max-w-sm font-medium mb-10 leading-relaxed italic">"Take a digital tour from the comfort of your office. Audited HDR quality."</p>
                        <Button className="h-14 px-12 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/30">Launch Virtual Tour</Button>
                    </TabsContent>
                 </div>
              </Tabs>
           </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-8 space-y-16">
              
              {/* 🔵 SECTION 3: CORE ATTRIBUTES */}
              <section className="space-y-8">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                       <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight">Core Attributes</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {[
                      { l: "Built-up Area", v: MOCK_PROPERTY.area, i: Maximize2 },
                      { l: "Room Configuration", v: MOCK_PROPERTY.config, i: Bed },
                      { l: "Bathroom Ratio", v: `${MOCK_PROPERTY.bathrooms} Units`, i: Bath },
                      { l: "Balcony Access", v: MOCK_PROPERTY.balcony, i: Layers },
                      { l: "Furnishing Artifacts", v: MOCK_PROPERTY.furnishing, i: Palette },
                      { l: "Possession Timeline", v: MOCK_PROPERTY.possession, i: Clock }
                    ].map((item, i) => (
                      <Card key={i} className="p-6 border-none shadow-sm rounded-[2rem] bg-white ring-1 ring-slate-100 group hover:shadow-xl hover:ring-primary/20 transition-all duration-500">
                         <item.i className="w-7 h-7 text-primary mb-4 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">{item.l}</p>
                         <p className="text-base font-black text-slate-900 tracking-tight">{item.v}</p>
                      </Card>
                    ))}
                 </div>
              </section>

              {/* 🟣 SECTION 4: ASSET NARRATIVE */}
              <section className="space-y-8">
                 <div className="space-y-4">
                    <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                       <FileText className="w-7 h-7 text-primary" /> Asset Narrative
                    </h3>
                    <div className="p-8 bg-white rounded-[2.5rem] ring-1 ring-slate-100 shadow-lg relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-6 opacity-[0.03]"><FileText className="w-32 h-32" /></div>
                       <p className="text-slate-600 leading-relaxed text-lg font-medium italic relative z-10">"{MOCK_PROPERTY.description}"</p>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white ring-1 ring-slate-100">
                       <CardHeader className="bg-slate-900 border-b p-6">
                          <CardTitle className="text-[10px] uppercase tracking-widest font-black text-primary">Technical Specs Ledger</CardTitle>
                       </CardHeader>
                       <div className="p-0">
                          <table className="w-full text-sm">
                             <tbody className="divide-y divide-slate-50">
                                {[
                                  { k: "Building Class", v: "Grade A Residential" },
                                  { k: "Macro Locality", v: "West Mumbai Hub" },
                                  { k: "Property Age", v: "Brand New Launch" },
                                  { k: "Inventory Status", v: "Limited Collection" }
                                ].map((row, i) => (
                                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                                     <td className="py-4 pl-8 font-bold text-slate-400 uppercase text-[9px] tracking-widest w-1/2">{row.k}</td>
                                     <td className="py-4 pr-8 font-black text-slate-900 text-xs text-right">{row.v}</td>
                                  </tr>
                                ))}
                             </tbody>
                          </table>
                       </div>
                    </Card>
                    <div className="space-y-4">
                       <h4 className="text-[11px] font-black uppercase text-slate-400 tracking-[0.2em] px-1">Furnishing Artifacts</h4>
                       <div className="flex flex-wrap gap-2">
                          {MOCK_PROPERTY.furnishingDetails.map(item => (
                             <div key={item} className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 font-bold text-[10px] uppercase transition-all hover:shadow-md">
                                <CheckCircle2 className="w-3.5 h-3.5" /> {item}
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </section>

              {/* 🔴 SECTION 5: LIFESTYLE & AMENITIES */}
              <section className="space-y-12">
                 <div className="flex items-center justify-between px-1">
                    <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                       <Sparkles className="w-7 h-7 text-primary" /> Integrated Lifestyle
                    </h3>
                    <Badge className="bg-primary/5 text-primary border-primary/20 px-4 py-1.5 font-black uppercase text-[9px] rounded-lg">45+ Total Amenities</Badge>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                    <div className="space-y-6">
                       <h4 className="text-[11px] font-black uppercase text-primary tracking-[0.25em] border-b pb-3 flex items-center gap-3">
                          <Dumbbell className="w-5 h-5" /> Performance & Vitality
                       </h4>
                       <div className="grid grid-cols-1 gap-4">
                          {MOCK_PROPERTY.amenities.sports.map(a => (
                            <div key={a} className="flex items-center justify-between group">
                               <div className="flex items-center gap-4 text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">
                                  <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" /> {a}
                               </div>
                               <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-primary transition-all translate-x-[-10px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                            </div>
                          ))}
                       </div>
                    </div>
                    <div className="space-y-6">
                       <h4 className="text-[11px] font-black uppercase text-emerald-600 tracking-[0.25em] border-b pb-3 flex items-center gap-3">
                          <ShieldAlert className="w-5 h-5" /> Safety & Surveillance
                       </h4>
                       <div className="grid grid-cols-1 gap-4">
                          {MOCK_PROPERTY.amenities.safety.map(a => (
                            <div key={a} className="flex items-center justify-between group">
                               <div className="flex items-center gap-4 text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">
                                  <div className="w-2 h-2 rounded-full bg-emerald-300 group-hover:bg-emerald-500 transition-colors" /> {a}
                               </div>
                               <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-emerald-500 transition-all translate-x-[-10px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </section>

              {/* 🟤 SECTION 6: NEIGHBORHOOD INTEL */}
              <section className="space-y-8">
                 <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                    <MapPin className="w-7 h-7 text-primary" /> Neighborhood Intel
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {MOCK_PROPERTY.locality.map((place, i) => (
                      <Card key={i} className="p-5 border-none shadow-sm rounded-[2rem] bg-white ring-1 ring-slate-100 flex items-center gap-5 group hover:shadow-xl transition-all duration-300">
                         <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary/5 transition-colors border border-slate-100 shrink-0">
                            <place.icon className="w-6 h-6" />
                         </div>
                         <div className="space-y-0.5">
                            <p className="font-black text-sm text-slate-900 leading-tight">{place.label}</p>
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest opacity-60">{place.dist} DRIVE</p>
                         </div>
                      </Card>
                    ))}
                 </div>
              </section>

              {/* 🟢 SECTION 7: ROI TRAJECTORY */}
              <section className="space-y-8">
                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-1">
                    <div className="space-y-1">
                       <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                          <TrendingUp className="w-7 h-7 text-primary" /> Investment Lifecycle
                       </h3>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-10">Historical Price Movement (₹ / Sq.ft)</p>
                    </div>
                    <Badge variant="outline" className="border-primary/20 text-primary font-black uppercase text-[10px] px-4 py-1.5 bg-primary/5 rounded-xl">
                       Platform Growth Forecast: +12.4%
                    </Badge>
                 </div>
                 <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:scale-110 transition-transform duration-1000"><TrendingUp className="w-64 h-64" /></div>
                    <div className="h-64 w-full relative z-10">
                       <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={MOCK_PROPERTY.trendData}>
                             <defs>
                                <linearGradient id="colorPrice" x1="0" x1="0" x2="0" y2="1">
                                   <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                   <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                             <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeights: 900, fill: '#94a3b8'}} dy={10} />
                             <YAxis hide />
                             <RechartsTooltip 
                                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '16px'}}
                                itemStyle={{fontSize: '12px', fontWeights: '900'}}
                                labelStyle={{fontSize: '10px', fontWeights: '900', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase'}}
                             />
                             <Area type="monotone" name="Valuation" dataKey="price" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" animationDuration={2000} />
                          </AreaChart>
                       </ResponsiveContainer>
                    </div>
                    <div className="mt-10 pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-10">
                       <div className="flex items-center gap-6">
                          <div className="w-14 h-14 bg-primary/5 rounded-[1.5rem] flex items-center justify-center text-primary shadow-inner border border-primary/10">
                             <Brain className="w-8 h-8" />
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">AI Intelligence</p>
                             <p className="text-sm font-black text-slate-700">Projected 2027 Resale: <span className="text-primary tracking-tight">₹ 1.65 Cr+</span></p>
                          </div>
                       </div>
                       <div className="flex gap-3">
                          <Button variant="outline" className="h-12 px-8 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest gap-2">
                             <Calculator className="w-4 h-4" /> Run ROI Analysis
                          </Button>
                       </div>
                    </div>
                 </Card>
              </section>

           </div>

           {/* COLUMN 3: TRANSACTION STACK (STICKY) */}
           <aside className="lg:col-span-4 hidden lg:block sticky top-32 space-y-8">
              <Card className="border-none shadow-3xl rounded-[3rem] bg-white ring-1 ring-slate-100 p-10 space-y-10">
                 <div className="space-y-1 text-center">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em]">Transaction Hub</p>
                    <h4 className="text-3xl font-black text-slate-900 tracking-tight">Immediate Connect</h4>
                 </div>
                 
                 <div className="space-y-4">
                    <Button 
                      onClick={() => handleLeadAction('call')}
                      className="w-full h-20 rounded-[2.5rem] bg-slate-900 hover:bg-slate-800 text-white font-black uppercase text-xs tracking-[0.2em] shadow-3xl transition-all active:scale-95 group"
                    >
                       Contact Owner <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <div className="grid grid-cols-1 gap-3">
                       <Button 
                         variant="outline" 
                         className="w-full h-16 rounded-2xl border-2 font-black uppercase text-xs tracking-widest text-primary border-primary/10 bg-primary/5 hover:bg-primary/10 gap-3"
                         onClick={() => handleLeadAction('visit')}
                       >
                          <Calendar className="w-5 h-5" /> Arrange Verified Tour
                       </Button>
                       <Button 
                         variant="outline" 
                         className="w-full h-16 rounded-2xl border-2 font-black uppercase text-xs tracking-widest text-slate-500 border-slate-100 hover:bg-slate-50 gap-3"
                         onClick={() => handleLeadAction('info')}
                       >
                          <Info className="w-5 h-5" /> Request Artifact Bundle
                       </Button>
                    </div>
                 </div>

                 <div className="pt-10 border-t space-y-8">
                    <div className="flex items-center gap-5 group cursor-default">
                       <div className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center border border-emerald-100 group-hover:scale-110 transition-all shadow-sm">
                          <ShieldCheck className="w-7 h-7" />
                       </div>
                       <div>
                          <p className="text-[11px] font-black uppercase text-slate-400 tracking-widest mb-1">Privacy Guarantee</p>
                          <p className="text-sm font-black text-slate-900 leading-tight">100% Vetted Legal Artifacts</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-5 group cursor-default">
                       <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center border border-primary/10 group-hover:scale-110 transition-all shadow-sm">
                          <CheckCircle2 className="w-7 h-7" />
                       </div>
                       <div>
                          <p className="text-[11px] font-black uppercase text-slate-400 tracking-widest mb-1">Platform verified</p>
                          <p className="text-sm font-black text-slate-900 leading-tight">No Brokerage Channel</p>
                       </div>
                    </div>
                 </div>
              </Card>

              {/* Contextual Market Card */}
              <div className="p-10 bg-primary rounded-[3.5rem] text-white shadow-3xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                    <Layers className="w-32 h-32" />
                 </div>
                 <h5 className="text-[11px] font-black uppercase tracking-[0.3em] text-white/50 mb-8 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" /> Market Intelligence
                 </h5>
                 <div className="space-y-8 relative z-10">
                    <p className="text-3xl font-black font-headline leading-tight tracking-tight">This asset is priced <span className="underline decoration-accent decoration-4 underline-offset-8">8% below</span> corridor average.</p>
                    <Link href="/insights" className="block">
                       <Button variant="outline" className="w-full h-14 rounded-2xl bg-white/10 border-white/20 text-white font-black uppercase text-[10px] tracking-widest backdrop-blur-md hover:bg-white/20">View Comparative Analytics</Button>
                    </Link>
                 </div>
              </div>
           </aside>
        </div>
      </div>

      {/* 🟢 MOBILE STICKY ACTION PANEL */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t p-4 flex gap-3 shadow-3xl animate-in slide-in-from-bottom-10 duration-500">
         <Button 
           className="flex-[2] h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl bg-slate-900"
           onClick={() => handleLeadAction('call')}
         >
            Contact Owner
         </Button>
         <Button 
           variant="outline" 
           className="flex-[1.5] h-14 rounded-2xl border-2 font-black uppercase text-[10px] tracking-widest text-primary border-primary/20 bg-primary/5"
           onClick={() => handleLeadAction('visit')}
         >
            Schedule Visit
         </Button>
         <Button 
           variant="outline" 
           size="icon" 
           className="h-14 w-14 rounded-2xl border-2 shrink-0 bg-white text-slate-400"
           onClick={() => handleLeadAction('info')}
         >
            <Phone className="w-5 h-5" />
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
