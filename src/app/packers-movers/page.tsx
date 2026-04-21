"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Truck, 
  ShieldCheck, 
  Star, 
  Search, 
  ArrowRight, 
  MapPin, 
  Calendar, 
  Building2, 
  Clock, 
  CheckCircle2, 
  Phone, 
  Sparkles, 
  Users, 
  Filter, 
  Briefcase, 
  Car, 
  Home, 
  Check, 
  Upload, 
  User, 
  Mail, 
  Headphones, 
  Info,
  TrendingUp,
  MessageSquare,
  FileText,
  MessageCircle,
  ExternalLink,
  ChevronLeft,
  Bot,
  Zap,
  Globe,
  Plus,
  ShieldAlert,
  CreditCard,
  Quote
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

const PARTNERS = [
  {
    id: 1,
    name: "SafeGlide Logistics",
    logo: "https://picsum.photos/seed/p1/100/100",
    areas: ["Mumbai", "Thane", "Navi Mumbai"],
    rating: 4.8,
    reviews: 1240,
    experience: "12+ Years",
    verified: true,
    services: ["House Shifting", "Office Shifting", "Storage"],
    basePrice: "₹ 4,500",
    description: "Premium safe handling with multi-layer bubble wrap technology and ISO certified staff."
  },
  {
    id: 2,
    name: "SwiftShift Express",
    logo: "https://picsum.photos/seed/p2/100/100",
    areas: ["Bangalore", "Pune", "Hyderabad"],
    rating: 4.7,
    reviews: 850,
    experience: "8+ Years",
    verified: true,
    services: ["House Shifting", "Vehicle Transport"],
    basePrice: "₹ 3,800",
    description: "Specialized in inter-city long distance moves with real-time GPS container tracking."
  },
  {
    id: 3,
    name: "EcoMove Packers",
    logo: "https://picsum.photos/seed/p3/100/100",
    areas: ["Delhi NCR", "Gurgaon", "Noida"],
    rating: 4.9,
    reviews: 2100,
    experience: "15+ Years",
    verified: true,
    services: ["Eco-friendly Packing", "House Shifting", "Pet Moving"],
    basePrice: "₹ 5,200",
    description: "Sustainable moving solutions using 100% recycled packaging materials."
  },
  {
    id: 4,
    name: "Classic Movers & Packers",
    logo: "https://picsum.photos/seed/p4/100/100",
    areas: ["Chennai", "Coimbatore", "Madurai"],
    rating: 4.6,
    reviews: 620,
    experience: "10+ Years",
    verified: true,
    services: ["House Shifting", "Furniture Assembly"],
    basePrice: "₹ 4,200",
    description: "Traditional moving expertise with a focus on delicate item handling and south India reach."
  },
  {
    id: 5,
    name: "BlueSky Relocations",
    logo: "https://picsum.photos/seed/p5/100/100",
    areas: ["Kolkata", "Howrah", "Bhubaneswar"],
    rating: 4.5,
    reviews: 430,
    experience: "6+ Years",
    verified: true,
    services: ["Local Shifting", "Packing Only"],
    basePrice: "₹ 3,500",
    description: "Affordable and efficient local shifting services across Eastern India."
  },
  {
    id: 6,
    name: "Metro Transit Hub",
    logo: "https://picsum.photos/seed/p6/100/100",
    areas: ["Ahmedabad", "Surat", "Vadodara"],
    rating: 4.7,
    reviews: 980,
    experience: "9+ Years",
    verified: true,
    services: ["Office Relocation", "Warehouse Storage"],
    basePrice: "₹ 6,000",
    description: "Gujarat's leading commercial relocation expert with specialized moving equipment."
  },
  {
    id: 7,
    name: "Reliable Cargo India",
    logo: "https://picsum.photos/seed/p7/100/100",
    areas: ["Jaipur", "Jodhpur", "Udaipur"],
    rating: 4.8,
    reviews: 750,
    experience: "11+ Years",
    verified: true,
    services: ["Interstate Shifting", "Car Transport"],
    basePrice: "₹ 7,500",
    description: "Extensive network for interstate moves with guaranteed delivery timelines."
  },
  {
    id: 8,
    name: "Smart Move Solutions",
    logo: "https://picsum.photos/seed/p8/100/100",
    areas: ["Chandigarh", "Ludhiana", "Amritsar"],
    rating: 4.6,
    reviews: 510,
    experience: "7+ Years",
    verified: true,
    services: ["Home Shifting", "Packing Supplies"],
    basePrice: "₹ 4,000",
    description: "Tech-enabled moving with automated inventory tracking and digital billing."
  },
  {
    id: 9,
    name: "Elite Global Movers",
    logo: "https://picsum.photos/seed/p9/100/100",
    areas: ["Mumbai", "Delhi", "Bangalore"],
    rating: 4.9,
    reviews: 1560,
    experience: "20+ Years",
    verified: true,
    services: ["International Shifting", "Luxury Handling"],
    basePrice: "₹ 15,000",
    description: "India's top-tier relocation company for international moves and ultra-luxury villas."
  },
  {
    id: 10,
    name: "Rapid Relocators",
    logo: "https://picsum.photos/seed/p10/100/100",
    areas: ["Pune", "Nashik", "Nagpur"],
    rating: 4.4,
    reviews: 320,
    experience: "5+ Years",
    verified: true,
    services: ["Quick Move", "Labor Only"],
    basePrice: "₹ 2,800",
    description: "On-demand moving services for small apartments and bachelor pads."
  },
  {
    id: 11,
    name: "Heritage Cargo Services",
    logo: "https://picsum.photos/seed/p11/100/100",
    areas: ["Lucknow", "Kanpur", "Varanasi"],
    rating: 4.7,
    reviews: 890,
    experience: "14+ Years",
    verified: true,
    services: ["House Shifting", "Antique Moving"],
    basePrice: "₹ 4,800",
    description: "Specialized in moving heavy wooden furniture and traditional Indian antiques."
  },
  {
    id: 12,
    name: "Zippy Shifting",
    logo: "https://picsum.photos/seed/p12/100/100",
    areas: ["Hyderabad", "Secunderabad", "Vizag"],
    rating: 4.5,
    reviews: 410,
    experience: "4+ Years",
    verified: true,
    services: ["Flat Shifting", "Bike Transport"],
    basePrice: "₹ 3,200",
    description: "Fast-paced moving service catering to IT professionals in corporate hubs."
  },
  {
    id: 13,
    name: "Om Sai Ram Logistics",
    logo: "https://picsum.photos/seed/p13/100/100",
    areas: ["Mumbai", "Navi Mumbai", "Pune"],
    rating: 4.7,
    reviews: 540,
    experience: "10+ Years",
    verified: true,
    services: ["Household Shifting", "Car Transport"],
    basePrice: "₹ 4,200",
    description: "Reliable and fast moving service with dedicated customer support and verified labor."
  },
  {
    id: 14,
    name: "Agrawal Packers Group",
    logo: "https://picsum.photos/seed/p14/100/100",
    areas: ["Pan India"],
    rating: 4.9,
    reviews: 4500,
    experience: "30+ Years",
    verified: true,
    services: ["International Shifting", "Corporate Relocation"],
    basePrice: "₹ 8,000",
    description: "India's largest moving company with a massive fleet and state-of-the-art warehouses."
  },
  {
    id: 15,
    name: "V-Trans Moving Solutions",
    logo: "https://picsum.photos/seed/p15/100/100",
    areas: ["Ahmedabad", "Rajkot", "Surat"],
    rating: 4.6,
    reviews: 280,
    experience: "5+ Years",
    verified: true,
    services: ["Local Moving", "Packing Help"],
    basePrice: "₹ 3,000",
    description: "Young and energetic team providing efficient local shifting solutions in Gujarat."
  }
];

const TESTIMONIALS = [
  { 
    name: "Ananya Iyer", 
    location: "Mumbai",
    role: "Verified Customer",
    service: "House Shifting",
    partner: "SafeGlide Logistics",
    route: "Bandra → Worli",
    rating: 5,
    date: "Oct 24, 2024",
    text: "SafeGlide was exceptional. Not a single glass item broke. The AI quote was very close to final price.",
    highlights: ["On-time delivery", "Safe handling", "Professional staff"],
    photo: "https://picsum.photos/seed/user1/100/100"
  },
  { 
    name: "Rahul Sharma", 
    location: "Mumbai",
    role: "Verified Customer",
    service: "House Shifting",
    partner: "SafeMove Packers",
    route: "Mumbai → Pune",
    rating: 5,
    date: "Nov 12, 2024",
    text: "Excellent service from start to finish. The packing was done very professionally, and all my items were delivered safely without any damage. The team was punctual and very cooperative. Highly recommended!",
    highlights: ["On-time delivery", "Safe handling", "Professional staff"],
    photo: "https://picsum.photos/seed/user2/100/100"
  },
  { 
    name: "Vikram Malhotra", 
    location: "Gurgaon",
    role: "Verified Customer",
    service: "Office Relocation",
    partner: "EcoMove Packers",
    route: "DLF Phase 3 → Cyber City",
    rating: 5,
    date: "Dec 05, 2024",
    text: "SwiftShift moved our 20-person office in a single weekend. Minimal downtime, highly professional handling of expensive IT equipment.",
    highlights: ["Swift setup", "IT equipment handling", "Weekend service"],
    photo: "https://picsum.photos/seed/user3/100/100"
  }
];

export default function PackersMoversPage() {
  const [view, setView] = useState<'marketplace' | 'quote'>('marketplace');
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [activeFilter, setActiveTab] = useState('all');
  const [searchCity, setSearchCity] = useState('');

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  const filteredPartners = useMemo(() => {
    return PARTNERS.filter(p => {
      const cityMatch = !searchCity || p.areas.some(a => a.toLowerCase().includes(searchCity.toLowerCase()));
      const serviceMatch = activeFilter === 'all' || p.services.some(s => s.toLowerCase().includes(activeFilter.toLowerCase()));
      return cityMatch && serviceMatch;
    });
  }, [searchCity, activeFilter]);

  const handleQuoteSubmit = () => {
    toast({
      title: "Quote Request Sent",
      description: "We've shared your requirements with 3 verified partners. You'll receive estimates within 30 minutes.",
    });
    setView('marketplace');
  };

  const handlePartnerSubmit = () => {
    toast({
      title: "Application Received",
      description: "Our compliance team will review your business documents. Verification takes 48 hours.",
    });
    setIsPartnerDialogOpen(false);
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A Navneet Group relocation specialist will contact you shortly to assist with your move.",
    });
    setIsExpertDialogOpen(false);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {view === 'marketplace' ? (
        <div className="animate-in fade-in duration-700">
          {/* Landing Section */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-0 right-0 hidden lg:block">
               <Badge className="bg-primary text-white border-none py-2 px-6 rounded-2xl animate-bounce shadow-xl">
                  Limited Offer: Get 20% OFF!
               </Badge>
            </div>
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Navneet Logistics Ecosystem
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Trusted <span className="text-primary">Packers & Movers</span> Near You
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Safe, affordable, and fully insured relocation services powered by India's most verified logistics network.
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Moves Completed", val: "1000+", icon: Truck },
                { label: "Verified Partners", val: "500+", icon: Users },
                { label: "Avg. User Rating", val: "4.8★", icon: Star },
                { label: "Safe & Insured", val: "100%", icon: ShieldCheck }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-3">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="font-black text-2xl text-slate-900">{stat.val}</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setView('quote')}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Request Free Quote <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => setIsExpertDialogOpen(true)}
              >
                Consult with Expert <Headphones className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="mb-12 bg-white p-8 rounded-[3rem] shadow-xl border flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search by city or pincode (e.g. Mumbai, 400053)..." 
                className="pl-12 h-14 rounded-2xl border-none bg-slate-50 font-medium"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 sm:pb-0">
              {['all', 'house', 'office', 'vehicle'].map(f => (
                <button 
                  key={f}
                  onClick={() => setActiveTab(f)}
                  className={`px-6 h-12 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeFilter === f ? 'bg-primary text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  {f} Shifting
                </button>
              ))}
            </div>
          </div>

          {/* Partner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPartners.map((p) => (
              <Card key={p.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col">
                <div className="p-8 flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center relative overflow-hidden border p-2">
                      <Image src={p.logo} fill alt={p.name} className="object-contain" />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-500 mb-1 justify-end">
                        <Star className="w-4 h-4 fill-yellow-500" />
                        <span className="font-black text-sm">{p.rating}</span>
                      </div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{p.reviews} Reviews</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-black text-slate-900 leading-tight">{p.name}</h3>
                      <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase">Verified</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-primary" /> {p.areas.join(", ")}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic font-light">"{p.description}"</p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-50">
                    <div className="space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Experience</p>
                      <p className="font-bold text-sm">{p.experience}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Starts From</p>
                      <p className="font-black text-primary text-sm">{p.basePrice}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.services.map(s => <Badge key={s} className="bg-slate-100 text-slate-600 border-none font-bold text-[9px] uppercase tracking-tighter">{s}</Badge>)}
                  </div>
                </div>
                
                <div className="px-8 pb-8 pt-0 space-y-4">
                  <div className="flex gap-2">
                    <Link href={WHATSAPP_URL} target="_blank">
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="rounded-xl h-12 w-12 border-emerald-100 text-emerald-600 hover:bg-emerald-50" 
                        title="WhatsApp Chat"
                      >
                        <MessageCircle className="w-5 h-5 fill-emerald-600/10" />
                      </Button>
                    </Link>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="rounded-xl h-12 w-12 border-primary/10 text-primary hover:bg-primary/5" 
                      title="Call Partner"
                      onClick={() => toast({ title: "Connecting Call", description: `Dialing ${p.name} support...` })}
                    >
                      <Phone className="w-5 h-5" />
                    </Button>
                    <Button className="flex-1 rounded-xl h-12 font-bold shadow-lg shadow-primary/10" onClick={() => setView('quote')}>
                      Get Quote
                    </Button>
                  </div>
                  <Button variant="ghost" className="w-full text-xs font-bold text-slate-400 hover:text-primary gap-2 h-10 rounded-lg">
                    Know Company Profile <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* What Our Users Say Section */}
          <div className="mt-32 space-y-16">
            <div className="text-center">
              <Badge variant="secondary" className="mb-4 bg-primary/5 text-primary border-primary/10 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">Voices of Success</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">What Our Users <span className="text-primary">Say</span></h3>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <Card key={i} className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                  <div className="p-10 space-y-8 flex flex-col h-full">
                    {/* Header: Stars & Route */}
                    <div className="flex justify-between items-start">
                      <div className="flex gap-1">
                        {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                      </div>
                      <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase tracking-widest">{t.role}</Badge>
                    </div>

                    {/* Service & Route Badge */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
                        <Truck className="w-4 h-4 text-primary" /> {t.service}
                      </div>
                      <div className="p-3 bg-slate-50 rounded-2xl border flex items-center justify-between gap-4">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-tighter shrink-0">Route</div>
                        <div className="text-xs font-bold text-primary truncate">{t.route}</div>
                      </div>
                    </div>

                    {/* Testimonial Text */}
                    <div className="relative flex-1">
                      <Quote className="w-10 h-10 text-slate-100 absolute -top-4 -left-2 -z-10" />
                      <p className="text-slate-600 leading-relaxed font-medium italic">"{t.text}"</p>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 pt-4">
                      {t.highlights.map((h, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                          <CheckCircle2 className="w-2.5 h-2.5" /> {h}
                        </div>
                      ))}
                    </div>

                    {/* User Profile Footer */}
                    <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl overflow-hidden relative border-2 border-white shadow-lg">
                          <Image src={t.photo} fill alt={t.name} className="object-cover" />
                        </div>
                        <div>
                          <div className="font-black text-slate-900 text-sm">{t.name}</div>
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{t.location}</div>
                        </div>
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase">{t.date}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Partner CTA */}
          <div className="mt-32 p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
              <Briefcase className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Expand Your Fleet with Us</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                Are you a professional relocation company? Join the Navneet Verified Partner program and get 10x more high-intent moving inquiries.
              </p>
            </div>
            <Button 
              onClick={() => setIsPartnerDialogOpen(true)}
              className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0"
            >
              Join as a Partner
            </Button>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => setView('marketplace')}
          >
            <ChevronLeft className="w-4 h-4" /> Back to Marketplace
          </Button>

          <div className="text-center mb-12">
            <h2 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Request Relocation Quote</h2>
            <p className="text-muted-foreground text-lg mt-2">Provide your moving details for an AI-generated price estimate and partner match.</p>
          </div>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-10 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Truck className="w-6 h-6 text-primary" /> Moving Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              {/* Route */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Pickup Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <Input placeholder="City, Area, Building" className="h-14 rounded-2xl pl-12 border-slate-200" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Drop Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <Input placeholder="City, Area, Building" className="h-14 rounded-2xl pl-12 border-slate-200" />
                  </div>
                </div>
              </div>

              {/* Date & Type */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Moving Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <Input type="date" className="h-14 rounded-2xl pl-12 border-slate-200" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Configuration</Label>
                  <Select>
                    <SelectTrigger className="h-14 rounded-2xl border-slate-200"><SelectValue placeholder="Select Type" /></SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-2xl">
                      <SelectItem value="1bhk">1 BHK</SelectItem>
                      <SelectItem value="2bhk">2 BHK</SelectItem>
                      <SelectItem value="3bhk">3 BHK+</SelectItem>
                      <SelectItem value="villa">Independent Villa</SelectItem>
                      <SelectItem value="office">Commercial Office</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Service Level</Label>
                  <Select defaultValue="standard">
                    <SelectTrigger className="h-14 rounded-2xl border-slate-200"><SelectValue /></SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-2xl">
                      <SelectItem value="standard">Standard Move</SelectItem>
                      <SelectItem value="premium">Premium (White-Glove)</SelectItem>
                      <SelectItem value="economy">Economy (Packing Only)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Items Inventory */}
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Brief Inventory / Major Items</Label>
                <Textarea placeholder="e.g. 1 Fridge, 2 ACs, 1 King Size Bed, 10-12 medium boxes..." className="min-h-[120px] rounded-2xl p-6 border-slate-200" />
              </div>

              {/* Contact */}
              <div className="pt-6 border-t space-y-8">
                <h4 className="font-black text-slate-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" /> Contact Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                    <Input placeholder="Enter your name" className="h-14 rounded-2xl border-slate-200" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email ID</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="email" placeholder="name@example.com" className="h-14 rounded-2xl pl-12 border-slate-200" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12 border-slate-200" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Preferred Time to Connect</Label>
                    <Select>
                      <SelectTrigger className="h-14 rounded-2xl border-slate-200">
                        <SelectValue placeholder="Select Slot" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-none shadow-2xl">
                        <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                        <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                        <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                <Checkbox id="pm-consent" className="mt-1" required />
                <div className="grid gap-1 leading-none">
                  <label
                    htmlFor="pm-consent"
                    className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                  >
                    I agree to be contacted by an agent via call, SMS, or email regarding the moving services enquired. I consent to my data being shared with verified partners for quote generation.
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <Button 
                  onClick={handleQuoteSubmit}
                  className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl shadow-primary/30"
                >
                  Request Multi-Partner Quotes <Sparkles className="w-8 h-8" />
                </Button>
                <p className="text-center text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                  * Final pricing is subject to physical survey or inventory video call.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Join as Partner Dialog */}
      <Dialog open={isPartnerDialogOpen} onOpenChange={setIsPartnerDialogOpen}>
        <DialogContent className="max-w-3xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-slate-900 p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Briefcase className="w-8 h-8 text-primary" /> Vendor Onboarding
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-base pt-2">
                Join India's most trusted real estate ecosystem. Verification is mandatory for all partners.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Company Name</Label>
                <Input placeholder="Enter registered name" className="rounded-xl h-12 border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Owner Name</Label>
                <Input placeholder="Enter owner name" className="rounded-xl h-12 border-slate-200" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Email ID</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input type="email" placeholder="vendor@company.com" className="rounded-xl h-12 pl-10 border-slate-200" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Mobile Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="+91 XXXXX XXXXX" className="rounded-xl h-12 pl-10 border-slate-200" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Experience (Years)</Label>
                <Input type="number" placeholder="e.g. 5" className="rounded-xl h-12 border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Total Assignments Served</Label>
                <Input type="number" placeholder="e.g. 500" className="rounded-xl h-12 border-slate-200" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">GST Number</Label>
                  <span className="text-[10px] text-green-600 font-bold uppercase">Business ID</span>
                </div>
                <Input placeholder="27XXXXX..." className="rounded-xl h-12 uppercase border-slate-200" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">PAN Number</Label>
                  <span className="text-[10px] text-green-600 font-bold uppercase">Tax ID</span>
                </div>
                <Input placeholder="ABCDE1234F" className="rounded-xl h-12 uppercase border-slate-200" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-bold">Primary Office Address</Label>
              <Textarea placeholder="Full registered office address" className="rounded-xl min-h-[100px] p-4 border-slate-200" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Primary Service Areas (Cities)</Label>
                <Input placeholder="e.g. Mumbai, Pune, Thane" className="rounded-xl h-12 border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Preferred Connect Slot</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl border-slate-200">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-2xl">
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-dashed space-y-4">
              <Label className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Document Upload (KYC)</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-white text-center gap-2 cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-bold leading-tight">Business License</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-white text-center gap-2 cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-bold leading-tight">GST Certificate</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-white text-center gap-2 cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-bold leading-tight">Identity Proof</span>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="vendor-consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="vendor-consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to the Navneet Group vendor terms and conditions. I consent to be contacted by an expert regarding onboarding and verification.
                </label>
              </div>
            </div>

            <Button onClick={handlePartnerSubmit} className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20">
              Submit for Verification
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Synchronized Service Expert Consultation Dialog */}
      <Dialog open={isExpertDialogOpen} onOpenChange={setIsExpertDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Service Expert Consultation
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a verified Navneet Group specialist for expert relocation guidance.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Packers & movers services</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</Label>
                <Input placeholder="Enter your name" className="rounded-xl h-12 border-slate-200" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-xl h-12 border-slate-200" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-xl h-12 pl-12 border-slate-200" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Slot</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl border-slate-200">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-2xl">
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Message / Requirement</Label>
              <Textarea placeholder="Describe your moving needs or any specific items requiring special care..." className="rounded-xl min-h-[100px] p-4 border-slate-200" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="expert-consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="expert-consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an expert regarding the requested moving services.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20" onClick={handleExpertConsultSubmit}>
                Submit Expert Request
              </Button>
              
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-primary border-primary/20">
                  <Phone className="w-4 h-4" /> Call Now
                </Button>
                <Link href={WHATSAPP_URL} target="_blank" className="flex-1">
                  <Button variant="outline" className="w-full h-12 rounded-xl font-bold gap-2 text-emerald-600 border-emerald-100 bg-emerald-50">
                    <MessageCircle className="w-4 h-4" /> Chat Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
