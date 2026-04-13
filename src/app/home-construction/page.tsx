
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
  Hammer, 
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
  ChevronLeft,
  Zap,
  Plus,
  LayoutGrid,
  Quote,
  ShieldAlert,
  HardHat,
  Trophy,
  UserCheck,
  Banknote,
  Award,
  CheckCircle
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

const CONTRACTORS = [
  {
    id: 1,
    name: "Apex Luxury Builders",
    logo: "https://picsum.photos/seed/build1/100/100",
    experience: "15+ Years",
    areas: ["Mumbai", "Pune"],
    specialization: ["Ultra-Luxury Villas", "Turnkey Projects"],
    rating: 4.9,
    reviews: 420,
    startingPrice: 2800,
    verified: true,
    description: "Premium builders specializing in high-end residential architecture and sustainable smart homes.",
    projectsCompleted: 124,
    govtRegistered: true,
    gstVerified: true,
    warranty: true,
    availability: "Immediate",
    projectTypes: ["New Construction", "Interior Work"]
  },
  {
    id: 2,
    name: "GreenEarth Constructions",
    logo: "https://picsum.photos/seed/build2/100/100",
    experience: "10+ Years",
    areas: ["Bangalore", "Mysore"],
    specialization: ["Eco-friendly Homes", "Renovations"],
    rating: 4.7,
    reviews: 310,
    startingPrice: 2200,
    verified: true,
    description: "Experts in sustainable building materials and cost-effective modular construction techniques.",
    projectsCompleted: 85,
    govtRegistered: true,
    gstVerified: true,
    warranty: true,
    availability: "Within 1 Month",
    projectTypes: ["New Construction", "Renovation"]
  },
  {
    id: 3,
    name: "Skyline Infra Group",
    logo: "https://picsum.photos/seed/build3/100/100",
    experience: "25+ Years",
    areas: ["Delhi NCR", "Gurgaon"],
    specialization: ["Commercial Hubs", "Independent Floors"],
    rating: 4.8,
    reviews: 850,
    startingPrice: 2500,
    verified: true,
    description: "A legacy of building robust multi-story structures and corporate office spaces.",
    projectsCompleted: 450,
    govtRegistered: true,
    gstVerified: true,
    warranty: false,
    availability: "Immediate",
    projectTypes: ["New Construction", "Renovation"]
  },
  {
    id: 4,
    name: "Vastu Shastra Homes",
    logo: "https://picsum.photos/seed/build4/100/100",
    experience: "12+ Years",
    areas: ["Hyderabad", "Chennai"],
    specialization: ["Traditional Architecture", "Vastu Compliant"],
    rating: 4.6,
    reviews: 210,
    startingPrice: 2400,
    verified: true,
    description: "Specializing in Vastu-compliant residential homes with traditional aesthetics and modern comfort.",
    projectsCompleted: 62,
    govtRegistered: true,
    gstVerified: true,
    warranty: true,
    availability: "Within 1 Month",
    projectTypes: ["New Construction"]
  },
  {
    id: 5,
    name: "Modern Space Interiors",
    logo: "https://picsum.photos/seed/build5/100/100",
    experience: "8+ Years",
    areas: ["Mumbai", "Navi Mumbai"],
    specialization: ["Apartment Interiors", "Modern Penthouses"],
    rating: 4.9,
    reviews: 540,
    startingPrice: 1800,
    verified: true,
    description: "Leading interior design and execution firm for luxury apartments and corporate offices.",
    projectsCompleted: 310,
    govtRegistered: false,
    gstVerified: true,
    warranty: true,
    availability: "Immediate",
    projectTypes: ["Interior Work", "Renovation"]
  },
  {
    id: 6,
    name: "Heritage Restorations",
    logo: "https://picsum.photos/seed/build6/100/100",
    experience: "30+ Years",
    areas: ["Kolkata", "Jaipur"],
    specialization: ["Heritage Buildings", "Adaptive Reuse"],
    rating: 4.8,
    reviews: 150,
    startingPrice: 3200,
    verified: true,
    description: "Specialized in restoring old heritage structures and bringing them to modern living standards.",
    projectsCompleted: 45,
    govtRegistered: true,
    gstVerified: true,
    warranty: true,
    availability: "Within 1 Month",
    projectTypes: ["Renovation"]
  },
  {
    id: 7,
    name: "Urban Brick Builders",
    logo: "https://picsum.photos/seed/build7/100/100",
    experience: "6+ Years",
    areas: ["Pune", "Nashik"],
    specialization: ["Affordable Housing", "Quick Builds"],
    rating: 4.5,
    reviews: 180,
    startingPrice: 1900,
    verified: true,
    description: "Focusing on rapid construction cycles and high-quality affordable residential units.",
    projectsCompleted: 92,
    govtRegistered: true,
    gstVerified: true,
    warranty: false,
    availability: "Immediate",
    projectTypes: ["New Construction"]
  },
  {
    id: 8,
    name: "DesignCraft Turnkey",
    logo: "https://picsum.photos/seed/build8/100/100",
    experience: "14+ Years",
    areas: ["Ahmedabad", "Surat"],
    specialization: ["Full Turnkey", "Design-Build"],
    rating: 4.7,
    reviews: 290,
    startingPrice: 2600,
    verified: true,
    description: "Your single point of contact for design, procurement, and execution of high-end homes.",
    projectsCompleted: 115,
    govtRegistered: true,
    gstVerified: true,
    warranty: true,
    availability: "Immediate",
    projectTypes: ["New Construction", "Interior Work", "Renovation"]
  }
];

const TESTIMONIALS = [
  { 
    name: "Vikram Singhania", 
    location: "Mumbai",
    role: "Luxury Villa Owner",
    project: "4BHK Turnkey Build",
    contractor: "Apex Luxury Builders",
    rating: 5,
    date: "Jan 2024",
    text: "Apex delivered our dream villa exactly as promised. The transparency in material procurement and the quality of finish is superior. Navneet Group's oversight gave us peace of mind.",
    highlights: ["Superior finish", "Material transparency", "Timely delivery"],
    photo: "https://picsum.photos/seed/u1/100/100"
  },
  { 
    name: "Priya Malhotra", 
    location: "Bengaluru",
    role: "Homeowner",
    project: "Eco-Home Renovation",
    contractor: "GreenEarth Constructions",
    rating: 5,
    date: "Dec 2023",
    text: "Excellent experience with the GreenEarth team. Their focus on sustainable materials didn't compromise on aesthetics. The final quote was very close to the initial estimate.",
    highlights: ["Eco-friendly", "Cost accurate", "Professional team"],
    photo: "https://picsum.photos/seed/u2/100/100"
  }
];

export default function HomeConstructionPage() {
  const [view, setView] = useState<'marketplace' | 'quote'>('marketplace');
  const [searchCity, setSearchCity] = useState('');
  const [activeProjectType, setActiveProjectType] = useState('all');
  const [activeAvailability, setActiveAvailability] = useState('all');
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);
  const [selectedContractor, setSelectedContractor] = useState<typeof CONTRACTORS[0] | null>(null);

  const filteredContractors = useMemo(() => {
    return CONTRACTORS.filter(c => {
      const cityMatch = !searchCity || c.areas.some(a => a.toLowerCase().includes(searchCity.toLowerCase()));
      const typeMatch = activeProjectType === 'all' || c.projectTypes.includes(activeProjectType);
      const availMatch = activeAvailability === 'all' || c.availability === activeAvailability;
      return cityMatch && typeMatch && availMatch;
    });
  }, [searchCity, activeProjectType, activeAvailability]);

  const handleQuoteSubmit = () => {
    toast({
      title: "Quote Request Submitted",
      description: "Our technical panel is reviewing your plot details. You'll receive AI-verified quotes shortly.",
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
      description: "A Navneet Group construction advisor will contact you shortly.",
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
               <Badge className="bg-primary text-white border-none py-2 px-6 rounded-2xl animate-pulse shadow-xl">
                  Offer: Save 15% on Construction!
               </Badge>
            </div>
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Build with Navneet Intelligence
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Build Your Dream Home with <span className="text-primary">Trusted Experts</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              End-to-end construction management with verified contractors, transparent billing, and rigorous quality audits.
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Homes Built", val: "1000+", icon: Home },
                { label: "Verified Partners", val: "300+", icon: Users },
                { label: "Avg. User Rating", val: "4.8★", icon: Star },
                { label: "Safe & Compliant", val: "100%", icon: ShieldCheck }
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
                Get Free Construction Quote <ArrowRight className="w-6 h-6 ml-2" />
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

          {/* Filters Dashboard */}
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
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Project Type</Label>
                  <Select value={activeProjectType} onValueChange={setActiveProjectType}>
                    <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                      <SelectValue placeholder="Project Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="New Construction">New Construction</SelectItem>
                      <SelectItem value="Renovation">Renovation</SelectItem>
                      <SelectItem value="Interior Work">Interior Work</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Availability</Label>
                  <Select value={activeAvailability} onValueChange={setActiveAvailability}>
                    <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                      <SelectValue placeholder="Availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Availability</SelectItem>
                      <SelectItem value="Immediate">Immediate</SelectItem>
                      <SelectItem value="Within 1 Month">Within 1 Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Contractor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredContractors.map((c) => (
              <Card key={c.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col">
                <div className="p-8 flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center relative overflow-hidden border p-2">
                      <Image src={c.logo} fill alt={c.name} className="object-contain" />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-500 mb-1 justify-end">
                        <Star className="w-4 h-4 fill-yellow-500" />
                        <span className="font-black text-sm">{c.rating}</span>
                      </div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{c.reviews} Reviews</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-black text-slate-900 leading-tight">{c.name}</h3>
                      <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase">Verified</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-primary" /> {c.areas.join(", ")}
                    </p>
                  </div>

                  {/* New Metadata Grid */}
                  <div className="grid grid-cols-2 gap-3 py-2">
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                      <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-muted-foreground uppercase">Projects</span>
                        <span className="text-xs font-bold">{c.projectsCompleted}+</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                      <Award className="w-3.5 h-3.5 text-orange-500" />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-muted-foreground uppercase">Certifications</span>
                        <span className="text-[9px] font-bold leading-tight">GST & Govt. Reg</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-muted-foreground uppercase">Warranty</span>
                        <span className="text-xs font-bold">{c.warranty ? 'Yes' : 'On Demand'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-muted-foreground uppercase">Availability</span>
                        <span className="text-[9px] font-bold leading-tight">{c.availability}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic font-light">"{c.description}"</p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-50">
                    <div className="space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Experience</p>
                      <p className="font-bold text-sm">{c.experience}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Starts From</p>
                      <p className="font-black text-primary text-sm">₹ {c.startingPrice}/sq.ft</p>
                    </div>
                  </div>
                </div>
                
                <div className="px-8 pb-8 pt-0 flex gap-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold" onClick={() => setSelectedContractor(c)}>
                        View Details
                      </Button>
                    </DialogTrigger>
                    {selectedContractor && (
                      <DialogContent className="max-w-4xl rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
                        <div className="bg-slate-900 p-8 text-white">
                          <DialogHeader>
                            <div className="flex items-center gap-6">
                              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center p-3 relative overflow-hidden shrink-0">
                                <Image src={selectedContractor.logo} fill alt={selectedContractor.name} className="object-contain" />
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <DialogTitle className="text-3xl font-black">{selectedContractor.name}</DialogTitle>
                                    <div className="text-slate-400 text-lg flex items-center gap-2 pt-1">
                                      <Badge className="bg-primary text-white border-none">{selectedContractor.experience} Experience</Badge>
                                      <span className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-yellow-400" /> {selectedContractor.rating}</span>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[10px] font-black uppercase text-slate-500">Projects Done</p>
                                    <p className="text-2xl font-black text-accent">{selectedContractor.projectsCompleted}</p>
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
                                <p className="text-slate-600 leading-relaxed">{selectedContractor.description}</p>
                              </section>
                              
                              <section className="space-y-4">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Project Types Handled</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedContractor.projectTypes.map(t => (
                                    <Badge key={t} className="bg-slate-100 text-slate-700 py-2 px-4 rounded-xl border-none font-bold">{t}</Badge>
                                  ))}
                                </div>
                              </section>

                              <section className="space-y-4">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Work Portfolio</h4>
                                <div className="grid grid-cols-2 gap-4">
                                  {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="relative h-40 rounded-2xl overflow-hidden group">
                                      <Image src={`https://picsum.photos/seed/port${selectedContractor.id}${i}/400/300`} fill alt="Portfolio" className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                        <p className="text-white text-[10px] font-bold">Verified Completed Project #{i}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </section>
                            </div>
                            <div className="space-y-6">
                              <Card className="bg-slate-50 p-6 rounded-[2.5rem] border space-y-6 shadow-none">
                                <h5 className="font-black text-xs uppercase tracking-widest text-slate-500 border-b pb-2">Technical Certifications</h5>
                                <div className="space-y-4">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedContractor.govtRegistered ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
                                      <ShieldCheck className="w-4 h-4" />
                                    </div>
                                    <span className={`text-xs font-bold ${selectedContractor.govtRegistered ? 'text-slate-900' : 'text-slate-400'}`}>Govt Registered</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedContractor.gstVerified ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
                                      <Building2 className="w-4 h-4" />
                                    </div>
                                    <span className={`text-xs font-bold ${selectedContractor.gstVerified ? 'text-slate-900' : 'text-slate-400'}`}>GST Verified</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedContractor.warranty ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
                                      <Award className="w-4 h-4" />
                                    </div>
                                    <span className={`text-xs font-bold ${selectedContractor.warranty ? 'text-slate-900' : 'text-slate-400'}`}>Comprehensive Warranty</span>
                                  </div>
                                </div>
                              </Card>

                              <Card className="bg-primary/5 p-6 rounded-[2.5rem] border border-primary/10 shadow-none">
                                <h5 className="font-black text-[10px] uppercase tracking-widest text-primary mb-4">Pricing & Slot</h5>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-muted-foreground">Standard Rate</span>
                                    <span className="text-primary">₹ {selectedContractor.startingPrice}/sq.ft</span>
                                  </div>
                                  <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-muted-foreground">Availability</span>
                                    <span className="text-emerald-600">{selectedContractor.availability}</span>
                                  </div>
                                </div>
                              </Card>
                            </div>
                          </div>
                        </div>
                        <DialogFooter className="p-8 bg-slate-50 border-t">
                          <Button className="w-full h-14 rounded-xl text-lg font-black" onClick={() => { setView('quote'); setIsExpertDialogOpen(false); }}>
                            Request Project Quote from {selectedContractor.name}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    )}
                  </Dialog>
                  <Button className="flex-1 rounded-xl h-12 font-bold shadow-lg shadow-primary/10" onClick={() => setView('quote')}>
                    Get Quote
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Fallback */}
          {filteredContractors.length === 0 && (
            <div className="py-24 text-center bg-white/50 border-4 border-dashed rounded-[3rem]">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-black mb-2">No contractors found</h3>
              <p className="text-muted-foreground mb-8">Try adjusting your filters or search city.</p>
              <Button onClick={() => { setSearchCity(''); setActiveProjectType('all'); setActiveAvailability('all'); }} className="rounded-xl px-10 h-12 font-bold">Reset Filters</Button>
            </div>
          )}

          {/* Why Choose Us Section */}
          <div className="mt-32 py-24 bg-white rounded-[3rem] shadow-sm border mb-24 px-12">
            <div className="text-center mb-16">
              <h3 className="text-3xl font-black font-headline text-slate-900">Why Choose <span className="text-primary">Navneet Construction</span></h3>
              <p className="text-muted-foreground mt-2">Setting the gold standard for residential building in India.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { title: "Verified Professionals", desc: "Every contractor undergoes a 5-step background check and license verification.", icon: UserCheck },
                { title: "Transparent Pricing", desc: "Detailed line-item billing with zero hidden costs. Fixed per-sq.ft rates available.", icon: Banknote },
                { title: "Quality Assurance", desc: "Navneet Group engineers perform mandatory quality audits at 8 construction stages.", icon: ShieldCheck },
                { title: "On-time Delivery", desc: "Penalty-backed timelines. If we're late, you get compensated.", icon: Clock }
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-lg text-slate-900 leading-tight">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mt-32 space-y-16">
            <div className="text-center">
              <Badge variant="secondary" className="mb-4 bg-primary/5 text-primary border-primary/10 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">Voices of Success</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">What Our Clients <span className="text-primary">Say</span></h3>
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
                      <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase tracking-widest">Verified Customer</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
                        <HardHat className="w-4 h-4 text-primary" /> {t.project}
                      </div>
                      <div className="p-3 bg-slate-50 rounded-2xl border flex items-center justify-between gap-4">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-tighter shrink-0">Contractor</div>
                        <div className="text-xs font-bold text-primary truncate">{t.contractor}</div>
                      </div>
                    </div>

                    <div className="relative flex-1">
                      <Quote className="w-10 h-10 text-slate-100 absolute -top-4 -left-2 -z-10" />
                      <p className="text-slate-600 leading-relaxed font-medium italic">"{t.text}"</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4">
                      {t.highlights.map((h, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                          <CheckCircle2 className="w-2.5 h-2.5" /> {h}
                        </div>
                      ))}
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

          {/* Partner CTA */}
          <div className="mt-32 p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
              <Trophy className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Join Our Expert Panel</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                Are you a licensed contractor or building firm? Join the Navneet Construction panel and access high-value turnkey projects.
              </p>
            </div>
            <Button 
              onClick={() => setIsPartnerDialogOpen(true)}
              className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0"
            >
              Apply as Contractor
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
            <h2 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Request Construction Quote</h2>
            <p className="text-muted-foreground text-lg mt-2">Submit your plot details for an AI-based cost estimation and contractor matchmaking.</p>
          </div>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-10 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Hammer className="w-6 h-6 text-primary" /> Project Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Plot Location</Label>
                  <Input placeholder="City, Area, Landmark" className="h-14 rounded-2xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Plot Size (Sq.Ft)</Label>
                  <Input type="number" placeholder="e.g. 1200" className="h-14 rounded-2xl" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">No. of Floors</Label>
                  <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="g">Ground Only</SelectItem><SelectItem value="g1">G+1 Floor</SelectItem><SelectItem value="g2">G+2 Floor</SelectItem></SelectContent></Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Construction Quality</Label>
                  <Select defaultValue="standard"><SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="basic">Basic (₹1,800/sqft)</SelectItem><SelectItem value="standard">Standard (₹2,200/sqft)</SelectItem><SelectItem value="premium">Premium (₹2,800/sqft)</SelectItem></SelectContent></Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Expected Start</Label>
                  <Input type="date" className="h-14 rounded-2xl" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                  <Input placeholder="Enter your name" className="h-14 rounded-2xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                  <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email ID</Label>
                  <Input type="email" placeholder="name@example.com" className="h-14 rounded-2xl" />
                </div>
              </div>
              <Button onClick={handleQuoteSubmit} className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl">
                Generate Professional Quote <Sparkles className="w-8 h-8" />
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Apply as Contractor Dialog */}
      <Dialog open={isPartnerDialogOpen} onOpenChange={setIsPartnerDialogOpen}>
        <DialogContent className="max-w-3xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-slate-900 p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Briefcase className="w-8 h-8 text-primary" /> Contractor Onboarding
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-base pt-2">
                Join India's most trusted real estate ecosystem. Verification is mandatory for all construction partners.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Company Name</Label>
                <Input placeholder="Enter registered name" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Owner Name</Label>
                <Input placeholder="Enter owner name" className="rounded-xl h-12" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Email ID</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input type="email" placeholder="vendor@company.com" className="rounded-xl h-12 pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-xl h-12 pl-12" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Experience (Years)</Label>
                <Input type="number" placeholder="e.g. 5" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Total Assignments Served</Label>
                <Input type="number" placeholder="e.g. 500" className="rounded-xl h-12" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">GST Number</Label>
                  <span className="text-[10px] text-green-600 font-bold uppercase">Business ID</span>
                </div>
                <Input placeholder="27XXXXX..." className="rounded-xl h-12 uppercase" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">PAN Number</Label>
                  <span className="text-[10px] text-green-600 font-bold uppercase">Tax ID</span>
                </div>
                <Input placeholder="ABCDE1234F" className="rounded-xl h-12 uppercase" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-bold">Primary Office Address</Label>
              <Textarea placeholder="Full registered office address" className="rounded-xl min-h-[100px] p-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Primary Service Areas (Cities)</Label>
                <Input placeholder="e.g. Mumbai, Pune, Thane" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Preferred Connect Slot</Label>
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

            <Button onClick={handlePartnerSubmit} className="w-full h-14 rounded-xl text-lg font-black shadow-xl">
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
                <Headphones className="w-8 h-8 text-white" /> Construction Advisory
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a Navneet Group construction specialist for expert guidance on your building project.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Home construction services</Badge>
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
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Project Requirement</Label>
              <Textarea placeholder="Briefly describe your construction project, location, and any specific architectural style you prefer..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="build-expert-consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="build-expert-consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an expert regarding the requested construction services.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20" onClick={handleExpertConsultSubmit}>
                Submit Expert Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
