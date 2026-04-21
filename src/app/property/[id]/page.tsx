"use client";

import { useState, use } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
  Sparkles
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import TourScheduler from '@/components/property/TourScheduler';
import LeadCaptureDialog, { LeadActionType } from '@/components/shared/LeadCaptureDialog';

// Mock detailed data - representing a unit that would be fetched via API
const PROPERTY_DATA = {
  id: "PV10241",
  name: "Oberoi Sky City - Penthouse Edition",
  type: "Residential Apartment",
  config: "4 BHK + Maid's Room",
  status: "Under Construction",
  possession: "Dec 2026",
  address: "Western Express Highway, Borivali East, Mumbai",
  area: "2,850 sq.ft",
  floor: "58th of 64",
  price: "12.5 Cr",
  priceSqFt: "₹ 43,850",
  maintenance: "₹ 15,000 / mo",
  emi: "₹ 8.5L / mo",
  developer: "Oberoi Realty",
  verified: true,
  rera: "P51800003582",
  rating: 4.9,
  matchScore: 98,
  aiReason: "High-floor units in this tower have seen 12% annual appreciation. Perfectly matches your portfolio strategy for luxury assets in North Mumbai hub.",
  amenities: [
    { label: "Olympics-size Pool", icon: Zap },
    { label: "Elite Clubhouse", icon: LayoutGrid },
    { label: "24/7 Smart Security", icon: ShieldCheck },
    { label: "Concierge Desk", icon: Star }
  ],
  connectivity: [
    { label: "Metro Station", distance: "0.2 km", icon: Train },
    { label: "WE Highway", distance: "0.1 km", icon: Building2 },
    { label: "Airport", distance: "12 km", icon: Target },
    { label: "Premium Schools", distance: "1.5 km", icon: School }
  ],
  description: "Experience the pinnacle of urban luxury at Sky City. This limited edition penthouse offers 270-degree views of the national park and the city skyline. Designed for the global elite, every inch reflects Oberoi's legacy of excellence and transparency.",
  images: [
    "https://picsum.photos/seed/pdet1/1200/800",
    "https://picsum.photos/seed/pdet2/1200/800",
    "https://picsum.photos/seed/pdet3/1200/800"
  ]
};

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [activeMedia, setActiveTab] = useState('photos');
  const [revealedContact, setRevealedContact] = useState(false);
  
  // Lead Capture Interception
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [leadActionType, setLeadActionType] = useState<LeadActionType>('unlock');

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  const handleRevealContact = () => {
    // Intercept with Lead Capture
    setLeadActionType('unlock');
    setIsLeadCaptureOpen(true);
  };

  const handleLeadSuccess = () => {
    if (leadActionType === 'unlock') {
      setRevealedContact(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pt-24 pb-20">
      <div className="container px-4 max-7xl mx-auto">
        {/* BACK & ACTIONS BAR */}
        <div className="flex justify-between items-center mb-8">
          <Link href="/search">
            <Button variant="ghost" className="rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-slate-500 hover:text-primary">
              <ArrowLeft className="w-4 h-4" /> Back to Search
            </Button>
          </Link>
          <div className="flex gap-3">
             <Button variant="outline" size="icon" className="rounded-xl border-2 h-11 w-11 shadow-sm"><Share2 className="w-5 h-5" /></Button>
             <Button variant="outline" size="icon" className="rounded-xl border-2 h-11 w-11 shadow-sm"><CreditCard className="w-5 h-5" /></Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT COLUMN: MEDIA & INFO */}
          <div className="lg:col-span-8 space-y-12">
            <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white ring-1 ring-slate-100">
               <Tabs defaultValue="photos" className="w-full" onValueChange={setActiveTab}>
                  <div className="p-6 border-b flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
                    <TabsList className="bg-white p-1 rounded-2xl border h-12 shadow-sm">
                      <TabsTrigger value="photos" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest">Photos</TabsTrigger>
                      <TabsTrigger value="video" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2">
                        <Video className="w-3.5 h-3.5" /> Video
                      </TabsTrigger>
                      <TabsTrigger value="map" className="rounded-xl px-6 font-black uppercase text-[10px] tracking-widest gap-2">
                        <MapPin className="w-3.5 h-3.5" /> Map
                      </TabsTrigger>
                    </TabsList>
                    <Badge className="bg-primary text-white border-none font-black px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest shadow-lg">
                       {PROPERTY_DATA.matchScore}% Match
                    </Badge>
                  </div>

                  <div className="relative aspect-video w-full bg-slate-100">
                    <TabsContent value="photos" className="m-0 h-full">
                       <Image src={PROPERTY_DATA.images[0]} fill alt="Prop" className="object-cover" priority loading="eager" />
                    </TabsContent>
                    <TabsContent value="video" className="m-0 h-full flex items-center justify-center">
                       <div className="text-center space-y-4">
                          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto shadow-xl">
                             <Video className="w-10 h-10 text-primary" />
                          </div>
                          <Button className="rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">Load Virtual Tour</Button>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Immersive 3D Walkthrough</p>
                       </div>
                    </TabsContent>
                    <TabsContent value="map" className="m-0 h-full flex items-center justify-center">
                        <div className="text-center space-y-4">
                           <MapPin className="w-16 h-16 text-primary mx-auto opacity-20" />
                           <Button variant="outline" className="rounded-xl font-black uppercase text-[10px] tracking-widest border-2">Interactive Street Map</Button>
                        </div>
                    </TabsContent>
                  </div>
               </Tabs>
            </Card>

            {/* CORE INVESTMENT SPECS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Pricing Intel</p>
                  <h4 className="text-4xl font-black text-primary mb-1">₹ {PROPERTY_DATA.price}</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase">{PROPERTY_DATA.priceSqFt} / sq.ft</p>
                  <div className="mt-6 pt-6 border-t border-slate-50">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-bold uppercase tracking-tighter">Estimated EMI</span>
                      <span className="font-black text-slate-900">{PROPERTY_DATA.emi}</span>
                    </div>
                  </div>
               </Card>

               <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Space Matrix</p>
                  <h4 className="text-3xl font-black text-slate-900 mb-1">{PROPERTY_DATA.area}</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase">{PROPERTY_DATA.config}</p>
                  <div className="mt-6 pt-6 border-t border-slate-50">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-bold uppercase tracking-tighter">Floor Level</span>
                      <span className="font-black text-slate-900">{PROPERTY_DATA.floor}</span>
                    </div>
                  </div>
               </Card>

               <Card className="p-8 border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Trust Layer</p>
                  <div className="flex items-center gap-2 mb-2">
                     <ShieldCheck className="w-6 h-6 text-emerald-600" />
                     <h4 className="text-lg font-black text-slate-900 uppercase">Verified</h4>
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">RERA: {PROPERTY_DATA.rera}</p>
                  <div className="mt-6 pt-6 border-t border-slate-50">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-bold uppercase tracking-tighter">Possession</span>
                      <span className="font-black text-emerald-600">{PROPERTY_DATA.possession}</span>
                    </div>
                  </div>
               </Card>
            </div>

            {/* AI ADVISOR SECTION */}
            <Card className="p-10 border-none shadow-2xl rounded-[3rem] bg-primary text-white overflow-hidden relative">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Brain className="w-40 h-40" />
               </div>
               <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-accent" />
                    <h3 className="text-3xl font-black font-headline">AI Recommendation Logic</h3>
                  </div>
                  <p className="text-xl font-light leading-relaxed max-w-3xl italic">
                    "{PROPERTY_DATA.aiReason}"
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <Badge className="bg-white/20 text-white border-none px-4 py-1.5 rounded-xl font-black uppercase tracking-widest text-[10px]">
                        <TrendingUp className="w-4 h-4 mr-2" /> 12% Predicted ROI
                     </Badge>
                     <Badge className="bg-white/20 text-white border-none px-4 py-1.5 rounded-xl font-black uppercase tracking-widest text-[10px]">
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Verified Developer
                     </Badge>
                  </div>
               </div>
            </Card>

            {/* AMENITIES & DESCRIPTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="space-y-6">
                  <h4 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                     <LayoutGrid className="w-6 h-6 text-primary" /> Premium Amenities
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                     {PROPERTY_DATA.amenities.map((a, i) => (
                       <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border-2 border-slate-100 hover:border-primary/20 transition-all group">
                          <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                             <a.icon className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">{a.label}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <h4 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                     <FileText className="w-6 h-6 text-primary" /> Property Narrative
                  </h4>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {PROPERTY_DATA.description}
                  </p>
                  <div className="p-6 bg-slate-50 rounded-2xl border-2 border-dashed space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Connectivity Index</p>
                    <div className="grid grid-cols-2 gap-4">
                       {PROPERTY_DATA.connectivity.map((c, i) => (
                         <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                            <c.icon className="w-3.5 h-3.5 text-primary" /> {c.label} • {c.distance}
                         </div>
                       ))}
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ENGAGEMENT */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-32 space-y-8">
              {/* SMART SCHEDULER WIDGET */}
              <TourScheduler propertyId={PROPERTY_DATA.id} propertyName={PROPERTY_DATA.name} />

              {/* MASKED CONTACT WIDGET */}
              <Card className="border-none shadow-xl rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-8">
                 <h4 className="text-lg font-black uppercase tracking-tight">Direct Connect</h4>
                 <div className="space-y-4">
                    {!revealedContact ? (
                      <Button 
                        onClick={handleRevealContact}
                        className="w-full h-16 rounded-2xl bg-slate-900 hover:bg-slate-800 font-black text-[10px] uppercase tracking-widest gap-2 shadow-xl"
                      >
                         <ShieldCheck className="w-4 h-4" /> Reveal Verified Contact
                      </Button>
                    ) : (
                      <div className="space-y-4 animate-in fade-in zoom-in-95">
                         <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                               <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                                  <Phone className="w-5 h-5" />
                               </div>
                               <span className="font-black text-sm text-slate-900">+91 98XXX X1241</span>
                            </div>
                            <Badge className="bg-emerald-600 text-white border-none text-[8px] font-black uppercase">Active</Badge>
                         </div>
                         <div className="grid grid-cols-2 gap-3">
                            <Link href={WHATSAPP_URL} target="_blank" className="flex-1">
                              <Button variant="outline" className="w-full h-12 rounded-xl border-2 gap-2 text-emerald-600 border-emerald-100 hover:bg-emerald-50">
                                 <MessageCircle className="w-4 h-4 fill-emerald-600/10" /> WhatsApp
                              </Button>
                            </Link>
                            <Button variant="outline" className="flex-1 h-12 rounded-xl border-2 gap-2 text-primary border-primary/20">
                               <Phone className="w-4 h-4" /> Call Now
                            </Button>
                         </div>
                      </div>
                    )}
                 </div>

                 <div className="pt-6 border-t space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Platform Assurance</p>
                    <div className="space-y-3">
                       <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Zero Spam calls guaranteed
                       </div>
                       <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Direct connect with verified agent
                       </div>
                    </div>
                 </div>
              </Card>

              {/* MARKET CONTEXT PANEL */}
              <div className="p-10 bg-slate-900 text-white rounded-[3rem] shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform" />
                 <h5 className="font-black text-xs uppercase tracking-[0.2em] text-primary mb-6">Market Pulse</h5>
                 <div className="space-y-6">
                    <div>
                       <p className="text-[10px] font-black uppercase text-slate-500 mb-1 text-primary">Local Growth Trend</p>
                       <p className="text-xl font-black flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-emerald-400" /> +8.4% this qtr
                       </p>
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase text-slate-500 mb-1">Recent Activity</p>
                       <p className="text-sm font-bold text-slate-300">14 visits scheduled this week</p>
                    </div>
                 </div>
                 <Button variant="ghost" className="w-full mt-8 p-0 text-primary font-black uppercase text-[10px] tracking-widest hover:bg-transparent text-left">
                    View Locality Profile <ArrowRight className="w-4 h-4 ml-2" />
                 </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Global Lead Capture Dialog */}
      <LeadCaptureDialog 
        isOpen={isLeadCaptureOpen} 
        onOpenChange={setIsLeadCaptureOpen} 
        actionType={leadActionType}
        propertyId={PROPERTY_DATA.id}
        propertyName={PROPERTY_DATA.name}
        onSuccess={handleLeadSuccess}
      />
    </div>
  );
}
