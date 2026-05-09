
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
  Heart,
  Calculator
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
  listingType: "Sale", // Can be "Rent"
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
  // Rental specific
  rent: "₹ 45,000",
  deposit: "₹ 1,50,000",
  maintenance: "₹ 3,500",
  leaseDuration: "11 Months",
  noticePeriod: "1 Month",
  rules: ["No Pets", "Vegetarian Preferred", "No Late Night Parties"],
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

  const isRental = MOCK_PROPERTY.listingType === "Rent";

  return (
    <div className="min-h-screen bg-slate-50/50 pt-24 pb-32">
      <div className="container px-4 max-w-7xl mx-auto space-y-8">
        
        {/* TOP NAVIGATION & ACTIONS */}
        <div className="flex justify-between items-center">
           <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500 hover:text-primary transition-all" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4" /> Back
           </Button>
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
           </div>
        </div>

        {/* 🟢 SECTION 1: HERO OVERVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4">
                 <div className="flex flex-wrap items-center gap-3">
                    <Badge className="bg-emerald-600 text-white border-none font-black text-[10px] uppercase px-3 py-1">{isRental ? 'Verified Owner' : 'Verified Asset'}</Badge>
                    <Badge className="bg-primary text-white border-none font-black text-[10px] uppercase px-3 py-1">{isRental ? 'Instant Move-in' : 'RERA Registered'}</Badge>
                    <div className={cn("flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase border", MOCK_PROPERTY.risk === 'Low' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-amber-600 bg-amber-50 border-amber-100')}>
                       <div className={cn("w-1.5 h-1.5 rounded-full", MOCK_PROPERTY.risk === 'Low' ? 'bg-emerald-600' : 'bg-amber-600')} />
                       {isRental ? 'Policy Verified' : `${MOCK_PROPERTY.risk} Market Risk`}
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
                 {isRental ? (
                    <>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Monthly Rent</p>
                          <p className="text-4xl font-black text-primary tracking-tighter">{MOCK_PROPERTY.rent}<span className="text-lg font-bold">/mo</span></p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">+ {MOCK_PROPERTY.maintenance} Maintenance</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Security Deposit</p>
                          <p className="text-xl font-black text-slate-900 tracking-tight">{MOCK_PROPERTY.deposit}</p>
                       </div>
                    </>
                 ) : (
                    <>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Investment Valuation</p>
                          <p className="text-4xl font-black text-primary tracking-tighter">{MOCK_PROPERTY.price}</p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">{MOCK_PROPERTY.avgPrice}</p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Listing Range</p>
                          <p className="text-xl font-black text-slate-900 tracking-tight">{MOCK_PROPERTY.priceRange}</p>
                       </div>
                    </>
                 )}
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
                    {isRental ? 'Connect with Owner' : 'Contact Elite RM'} <ArrowRight className="w-4 h-4 ml-3" />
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

              {isRental && (
                 <Card className="border-none shadow-xl rounded-[2.5rem] bg-primary/5 p-8 border-2 border-dashed border-primary/20">
                    <div className="space-y-4">
                       <div className="flex items-center gap-3">
                          <Calculator className="w-5 h-5 text-primary" />
                          <h4 className="text-sm font-black uppercase text-slate-900 tracking-tight">Move-in Cost Plan</h4>
                       </div>
                       <div className="space-y-2">
                          <div className="flex justify-between text-xs font-medium text-slate-500">
                             <span>1st Month Rent</span>
                             <span>{MOCK_PROPERTY.rent}</span>
                          </div>
                          <div className="flex justify-between text-xs font-medium text-slate-500">
                             <span>Security Deposit</span>
                             <span>{MOCK_PROPERTY.deposit}</span>
                          </div>
                          <div className="flex justify-between text-xs font-medium text-slate-500">
                             <span>Maintenance</span>
                             <span>{MOCK_PROPERTY.maintenance}</span>
                          </div>
                          <div className="pt-2 border-t flex justify-between text-sm font-black text-primary">
                             <span>Estimated Total</span>
                             <span>₹ 1,98,500</span>
                          </div>
                       </div>
                    </div>
                 </Card>
              )}
           </div>
        </section>

        {/* 🟡 SECTION 2: VISUAL ARTIFACTS */}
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
                 </div>
                 <div className="relative aspect-video w-full bg-slate-100">
                    <TabsContent value="all" className="m-0 h-full">
                       <Image src="https://picsum.photos/seed/prop-details-hero/1600/900" fill alt="Hero" className="object-cover" />
                    </TabsContent>
                 </div>
              </Tabs>
           </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-8 space-y-16">
              
              {/* 🔵 SECTION 3: ATTRIBUTES */}
              <section className="space-y-8">
                 <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                    <Zap className="w-7 h-7 text-primary" /> {isRental ? 'Living Standards' : 'Core Attributes'}
                 </h3>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {[
                      { l: "Built-up Area", v: MOCK_PROPERTY.area, i: Maximize2 },
                      { l: "Room Configuration", v: MOCK_PROPERTY.config, i: Bed },
                      { l: "Bathroom Ratio", v: `${MOCK_PROPERTY.bathrooms} Units`, i: Bath },
                      { l: "Furnishing Status", v: MOCK_PROPERTY.furnishing, i: Palette },
                      { l: isRental ? "Lease Duration" : "Possession", v: isRental ? MOCK_PROPERTY.leaseDuration : MOCK_PROPERTY.possession, i: Clock },
                      { l: isRental ? "Notice Period" : "Age", v: isRental ? MOCK_PROPERTY.noticePeriod : 'New', i: Calendar }
                    ].map((item, i) => (
                      <Card key={i} className="p-6 border-none shadow-sm rounded-[2rem] bg-white ring-1 ring-slate-100 group hover:shadow-xl transition-all duration-500">
                         <item.i className="w-7 h-7 text-primary mb-4 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{item.l}</p>
                         <p className="text-base font-black text-slate-900 tracking-tight">{item.v}</p>
                      </Card>
                    ))}
                 </div>
              </section>

              {/* 🔴 SECTION 4: POLICIES (RENTAL SPECIFIC) */}
              {isRental && (
                 <section className="space-y-8">
                    <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                       <ShieldAlert className="w-7 h-7 text-primary" /> House Rules & Policies
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <Card className="p-8 bg-white rounded-[2.5rem] ring-1 ring-slate-100 shadow-lg">
                          <div className="space-y-4">
                             {MOCK_PROPERTY.rules.map(rule => (
                                <div key={rule} className="flex items-center gap-4 text-sm font-bold text-slate-600">
                                   <div className="w-2 h-2 rounded-full bg-primary" />
                                   {rule}
                                </div>
                             ))}
                          </div>
                       </Card>
                       <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] flex flex-col justify-center space-y-4">
                          <div className="flex items-center gap-3 text-primary">
                             <Sparkles className="w-6 h-6" />
                             <span className="text-[10px] font-black uppercase tracking-widest">Ecosystem Assist</span>
                          </div>
                          <h4 className="text-xl font-black leading-tight">Professional Rental Agreement Facilitation</h4>
                          <p className="text-xs text-slate-400 font-medium leading-relaxed">We provide end-to-end support for digital signing and e-stamping of your lease contract.</p>
                          <Button size="sm" variant="outline" className="w-fit h-10 rounded-xl border-white/20 text-white font-black uppercase text-[10px] tracking-widest">Explore Plans</Button>
                       </div>
                    </div>
                 </section>
              )}

              {/* 🔵 SECTION 5: NEIGHBORHOOD */}
              <section className="space-y-8">
                 <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                    <MapPin className="w-7 h-7 text-primary" /> Neighborhood Intel
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {MOCK_PROPERTY.locality.map((place, i) => (
                      <Card key={i} className="p-5 border-none shadow-sm rounded-[2rem] bg-white ring-1 ring-slate-100 flex items-center gap-5 group hover:shadow-xl transition-all duration-300">
                         <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary border border-slate-100 shrink-0">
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

           </div>

           {/* COLUMN 3: SIDEBAR */}
           <aside className="lg:col-span-4 space-y-8">
              {!isRental && (
                 <Card className="p-10 bg-slate-900 text-white rounded-[3.5rem] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                       <TrendingUp className="w-32 h-32" />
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
                 </Card>
              )}
              
              <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100">
                 <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">Ecosystem Guarantee</h4>
                 <div className="space-y-8">
                    <div className="flex items-start gap-5">
                       <ShieldCheck className="w-10 h-10 text-emerald-500 shrink-0" />
                       <div>
                          <p className="text-sm font-black text-slate-900 leading-none mb-1 uppercase tracking-tight">Identity Vetted</p>
                          <p className="text-xs text-slate-500 leading-relaxed">Owner profile and property documentation have been physically verified by our audit desk.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-5">
                       <CheckCircle2 className="w-10 h-10 text-primary shrink-0" />
                       <div>
                          <p className="text-sm font-black text-slate-900 leading-none mb-1 uppercase tracking-tight">Legal Safeguard</p>
                          <p className="text-xs text-slate-500 leading-relaxed">Transaction facilitation handled by verified institutional professionals.</p>
                       </div>
                    </div>
                 </div>
              </Card>
           </aside>
        </div>
      </div>

      {/* LEAD CAPTURE */}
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
