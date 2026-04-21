"use client";

import { useState, useMemo, useEffect } from 'react';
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
  Sparkles, 
  ShieldCheck, 
  Star, 
  Search, 
  ArrowRight, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Phone, 
  Users, 
  Filter, 
  Briefcase, 
  Home, 
  Zap, 
  ChevronLeft,
  LayoutGrid,
  Trash2,
  Droplets,
  Wind,
  Wrench,
  Hammer,
  Palette,
  Headphones,
  Mail,
  User,
  CreditCard,
  Check,
  Plus,
  Quote,
  MessageCircle
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

const CATEGORIES = [
  { id: 'deep', label: 'Deep Cleaning', icon: Sparkles, basePrice: 1499 },
  { id: 'sofa', label: 'Sofa/Carpet', icon: Droplets, basePrice: 799 },
  { id: 'bathroom', label: 'Bathroom', icon: Droplets, basePrice: 499 },
  { id: 'kitchen', label: 'Kitchen', icon: Wind, basePrice: 899 },
  { id: 'electrician', label: 'Electrician', icon: Zap, basePrice: 299 },
  { id: 'plumber', label: 'Plumber', icon: Wrench, basePrice: 299 },
  { id: 'ac', label: 'AC Repair', icon: Wind, basePrice: 499 },
  { id: 'carpentry', label: 'Carpentry', icon: Hammer, basePrice: 399 }
];

const PROVIDERS = [
  {
    id: 1,
    name: "CleanForce Pro",
    logo: "https://picsum.photos/seed/clean1/100/100",
    experience: "8+ Years",
    areas: ["Mumbai", "Thane"],
    services: ["Deep Cleaning", "Bathroom", "Kitchen"],
    rating: 4.8,
    reviews: 1240,
    verified: true,
    startingPrice: 1499,
    availability: "Today",
    description: "Specialized in hospital-grade sanitization and deep residential cleaning."
  },
  {
    id: 2,
    name: "Expert Maintenance Hub",
    logo: "https://picsum.photos/seed/maint1/100/100",
    experience: "12+ Years",
    areas: ["Bangalore", "Pune"],
    services: ["Electrician", "Plumber", "AC Repair"],
    rating: 4.7,
    reviews: 2100,
    verified: true,
    startingPrice: 299,
    availability: "Scheduled",
    description: "One-stop shop for all electrical and plumbing needs with 30-day warranty."
  },
  {
    id: 3,
    name: "PureShine Services",
    logo: "https://picsum.photos/seed/clean3/100/100",
    experience: "5+ Years",
    areas: ["Delhi NCR", "Gurgaon"],
    services: ["Sofa/Carpet", "Deep Cleaning"],
    rating: 4.9,
    reviews: 850,
    verified: true,
    startingPrice: 999,
    availability: "Today",
    description: "Experts in fabric care and eco-friendly cleaning solutions."
  },
  {
    id: 4,
    name: "Rapid AC Care",
    logo: "https://picsum.photos/seed/ac1/100/100",
    experience: "10+ Years",
    areas: ["Mumbai", "Navi Mumbai"],
    services: ["AC Repair"],
    rating: 4.6,
    reviews: 540,
    verified: true,
    startingPrice: 499,
    availability: "Within 2 Hours",
    description: "Certified technicians for all major AC brands. Gas filling & service."
  },
  {
    id: 5,
    name: "WoodCraft Solutions",
    logo: "https://picsum.photos/seed/carp1/100/100",
    experience: "15+ Years",
    areas: ["Kolkata", "Ahmedabad"],
    services: ["Carpentry"],
    rating: 4.8,
    reviews: 320,
    verified: true,
    startingPrice: 399,
    availability: "Tomorrow",
    description: "Professional carpentry for furniture assembly, repair, and modular fittings."
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sanjana Rao",
    location: "Indiranagar, Bangalore",
    text: "The deep cleaning was incredible. They even reached spots I didn't know existed. Very professional and polite crew.",
    rating: 5,
    service: "Full Home Deep Cleaning",
    date: "2 days ago",
    photo: "https://picsum.photos/seed/u1/100/100"
  },
  {
    id: 2,
    name: "Amitabh K.",
    location: "Powai, Mumbai",
    text: "Had a plumbing emergency on a Sunday. Expert Maintenance Hub sent someone within 2 hours. Pricing was transparent and fixed.",
    rating: 5,
    service: "Emergency Plumbing",
    date: "1 week ago",
    photo: "https://picsum.photos/seed/u2/100/100"
  },
  {
    id: 3,
    name: "Priya Sharma",
    location: "Gurgaon, Sector 45",
    text: "Used their AC repair service. The technician was certified and explained everything clearly. Great experience!",
    rating: 4,
    service: "AC Servicing",
    date: "3 days ago",
    photo: "https://picsum.photos/seed/u3/100/100"
  }
];

export default function HomeCleaningPage() {
  const [view, setView] = useState<'marketplace' | 'booking' | 'confirmation'>('marketplace');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchCity, setSearchCity] = useState('');
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<typeof PROVIDERS[0] | null>(null);

  const [bookingData, setBookingData] = useState({
    services: ['Deep Cleaning'],
    size: '2BHK',
    date: '',
    time: '',
    address: '',
    name: '',
    mobile: '',
    email: '',
    consent: false
  });

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  const estimatedCost = useMemo(() => {
    let total = 0;
    
    // Base prices from selected services
    bookingData.services.forEach(serviceLabel => {
      const cat = CATEGORIES.find(c => c.label === serviceLabel);
      if (cat) total += cat.basePrice;
    });

    // Multiplier for property size
    const sizeMultiplier: Record<string, number> = {
      '1BHK': 1,
      '2BHK': 1.5,
      '3BHK': 2,
      'Villa': 3.5
    };
    
    const multiplier = sizeMultiplier[bookingData.size] || 1;
    
    // Apply multiplier only to cleaning services, maintenance is usually fixed
    const cleaningLabels = ['Deep Cleaning', 'Kitchen', 'Bathroom', 'Sofa/Carpet'];
    let cleaningCost = 0;
    let maintenanceCost = 0;

    bookingData.services.forEach(serviceLabel => {
      const cat = CATEGORIES.find(c => c.label === serviceLabel);
      if (cat) {
        if (cleaningLabels.includes(serviceLabel)) {
          cleaningCost += cat.basePrice;
        } else {
          maintenanceCost += cat.basePrice;
        }
      }
    });

    return Math.round((cleaningCost * multiplier) + maintenanceCost);
  }, [bookingData.services, bookingData.size]);

  const filteredProviders = useMemo(() => {
    return PROVIDERS.filter(p => {
      const cityMatch = !searchCity || p.areas.some(a => a.toLowerCase().includes(searchCity.toLowerCase()));
      const serviceMatch = activeCategory === 'all' || p.services.some(s => s.toLowerCase().includes(activeCategory.toLowerCase()));
      return cityMatch && serviceMatch;
    });
  }, [searchCity, activeCategory]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.consent) {
      toast({ variant: "destructive", title: "Consent Required", description: "Please agree to the terms to proceed." });
      return;
    }
    setView('confirmation');
    toast({
      title: "Booking Received",
      description: "A pro will be assigned to your request shortly.",
    });
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A PropNavX service specialist will contact you shortly.",
    });
    setIsExpertDialogOpen(false);
  };

  const toggleService = (label: string) => {
    setBookingData(prev => {
      const services = prev.services.includes(label)
        ? prev.services.filter(s => s !== label)
        : [...prev.services, label];
      return { ...prev, services };
    });
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {view === 'marketplace' && (
        <div className="animate-in fade-in duration-700">
          {/* Landing Section */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Safe & Verified Home Services
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Professional <span className="text-primary">Home Cleaning</span> & Maintenance
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Safe, verified, and affordable services delivered at your doorstep by India's most trusted experts.
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Verified Pros", val: "500+", icon: ShieldCheck },
                { label: "Services Done", val: "10,000+", icon: CheckCircle2 },
                { label: "Avg. Rating", val: "4.6★", icon: Star },
                { label: "Safe & Insured", val: "100%", icon: Users }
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
                onClick={() => setView('booking')}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Book Service Now <ArrowRight className="w-6 h-6 ml-2" />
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

          {/* Categories Grid */}
          <div className="mb-20">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Our Service Suite</h3>
              <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all group ${activeCategory === cat.id ? 'bg-primary border-primary text-white shadow-xl scale-105' : 'bg-white border-slate-50 hover:border-primary/20'}`}
                >
                  <cat.icon className={`w-8 h-8 mb-3 ${activeCategory === cat.id ? 'text-white' : 'text-primary group-hover:scale-110 transition-transform'}`} />
                  <span className="text-[10px] font-black uppercase text-center leading-tight">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mb-12 bg-white p-8 rounded-[3rem] shadow-xl border flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search by city (e.g. Mumbai, Bangalore)..." 
                className="pl-12 h-14 rounded-2xl border-none bg-slate-50 font-medium text-lg"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
               <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-2 rounded-full font-bold">
                  <Check className="w-3.5 h-3.5 mr-2" /> Verified Only
               </Badge>
               <Badge variant="outline" className="px-4 py-2 rounded-full font-bold border-primary/20 bg-primary/5 text-primary">
                  <Star className="w-3.5 h-3.5 mr-2" /> 4.5+ Rated
               </Badge>
            </div>
          </div>

          {/* Provider Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProviders.map((p) => (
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
                      <p className="font-black text-primary text-sm">₹ {p.startingPrice}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.services.map(s => <Badge key={s} className="bg-slate-50 text-slate-600 border-none font-bold text-[9px] uppercase tracking-tighter">{s}</Badge>)}
                  </div>
                </div>
                
                <div className="px-8 pb-8 pt-0 flex gap-3">
                  <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold" onClick={() => { setSelectedProvider(p); setView('booking'); }}>
                    View Details
                  </Button>
                  <Button className="flex-1 rounded-xl h-12 font-bold shadow-lg shadow-primary/10" onClick={() => { setSelectedProvider(p); setView('booking'); }}>
                    Book Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Testimonials Section */}
          <div className="mt-32 space-y-16">
            <div className="text-center">
              <Badge variant="secondary" className="mb-4 bg-primary/5 text-primary border-primary/10 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">Voices of Success</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">What Our Users <span className="text-primary">Say</span></h3>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t) => (
                <Card key={t.id} className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                  <div className="p-10 space-y-8 flex flex-col h-full">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-1">
                        {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                      </div>
                      <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase tracking-widest">Verified Customer</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
                        <Sparkles className="w-4 h-4 text-primary" /> {t.service}
                      </div>
                    </div>

                    <div className="relative flex-1">
                      <Quote className="w-10 h-10 text-slate-100 absolute -top-4 -left-2 -z-10" />
                      <p className="text-slate-600 leading-relaxed font-medium italic">"{t.text}"</p>
                    </div>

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

          {/* Become a Partner Section */}
          <div className="mt-32 p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
              <Briefcase className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Join as a Service Partner</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                Are you a professional cleaner or maintenance expert? Join India's most trusted real estate ecosystem and expand your reach.
              </p>
            </div>
            <Button 
              onClick={() => setIsPartnerDialogOpen(true)}
              className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0"
            >
              Join the Network
            </Button>
          </div>
        </div>
      )}

      {view === 'booking' && (
        <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => setView('marketplace')}
          >
            <ChevronLeft className="w-4 h-4" /> Back to Marketplace
          </Button>

          <div className="text-center mb-12">
            <h2 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Book Professional Services</h2>
            <p className="text-muted-foreground text-lg mt-2">Bundle your home requirements for an optimized maintenance schedule.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <CardHeader className="bg-slate-50 p-10 border-b">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <CheckCircle2 className="w-6 h-6 text-primary" /> Service Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-10 space-y-8">
                  <form onSubmit={handleBookingSubmit} className="space-y-8">
                    <div className="space-y-4">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Select Services (Multiple Allowed)</Label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {CATEGORIES.map(c => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => toggleService(c.label)}
                            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2 ${bookingData.services.includes(c.label) ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 bg-white hover:border-slate-200'}`}
                          >
                            <c.icon className="w-5 h-5" />
                            <span className="text-[10px] font-bold uppercase text-center leading-tight">{c.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Size</Label>
                        <Select defaultValue={bookingData.size} onValueChange={(v) => setBookingData({...bookingData, size: v})}>
                          <SelectTrigger className="h-14 rounded-2xl border-slate-200"><SelectValue /></SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-2xl">
                            <SelectItem value="1BHK">1 BHK</SelectItem>
                            <SelectItem value="2BHK">2 BHK</SelectItem>
                            <SelectItem value="3BHK">3 BHK</SelectItem>
                            <SelectItem value="Villa">Villa / Penthouse</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Preferred Date</Label>
                        <Input type="date" required className="h-14 rounded-2xl border-slate-200" value={bookingData.date} onChange={(e) => setBookingData({...bookingData, date: e.target.value})} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Time Slot</Label>
                        <Select onValueChange={(v) => setBookingData({...bookingData, time: v})}>
                          <SelectTrigger className="h-14 rounded-2xl border-slate-200"><SelectValue placeholder="Select Slot" /></SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-2xl">
                            <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                            <SelectItem value="evening">Evening (4 PM - 8 PM)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                        <Input placeholder="Enter name" required className="h-14 rounded-2xl border-slate-200" value={bookingData.name} onChange={(e) => setBookingData({...formData, name: e.target.value})} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Address</Label>
                      <Textarea placeholder="House No, Society, Area, Landmark" required className="min-h-[100px] rounded-2xl p-4 border-slate-200" value={bookingData.address} onChange={(e) => setBookingData({...bookingData, address: e.target.value})} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t">
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                        <Input placeholder="+91 XXXXX XXXXX" required className="h-14 rounded-2xl border-slate-200" value={bookingData.mobile} onChange={(e) => setBookingData({...bookingData, mobile: e.target.value})} />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email ID</Label>
                        <Input type="email" placeholder="Email" required className="h-14 rounded-2xl border-slate-200" value={bookingData.email} onChange={(e) => setBookingData({...bookingData, email: e.target.value})} />
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <Checkbox 
                        id="booking-consent" 
                        className="mt-1" 
                        checked={bookingData.consent}
                        onCheckedChange={(c) => setBookingData({...bookingData, consent: !!c})}
                      />
                      <div className="grid gap-1 leading-none">
                        <label
                          htmlFor="booking-consent"
                          className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                        >
                          I agree to be contacted by an agent via call, SMS, or email regarding the services enquired. I consent to my data being shared with verified partners for service fulfillment.
                        </label>
                      </div>
                    </div>

                    <Button type="submit" className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl transition-all hover:scale-[1.02]">
                      Confirm & Pay Deposit <ArrowRight className="w-8 h-8" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <Card className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white overflow-hidden">
                <CardHeader className="p-8 border-b border-white/10">
                  <CardTitle className="text-lg uppercase tracking-widest font-black">Estimated Quote</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="flex justify-between items-center text-3xl font-black">
                    <span className="text-slate-400">Total</span>
                    <span className="text-primary">₹ {estimatedCost}</span>
                  </div>
                  
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Service Summary</p>
                    {bookingData.services.map(s => {
                      const cat = CATEGORIES.find(c => c.label === s);
                      return (
                        <div key={s} className="flex justify-between text-xs font-medium">
                          <span className="text-slate-400">{s}</span>
                          <span className="text-slate-200">₹ {cat?.basePrice} (Base)</span>
                        </div>
                      );
                    })}
                    <div className="flex justify-between text-xs font-bold pt-2 border-t border-white/5">
                      <span className="text-slate-400">Size Adjustment ({bookingData.size})</span>
                      <span className="text-primary">Applied</span>
                    </div>
                    <div className="flex justify-between text-xs text-accent">
                      <span className="font-bold">GST (18%)</span>
                      <span className="font-bold">Included</span>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Selected Provider</p>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center p-1 relative overflow-hidden">
                        <Image src={selectedProvider?.logo || "https://picsum.photos/seed/clean1/100/100"} fill alt="Logo" className="object-contain" />
                      </div>
                      <p className="font-bold text-sm">{selectedProvider?.name || "Best Match Assigned"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl rounded-[2.5rem] p-8 bg-primary/5 border-2 border-dashed border-primary/20">
                <div className="flex flex-col items-center text-center space-y-4">
                  <ShieldCheck className="w-12 h-12 text-primary" />
                  <h4 className="text-xl font-black text-slate-900">100% Satisfaction Guarantee</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Not happy with the service? We'll re-do it for free within 24 hours. PropNavX Verified professionals only.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {view === 'confirmation' && (
        <div className="max-w-3xl mx-auto text-center animate-in zoom-in-95 duration-500">
          <div className="bg-white rounded-[3rem] p-16 shadow-2xl border-2 border-emerald-50">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="w-12 h-12 text-emerald-600" />
            </div>
            <h1 className="text-4xl font-black font-headline mb-4">Service Successfully Booked!</h1>
            <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
              Your professional is assigned. You'll receive a confirmation SMS with the expert's profile and arrival time.
            </p>
            
            <Card className="border-none bg-slate-50 p-8 rounded-3xl mb-10 text-left space-y-4">
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="font-black text-xs uppercase text-slate-500">Assigned Pro</span>
                <span className="font-bold text-slate-900">Sunil K. (4.9★)</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="font-black text-xs uppercase text-slate-500">Arrival Window</span>
                <span className="font-bold text-slate-900">Tomorrow, 10:00 AM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-black text-xs uppercase text-slate-500">Service ID</span>
                <span className="font-black text-primary">PNX-S-12459</span>
              </div>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="h-14 px-10 rounded-2xl font-bold text-lg gap-2" onClick={() => setView('marketplace')}>
                Back to Marketplace <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" className="h-14 px-10 rounded-2xl font-bold text-lg">
                View My Bookings
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Synchronized Service Expert Consultation Dialog */}
      <Dialog open={isExpertDialogOpen} onOpenChange={setIsExpertDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Service Expert Consultation
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a verified PropNavX specialist for complex home maintenance guidance.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Cleaning & maintenance</Badge>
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
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Callback Slot</Label>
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
              <Label className="font-bold flex items-center gap-2"><Hammer className="w-3.5 h-3.5" /> Requirement</Label>
              <Textarea placeholder="Describe your maintenance or cleaning needs..." className="rounded-xl min-h-[100px] p-4 border-slate-200" required />
            </div>

            <Button onClick={handleExpertConsultSubmit} className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20">
              Submit Expert Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Join as Partner Dialog */}
      <Dialog open={isPartnerDialogOpen} onOpenChange={setIsPartnerDialogOpen}>
        <DialogContent className="max-w-3xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-slate-900 p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Briefcase className="w-8 h-8 text-primary" /> Vendor Onboarding
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-base pt-2">
                Join India's most trusted home services network. Verification is mandatory.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Business Name</Label>
                <Input placeholder="Registered business name" className="rounded-xl h-12 border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Service Type</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl border-slate-200"><SelectValue placeholder="Select Primary" /></SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-2xl">
                    {CATEGORIES.map(c => <SelectItem key={c.id} value={c.label}>{c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Email ID</Label>
                <Input type="email" placeholder="vendor@company.com" className="rounded-xl h-12 border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Mobile Number</Label>
                <Input placeholder="+91 XXXXX XXXXX" className="rounded-xl h-12 border-slate-200" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase">GST (Optional)</Label>
                <Input placeholder="GSTIN" className="rounded-xl h-12 uppercase border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase">PAN Card</Label>
                <Input placeholder="ABCDE1234F" className="rounded-xl h-12 uppercase border-slate-200" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase">Experience</Label>
                <Input type="number" placeholder="Years" className="rounded-xl h-12 border-slate-200" />
              </div>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-dashed space-y-4 text-center">
              <Label className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Document Upload (KYC)</Label>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 border rounded-xl bg-white flex flex-col items-center gap-2 cursor-pointer hover:border-primary">
                  <Zap className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold uppercase">Identity</span>
                </div>
                <div className="p-4 border rounded-xl bg-white flex flex-col items-center gap-2 cursor-pointer hover:border-primary">
                  <Zap className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold uppercase">Work Cert</span>
                </div>
                <div className="p-4 border rounded-xl bg-white flex flex-col items-center gap-2 cursor-pointer hover:border-primary">
                  <Zap className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold uppercase">Address</span>
                </div>
              </div>
            </div>
            <Button onClick={() => { setIsPartnerDialogOpen(false); toast({ title: "Registration Sent", description: "Verification takes 48 hours." }); }} className="w-full h-14 rounded-xl text-lg font-black">
              Apply to Join
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
