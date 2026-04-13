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
  Building2, 
  ShieldCheck, 
  Star, 
  Search, 
  ArrowRight, 
  MapPin, 
  Users, 
  Banknote, 
  Wrench, 
  FileText, 
  ClipboardCheck, 
  Sparkles, 
  ChevronLeft, 
  Headphones, 
  Phone, 
  Mail, 
  Clock, 
  User, 
  Check, 
  Trophy, 
  LayoutGrid, 
  Briefcase, 
  HardHat, 
  TrendingUp,
  ShieldAlert,
  Quote
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

const CATEGORIES = [
  { id: 'tenant', label: 'Tenant Management', icon: Users, desc: 'Finding & screening quality tenants' },
  { id: 'rent', label: 'Rent Collection', icon: Banknote, desc: 'Automated & timely rent processing' },
  { id: 'maintenance', label: 'Maintenance & Repairs', icon: Wrench, desc: '24/7 technical & civil upkeep' },
  { id: 'legal', label: 'Legal & Documentation', icon: FileText, desc: 'Agreements & registration support' },
  { id: 'inspection', label: 'Property Inspections', icon: ClipboardCheck, desc: 'Detailed health reports & audits' },
  { id: 'cleaning', label: 'Cleaning & Upkeep', icon: Sparkles, desc: 'Routine & deep cleaning schedules' }
];

const MANAGERS = [
  {
    id: 1,
    name: "PropGuard Solutions",
    logo: "https://picsum.photos/seed/pm1/100/100",
    experience: "12+ Years",
    areas: ["Mumbai", "Navi Mumbai"],
    rating: 4.8,
    reviews: 840,
    verified: true,
    pricingModel: "8% of Rent",
    propertiesManaged: 450,
    specialization: ["Luxury Residential", "NRIs"],
    services: ["Tenant Screening", "Rent Collection", "Legal"],
    description: "Specialized in NRI property management with complete legal and fiscal transparency."
  },
  {
    id: 2,
    name: "CityNest Management",
    logo: "https://picsum.photos/seed/pm2/100/100",
    experience: "8+ Years",
    areas: ["Bangalore", "Pune"],
    rating: 4.7,
    reviews: 520,
    verified: true,
    pricingModel: "₹ 2,500/mo",
    propertiesManaged: 310,
    specialization: ["Apartment Complexes", "PGs"],
    services: ["Maintenance", "Tenant Sourcing", "Inspections"],
    description: "Focusing on high-yield rental management for urban tech professionals."
  },
  {
    id: 3,
    name: "EstateElite Partners",
    logo: "https://picsum.photos/seed/pm3/100/100",
    experience: "15+ Years",
    areas: ["Delhi NCR", "Gurgaon"],
    rating: 4.9,
    reviews: 1200,
    verified: true,
    pricingModel: "10% of Rent",
    propertiesManaged: 680,
    specialization: ["Commercial Hubs", "Villas"],
    services: ["Full Turnkey", "Revenue Audit", "Legal"],
    description: "Premium end-to-end management for high-value real estate portfolios."
  },
  {
    id: 4,
    name: "MetroStay Realty",
    logo: "https://picsum.photos/seed/pm4/100/100",
    experience: "6+ Years",
    areas: ["Hyderabad", "Chennai"],
    rating: 4.6,
    reviews: 340,
    verified: true,
    pricingModel: "₹ 1,800/mo",
    propertiesManaged: 195,
    specialization: ["Residential Flats", "Student Housing"],
    services: ["Tenant Management", "Deep Cleaning"],
    description: "Affordable and efficient management for individual flat owners."
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Dr. Sandeep Verma",
    location: "USA (Property in Mumbai)",
    text: "PropGuard has been managing my 3BHK in Bandra for 5 years now. Total peace of mind regarding rent and maintenance while I am abroad.",
    rating: 5,
    role: "NRI Owner",
    photo: "https://picsum.photos/seed/u1/100/100"
  },
  {
    id: 2,
    name: "Meenakshi Iyer",
    location: "Bangalore",
    text: "The tenant screening process is very thorough. They found a family that takes care of the house like their own. Very professional.",
    rating: 5,
    role: "Property Owner",
    photo: "https://picsum.photos/seed/u2/100/100"
  }
];

export default function PropertyManagementPage() {
  const [view, setView] = useState<'marketplace' | 'onboard'>('marketplace');
  const [searchCity, setSearchCity] = useState('');
  const [activeType, setActiveType] = useState('all');
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);
  const [selectedManager, setSelectedManager] = useState<typeof MANAGERS[0] | null>(null);

  const filteredManagers = useMemo(() => {
    return MANAGERS.filter(m => {
      const cityMatch = !searchCity || m.areas.some(a => a.toLowerCase().includes(searchCity.toLowerCase()));
      const typeMatch = activeType === 'all' || m.specialization.some(s => s.toLowerCase().includes(activeType.toLowerCase()));
      return cityMatch && typeMatch;
    });
  }, [searchCity, activeType]);

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Property Onboarding Initiated",
      description: "A specialized manager will contact you for a physical survey and document collection.",
    });
    setView('marketplace');
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A Navneet Group senior advisor will contact you within the requested time slot.",
    });
    setIsExpertDialogOpen(false);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {view === 'marketplace' ? (
        <div className="animate-in fade-in duration-700">
          {/* Landing Section */}
          <div className="text-center mb-16 relative">
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Legacy Asset Management
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Hassle-Free <span className="text-primary">Property Management</span>, Anytime Anywhere
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Manage tenants, maintenance, rent collection, and legal compliance through India's most trusted network of verified experts.
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Properties Managed", val: "1000+", icon: Building2 },
                { label: "Verified Managers", val: "300+", icon: ShieldCheck },
                { label: "Avg. User Rating", val: "4.6★", icon: Star },
                { label: "Safe & Compliant", val: "100%", icon: Users }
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
                onClick={() => setView('onboard')}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Manage My Property <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => setIsExpertDialogOpen(true)}
              >
                Free Consultation <Headphones className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Service Categories Grid */}
          <div className="mb-20">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Management Suite</h3>
              <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {CATEGORIES.map((cat) => (
                <div 
                  key={cat.id}
                  className="flex flex-col items-center justify-center p-6 rounded-3xl border-2 bg-white hover:border-primary/20 transition-all text-center group"
                >
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                    <cat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-slate-900 leading-tight mb-2">{cat.label}</span>
                  <p className="text-[9px] text-muted-foreground font-medium">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mb-12 bg-white p-10 rounded-[3rem] shadow-xl border space-y-8">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="flex-1 w-full relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="Search by city (e.g. Mumbai, Bangalore)..." 
                  className="pl-12 h-14 rounded-2xl border-none bg-slate-50 font-medium text-lg"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Property Type</Label>
                  <Select value={activeType} onValueChange={setActiveType}>
                    <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="pg">PG / Co-living</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Pricing Model</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                      <SelectValue placeholder="All Models" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Models</SelectItem>
                      <SelectItem value="fixed">Fixed Monthly</SelectItem>
                      <SelectItem value="percent">% of Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Manager Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredManagers.map((m) => (
              <Card key={m.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col">
                <div className="p-8 flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center relative overflow-hidden border p-2">
                      <Image src={m.logo} fill alt={m.name} className="object-contain" />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-500 mb-1 justify-end">
                        <Star className="w-4 h-4 fill-yellow-500" />
                        <span className="font-black text-sm">{m.rating}</span>
                      </div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{m.reviews} Reviews</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">{m.name}</h3>
                      <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase">Verified</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-primary" /> {m.areas.join(", ")}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-2">
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                      <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-muted-foreground uppercase">Managed</span>
                        <span className="text-xs font-bold">{m.propertiesManaged}+ Props</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                      <Banknote className="w-3.5 h-3.5 text-orange-500" />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-muted-foreground uppercase">Pricing</span>
                        <span className="text-xs font-bold">{m.pricingModel}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic font-light">"{m.description}"</p>

                  <div className="flex flex-wrap gap-2">
                    {m.services.map(s => <Badge key={s} className="bg-slate-100 text-slate-600 border-none font-bold text-[9px] uppercase tracking-tighter">{s}</Badge>)}
                  </div>
                </div>
                
                <div className="px-8 pb-8 pt-0 flex gap-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold" onClick={() => setSelectedManager(m)}>
                        View Details
                      </Button>
                    </DialogTrigger>
                    {selectedManager && (
                      <DialogContent className="max-w-4xl rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
                        <div className="bg-slate-900 p-8 text-white">
                          <DialogHeader>
                            <div className="flex items-center gap-6">
                              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center p-3 relative overflow-hidden shrink-0">
                                <Image src={selectedManager.logo} fill alt={selectedManager.name} className="object-contain" />
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <DialogTitle className="text-3xl font-black">{selectedManager.name}</DialogTitle>
                                    <div className="text-slate-400 text-lg flex items-center gap-2 pt-1">
                                      <Badge className="bg-primary text-white border-none">{selectedManager.experience} Experience</Badge>
                                      <span className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-yellow-400" /> {selectedManager.rating}</span>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[10px] font-black uppercase text-slate-500">Service Coverage</p>
                                    <p className="text-2xl font-black text-accent">{selectedManager.areas.length} Regions</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </DialogHeader>
                        </div>
                        <div className="p-10 space-y-10 max-h-[70vh] overflow-y-auto">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="col-span-2 space-y-8">
                              <section className="space-y-4">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Company Overview</h4>
                                <p className="text-slate-600 leading-relaxed">{selectedManager.description}</p>
                              </section>
                              
                              <section className="space-y-4">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Services Covered</h4>
                                <div className="grid grid-cols-2 gap-4">
                                  {CATEGORIES.map(c => (
                                    <div key={c.id} className="flex items-center gap-3 p-4 border rounded-2xl bg-slate-50">
                                      <c.icon className="w-5 h-5 text-primary" />
                                      <span className="text-xs font-bold text-slate-700">{c.label}</span>
                                    </div>
                                  ))}
                                </div>
                              </section>

                              <section className="space-y-4">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Management Workflow</h4>
                                <div className="space-y-4">
                                  {[
                                    { t: "Onboarding", d: "Physical audit, photography, and legal paper verification." },
                                    { t: "Tenant Search", d: "Multi-platform listing & strict background checks." },
                                    { t: "Maintenance", d: "Monthly health checks & 24/7 emergency response." },
                                    { t: "Reporting", d: "Monthly financial statements & inventory audits." }
                                  ].map((step, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">{i+1}</div>
                                      <div>
                                        <p className="font-bold text-sm text-slate-900">{step.t}</p>
                                        <p className="text-xs text-slate-500 leading-relaxed">{step.d}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </section>
                            </div>
                            <div className="space-y-6">
                              <Card className="bg-slate-50 p-6 rounded-[2.5rem] border space-y-6 shadow-none">
                                <h5 className="font-black text-xs uppercase tracking-widest text-slate-500 border-b pb-2">Pricing Structure</h5>
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-muted-foreground">Service Fee</span>
                                    <span className="text-primary">{selectedManager.pricingModel}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-muted-foreground">Setup Fee</span>
                                    <span className="text-slate-900">₹ 5,000 (One-time)</span>
                                  </div>
                                </div>
                              </Card>

                              <Card className="bg-primary/5 p-6 rounded-[2.5rem] border border-primary/10 shadow-none">
                                <h5 className="font-black text-[10px] uppercase tracking-widest text-primary mb-4">Certifications</h5>
                                <div className="space-y-3">
                                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> RERA Registered Agent
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> ISO 9001:2015 Certified
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> GST Compliant Firm
                                  </div>
                                </div>
                              </Card>
                            </div>
                          </div>
                        </div>
                        <DialogFooter className="p-8 bg-slate-50 border-t">
                          <Button className="w-full h-14 rounded-xl text-lg font-black" onClick={() => { setView('onboard'); }}>
                            Request Management Proposal
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    )}
                  </Dialog>
                  <Button className="flex-1 rounded-xl h-12 font-bold shadow-lg shadow-primary/10" onClick={() => setView('onboard')}>
                    Get Quote
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Testimonials Section */}
          <div className="mt-32 space-y-16">
            <div className="text-center">
              <Badge variant="secondary" className="mb-4 bg-primary/5 text-primary border-primary/10 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">Client Trust</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Voices of <span className="text-primary">Success</span></h3>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <Card key={i} className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                  <div className="p-10 space-y-8 flex flex-col h-full">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-1">
                        {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                      </div>
                      <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase tracking-widest">{t.role}</Badge>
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
              <Trophy className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Join as a Property Manager</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                Are you a licensed property manager or management firm? Join the Navneet Verified network and scale your operations.
              </p>
            </div>
            <Button 
              onClick={() => setIsPartnerDialogOpen(true)}
              className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0"
            >
              Apply to Join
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
            <h2 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Onboard Your Property</h2>
            <p className="text-muted-foreground text-lg mt-2">Submit your property details for an AI-assisted management strategy and matching.</p>
          </div>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-10 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Building2 className="w-6 h-6 text-primary" /> Property Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <form onSubmit={handleOnboardSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Location</Label>
                    <Input placeholder="City, Locality, Society" required className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Configuration</Label>
                    <Select defaultValue="2bhk">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1bhk">1 BHK</SelectItem>
                        <SelectItem value="2bhk">2 BHK</SelectItem>
                        <SelectItem value="3bhk">3 BHK+</SelectItem>
                        <SelectItem value="villa">Independent Villa</SelectItem>
                        <SelectItem value="commercial">Commercial Office</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Current Status</Label>
                    <Select defaultValue="vacant">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vacant">Vacant</SelectItem>
                        <SelectItem value="rented">Already Rented</SelectItem>
                        <SelectItem value="self">Self Occupied</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Expected Rent (₹/mo)</Label>
                    <Input type="number" placeholder="e.g. 45000" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Preferred Pricing</Label>
                    <Select defaultValue="percent">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percent">% of Rent (Revenue Share)</SelectItem>
                        <SelectItem value="fixed">Fixed Monthly Fee</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="pt-6 border-t space-y-8">
                  <h4 className="font-black text-slate-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" /> Contact Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Owner Name</Label>
                      <Input placeholder="Full Legal Name" className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Owner Mobile</Label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" />
                      </div>
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl shadow-primary/30">
                  Onboard Property <Sparkles className="w-8 h-8" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Expert Consultation Dialog */}
      <Dialog open={isExpertDialogOpen} onOpenChange={setIsExpertDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Management Advisory
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a Navneet Group senior advisor for expert guidance on your real estate portfolio.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Property management services</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</Label>
                <Input placeholder="Enter your name" className="rounded-xl h-12" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-xl h-12" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-xl h-12 pl-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Callback Slot</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><Briefcase className="w-3.5 h-3.5" /> Management Requirement</Label>
              <Textarea placeholder="Describe your property portfolio or specific management concerns..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <Button onClick={handleExpertConsultSubmit} className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20">
              Submit Advisor Request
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
                <Trophy className="w-8 h-8 text-primary" /> Manager Onboarding
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-base pt-2">
                Join India's most trusted real estate ecosystem. Verification is mandatory for all management partners.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Agency Name</Label>
                <Input placeholder="Registered business name" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Founder / Lead Name</Label>
                <Input placeholder="Enter name" className="rounded-xl h-12" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Email ID</Label>
                <Input type="email" placeholder="vendor@company.com" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Mobile Number</Label>
                <Input placeholder="+91 XXXXX XXXXX" className="rounded-xl h-12" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Experience (Years)</Label>
                <Input type="number" placeholder="e.g. 10" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Properties Currently Managed</Label>
                <Input type="number" placeholder="e.g. 500" className="rounded-xl h-12" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-bold">Primary Cities of Operation</Label>
              <Input placeholder="e.g. Mumbai, Bangalore, Pune" className="rounded-xl h-12" />
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-dashed space-y-4 text-center">
              <Label className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Compliance Documentation</Label>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 border rounded-xl bg-white flex flex-col items-center gap-2 cursor-pointer hover:border-primary">
                  <ClipboardCheck className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold uppercase">RERA License</span>
                </div>
                <div className="p-4 border rounded-xl bg-white flex flex-col items-center gap-2 cursor-pointer hover:border-primary">
                  <ClipboardCheck className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold uppercase">GST Cert</span>
                </div>
                <div className="p-4 border rounded-xl bg-white flex flex-col items-center gap-2 cursor-pointer hover:border-primary">
                  <ClipboardCheck className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold uppercase">PAN / Tax ID</span>
                </div>
              </div>
            </div>
            <Button onClick={() => { setIsPartnerDialogOpen(false); toast({ title: "Registration Sent", description: "Verification takes 48 hours." }); }} className="w-full h-14 rounded-xl text-lg font-black">
              Apply to Join Network
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
