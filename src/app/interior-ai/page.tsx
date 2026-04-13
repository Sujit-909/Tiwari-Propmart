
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
  Palette, 
  Sparkles, 
  Star, 
  CheckCircle2, 
  Users, 
  Home, 
  Building2, 
  Hammer, 
  Camera, 
  Search, 
  Filter, 
  ArrowRight, 
  MapPin, 
  ChevronLeft, 
  Clock, 
  ShieldCheck, 
  Headphones, 
  Mail, 
  Phone, 
  User, 
  Check, 
  Bot,
  LayoutGrid,
  Quote,
  Zap,
  HardHat,
  Maximize,
  Image as ImageIcon,
  Award,
  UserCheck,
  Banknote,
  Trophy,
  Upload,
  FileText
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

const CATEGORIES = [
  { id: 'full', label: 'Full Home Interior', icon: Home },
  { id: 'kitchen', label: 'Modular Kitchen', icon: Zap },
  { id: 'bedroom', label: 'Bedroom Design', icon: Palette },
  { id: 'office', label: 'Office Interior', icon: Building2 },
  { id: 'renovation', label: 'Renovation/Remodeling', icon: Hammer }
];

const DESIGNERS = [
  {
    id: 1,
    name: "Canvas Interiors",
    logo: "https://picsum.photos/seed/d1/100/100",
    experience: "10+ Years",
    areas: ["Mumbai", "Pune"],
    specialization: "Luxury Modern",
    rating: 4.9,
    reviews: 320,
    priceRange: "₹ 1,800",
    verified: true,
    styles: ["Modern", "Minimalist"],
    projectsCompleted: 240,
    warranty: true,
    availability: "Immediate",
    govtRegistered: true,
    gstVerified: true,
    projects: [
      "https://picsum.photos/seed/dp1/800/600",
      "https://picsum.photos/seed/dp2/800/600",
      "https://picsum.photos/seed/dp3/800/600"
    ],
    description: "Specialized in creating high-end, functional spaces that blend aesthetics with ergonomics. Our team of 25+ designers ensures each project is a unique masterpiece."
  },
  {
    id: 2,
    name: "Urban Nest Studios",
    logo: "https://picsum.photos/seed/d2/100/100",
    experience: "6+ Years",
    areas: ["Bangalore", "Mysore"],
    specialization: "Scandinavian Minimal",
    rating: 4.7,
    reviews: 180,
    priceRange: "₹ 1,200",
    verified: true,
    styles: ["Scandinavian", "Eco-friendly"],
    projectsCompleted: 115,
    warranty: true,
    availability: "Within 1 Month",
    govtRegistered: true,
    gstVerified: true,
    projects: [
      "https://picsum.photos/seed/dp4/800/600",
      "https://picsum.photos/seed/dp5/800/600",
      "https://picsum.photos/seed/dp6/800/600"
    ],
    description: "Affordable luxury designs for urban apartments focusing on light and space. We prioritize sustainable materials without compromising on style."
  },
  {
    id: 3,
    name: "Heritage Homes Design",
    logo: "https://picsum.photos/seed/d3/100/100",
    experience: "15+ Years",
    areas: ["Delhi NCR", "Gurgaon"],
    specialization: "Classic Traditional",
    rating: 4.8,
    reviews: 450,
    priceRange: "₹ 2,500",
    verified: true,
    styles: ["Traditional", "Luxury"],
    projectsCompleted: 380,
    warranty: true,
    availability: "Immediate",
    govtRegistered: true,
    gstVerified: true,
    projects: [
      "https://picsum.photos/seed/dp7/800/600",
      "https://picsum.photos/seed/dp8/800/600",
      "https://picsum.photos/seed/dp9/800/600"
    ],
    description: "Bringing timeless elegance to modern bungalows and independent floors. We specialize in intricate woodwork and traditional Indian aesthetics."
  },
  {
    id: 4,
    name: "Studio 9 Architects",
    logo: "https://picsum.photos/seed/d4/100/100",
    experience: "8+ Years",
    areas: ["Hyderabad", "Chennai"],
    specialization: "Industrial Loft",
    rating: 4.6,
    reviews: 210,
    priceRange: "₹ 1,500",
    verified: true,
    styles: ["Industrial", "Modern"],
    projectsCompleted: 95,
    warranty: false,
    availability: "Within 1 Month",
    govtRegistered: true,
    gstVerified: true,
    projects: [
      "https://picsum.photos/seed/dp10/800/600",
      "https://picsum.photos/seed/dp11/800/600",
      "https://picsum.photos/seed/dp12/800/600"
    ],
    description: "Cutting-edge architectural design for commercial spaces and modern studios. Known for using raw materials and bold structural elements."
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sunita Reddy",
    location: "Hyderabad",
    text: "The 3D visualizations were so accurate. The final outcome was exactly like the renders. Professional team and timely delivery.",
    rating: 5,
    service: "Full Home Interior",
    designer: "Studio 9 Architects",
    photo: "https://picsum.photos/seed/u1/100/100"
  },
  {
    id: 2,
    name: "Karan Johar",
    location: "Mumbai",
    text: "Canvas Interiors transformed our 4BHK into a luxury oasis. Their attention to detail in material selection is unmatched.",
    rating: 5,
    service: "Luxury Penthouse",
    designer: "Canvas Interiors",
    photo: "https://picsum.photos/seed/u2/100/100"
  },
  {
    id: 3,
    name: "Meera Malhotra",
    location: "Bangalore",
    text: "Urban Nest Studios did a fantastic job with our modular kitchen. Space optimization was key and they delivered beyond expectations.",
    rating: 4,
    service: "Modular Kitchen",
    designer: "Urban Nest Studios",
    photo: "https://picsum.photos/seed/u3/100/100"
  }
];

export default function InteriorDesignPage() {
  const [view, setView] = useState<'marketplace' | 'quote'>('marketplace');
  const [searchCity, setSearchCity] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeStyle, setActiveStyle] = useState('all');
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);
  const [selectedDesigner, setSelectedDesigner] = useState<typeof DESIGNERS[0] | null>(null);

  const filteredDesigners = useMemo(() => {
    return DESIGNERS.filter(d => {
      const cityMatch = !searchCity || d.areas.some(a => a.toLowerCase().includes(searchCity.toLowerCase()));
      const categoryMatch = activeCategory === 'all' || d.specialization.toLowerCase().includes(activeCategory.toLowerCase());
      const styleMatch = activeStyle === 'all' || d.styles.some(s => s.toLowerCase() === activeStyle.toLowerCase());
      return cityMatch && categoryMatch && styleMatch;
    });
  }, [searchCity, activeCategory, activeStyle]);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Quote Request Sent",
      description: "Our design consultants will review your requirements and get back within 24 hours.",
    });
    setView('marketplace');
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A Navneet Group design specialist will contact you shortly.",
    });
    setIsExpertDialogOpen(false);
  };

  const handlePartnerSubmit = () => {
    toast({
      title: "Application Received",
      description: "Our compliance team will review your business documents. Verification takes 48 hours.",
    });
    setIsPartnerDialogOpen(false);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {view === 'marketplace' ? (
        <div className="animate-in fade-in duration-700">
          {/* Landing Section */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-0 right-0 hidden lg:block">
               <Badge className="bg-primary text-white border-none py-2 px-6 rounded-2xl animate-pulse shadow-xl">
                  Offer: Get 10% Off Modular Kitchens!
               </Badge>
            </div>
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Visual Design Intelligence
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Transform Your Space with <span className="text-primary">Trusted Designers</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Curated, customized, and budget-friendly interior solutions powered by top-tier designers and AI concepts.
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Completed", val: "5000+", icon: LayoutGrid },
                { label: "Design Experts", val: "200+", icon: Users },
                { label: "Avg. Rating", val: "4.7★", icon: Star },
                { label: "Verified", val: "100%", icon: ShieldCheck }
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
                Free Design Consultation <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => setIsExpertDialogOpen(true)}
              >
                Talk to Advisor <Headphones className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Service Categories Grid */}
          <div className="mb-20">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Our Design Suite</h3>
              <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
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
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Preferred Style</Label>
                  <Select value={activeStyle} onValueChange={setActiveStyle}>
                    <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                      <SelectValue placeholder="Style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Styles</SelectItem>
                      <SelectItem value="modern">Modern</SelectItem>
                      <SelectItem value="minimalist">Minimalist</SelectItem>
                      <SelectItem value="traditional">Traditional</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Experience</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="h-14 rounded-2xl bg-slate-50 border-none font-bold">
                      <SelectValue placeholder="Experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Exp.</SelectItem>
                      <SelectItem value="5">5+ Years</SelectItem>
                      <SelectItem value="10">10+ Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Designer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredDesigners.map((d) => (
              <Card key={d.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col lg:flex-row h-auto lg:h-[280px]">
                <div className="relative w-full lg:w-80 h-56 lg:h-auto overflow-hidden shrink-0">
                  <Image src={d.projects[0]} fill alt={d.name} className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 backdrop-blur-md text-primary border-none px-3 py-1 rounded-full font-bold shadow-sm text-[9px] uppercase">
                       {d.specialization}
                    </Badge>
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">{d.name}</h3>
                          <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase">Verified</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-primary" /> {d.areas.join(", ")}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500 justify-end">
                          <Star className="w-4 h-4 fill-yellow-500" />
                          <span className="font-black text-sm">{d.rating}</span>
                        </div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">{d.reviews} Reviews</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                        <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                        <div className="flex flex-col">
                          <span className="text-[8px] font-black text-muted-foreground uppercase">Projects</span>
                          <span className="text-xs font-bold">{d.projectsCompleted}+</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <div className="flex flex-col">
                          <span className="text-[8px] font-black text-muted-foreground uppercase">Warranty</span>
                          <span className="text-xs font-bold">{d.warranty ? 'Yes' : 'No'}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 italic font-light">"{d.description}"</p>
                  </div>

                  <div className="flex items-center justify-between py-4 border-t border-slate-50 mt-4">
                    <div className="flex gap-6">
                      <div className="space-y-0.5">
                        <p className="text-[9px] text-muted-foreground font-black uppercase">Experience</p>
                        <p className="font-bold text-sm">{d.experience}</p>
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[9px] text-muted-foreground font-black uppercase">Price Range</p>
                        <p className="font-black text-sm text-primary">{d.priceRange}/sq.ft</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="rounded-xl h-11 font-bold" onClick={() => setSelectedDesigner(d)}>
                            Portfolio
                          </Button>
                        </DialogTrigger>
                        {selectedDesigner && (
                          <DialogContent className="max-w-4xl rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
                            <div className="bg-slate-900 p-8 text-white">
                              <DialogHeader>
                                <div className="flex items-center gap-6">
                                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center p-3 relative overflow-hidden shrink-0">
                                    <Image src={selectedDesigner.logo} fill alt={selectedDesigner.name} className="object-contain" />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <DialogTitle className="text-3xl font-black">{selectedDesigner.name}</DialogTitle>
                                        <div className="text-slate-400 text-lg flex items-center gap-2 pt-1">
                                          <Badge className="bg-primary text-white border-none">{selectedDesigner.experience} Experience</Badge>
                                          <span className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-yellow-400" /> {selectedDesigner.rating}</span>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <p className="text-[10px] font-black uppercase text-slate-500">Design Match</p>
                                        <p className="text-2xl font-black text-accent">98%</p>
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
                                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">About Designer</h4>
                                    <p className="text-slate-600 leading-relaxed">{selectedDesigner.description}</p>
                                  </section>
                                  <section className="space-y-4">
                                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Signature Portfolio</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                      {selectedDesigner.projects.map((p, i) => (
                                        <div key={i} className="relative h-48 rounded-2xl overflow-hidden shadow-md">
                                          <Image src={p} fill alt="Project" className="object-cover" />
                                        </div>
                                      ))}
                                    </div>
                                  </section>
                                </div>
                                <div className="space-y-6">
                                  <Card className="bg-slate-50 p-6 rounded-[2.5rem] border space-y-6 shadow-none">
                                    <h5 className="font-black text-xs uppercase tracking-widest text-slate-500 border-b pb-2">Business Data</h5>
                                    <div className="space-y-4">
                                      <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                                        <span className="text-xs font-bold">GST & PAN Verified</span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <Award className="w-5 h-5 text-orange-500" />
                                        <span className="text-xs font-bold">Award Winning Studio</span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5 text-blue-600" />
                                        <span className="text-xs font-bold">Avg. Turnaround: 45 Days</span>
                                      </div>
                                    </div>
                                  </Card>
                                  <Button className="w-full h-14 rounded-xl text-lg font-black" onClick={() => setView('quote')}>
                                    Request Custom Quote
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        )}
                      </Dialog>
                      <Button className="rounded-xl h-11 font-bold shadow-lg shadow-primary/10" onClick={() => setView('quote')}>
                        Get Quote
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Why Choose Us Section */}
          <div className="mt-32 py-24 bg-white rounded-[3rem] shadow-sm border mb-24 px-12">
            <div className="text-center mb-16">
              <h3 className="text-3xl font-black font-headline text-slate-900">Why Choose <span className="text-primary">Navneet Interiors</span></h3>
              <p className="text-muted-foreground mt-2">Elite visual design intelligence at your service.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { title: "Verified Professionals", desc: "Every designer undergoes a rigorous 5-step background check and portfolio verification.", icon: UserCheck },
                { title: "Transparent Pricing", desc: "Detailed breakdown of material and labor costs with zero hidden charges.", icon: Banknote },
                { title: "Quality Assurance", desc: "Navneet Group engineers perform quality audits at 5 design execution stages.", icon: ShieldCheck },
                { title: "On-time Delivery", desc: "Project timelines backed by performance penalties. If we're late, you get compensated.", icon: Clock }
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
                        <Palette className="w-4 h-4 text-primary" /> {t.service}
                      </div>
                      <div className="p-3 bg-slate-50 rounded-2xl border flex items-center justify-between gap-4">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-tighter shrink-0">Designer</div>
                        <div className="text-xs font-bold text-primary truncate">{t.designer}</div>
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
              <Trophy className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Join as a Service Partner</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                Are you a professional designer or interior firm? Join India's most trusted real estate ecosystem and expand your reach.
              </p>
            </div>
            <Button 
              onClick={() => setIsPartnerDialogOpen(true)}
              className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0"
            >
              Apply as Partner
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
            <h2 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Request Design Quote</h2>
            <p className="text-muted-foreground text-lg mt-2">Submit your property details for an AI-assisted cost roadmap and matching.</p>
          </div>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-10 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Palette className="w-6 h-6 text-primary" /> Design Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              <form onSubmit={handleQuoteSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Location</Label>
                    <Input placeholder="City, Locality" required className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Size (Sq.Ft)</Label>
                    <Input type="number" placeholder="e.g. 1200" required className="h-14 rounded-2xl" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Rooms to Design</Label>
                    <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="kitchen">Modular Kitchen</SelectItem><SelectItem value="1bhk">1 BHK Full</SelectItem><SelectItem value="2bhk">2 BHK Full</SelectItem><SelectItem value="3bhk">3 BHK Full</SelectItem></SelectContent></Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Budget (Lakhs)</Label>
                    <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select Budget" /></SelectTrigger><SelectContent><SelectItem value="5">Under 5L</SelectItem><SelectItem value="10">5L - 10L</SelectItem><SelectItem value="20">10L - 20L</SelectItem><SelectItem value="20plus">20L+</SelectItem></SelectContent></Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Design Style</Label>
                    <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select Style" /></SelectTrigger><SelectContent><SelectItem value="modern">Modern</SelectItem><SelectItem value="minimalist">Minimalist</SelectItem><SelectItem value="traditional">Traditional</SelectItem><SelectItem value="luxury">Luxury</SelectItem></SelectContent></Select>
                  </div>
                </div>

                <div className="pt-6 border-t space-y-8">
                  <h4 className="font-black text-slate-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" /> Contact Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                      <Input placeholder="Enter your name" className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" />
                      </div>
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl shadow-primary/30">
                  Generate Design Roadmap <Sparkles className="w-8 h-8" />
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
                <Headphones className="w-8 h-8 text-white" /> Design Advisory
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a Navneet Group design specialist for expert guidance on your interior project.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Interior design & renovation</Badge>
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
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Slot</Label>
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
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Project Message</Label>
              <Textarea placeholder="Describe your design needs or specific questions for our expert..." className="rounded-xl min-h-[100px] p-4" required />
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
                <Trophy className="w-8 h-8 text-primary" /> Designer Onboarding
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-base pt-2">
                Join India's most trusted design ecosystem. Verification is mandatory for all partners.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">Studio/Company Name</Label>
                <Input placeholder="Enter registered name" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Lead Designer Name</Label>
                <Input placeholder="Enter owner name" className="rounded-xl h-12" />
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
                <Input type="number" placeholder="e.g. 5" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Total Projects Served</Label>
                <Input type="number" placeholder="e.g. 100" className="rounded-xl h-12" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold">GST Number</Label>
                <Input placeholder="27XXXXX..." className="rounded-xl h-12 uppercase" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">PAN Number</Label>
                <Input placeholder="ABCDE1234F" className="rounded-xl h-12 uppercase" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-bold">Studio Address</Label>
              <Textarea placeholder="Full registered studio address" className="rounded-xl min-h-[100px] p-4" />
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-dashed space-y-4">
              <Label className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Document Upload (KYC)</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-white text-center gap-2 cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-bold">Studio License</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-white text-center gap-2 cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-bold">Portfolio PDF</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 border rounded-xl bg-white text-center gap-2 cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-bold">Identity Proof</span>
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

            <Button onClick={handlePartnerSubmit} className="w-full h-14 rounded-xl text-lg font-black">
              Apply to Join Network
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
