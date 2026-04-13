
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
  Image as ImageIcon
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
    priceRange: "₹ 1,800 - ₹ 3,500 / sq.ft",
    verified: true,
    styles: ["Modern", "Minimalist"],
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
    priceRange: "₹ 1,200 - ₹ 2,200 / sq.ft",
    verified: true,
    styles: ["Scandinavian", "Eco-friendly"],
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
    priceRange: "₹ 2,500 - ₹ 5,000 / sq.ft",
    verified: true,
    styles: ["Traditional", "Luxury"],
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
    priceRange: "₹ 1,500 - ₹ 2,800 / sq.ft",
    verified: true,
    styles: ["Industrial", "Modern"],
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
    designer: "Studio 9 Architects",
    photo: "https://picsum.photos/seed/u1/100/100"
  },
  {
    id: 2,
    name: "Karan Johar",
    location: "Mumbai",
    text: "Canvas Interiors transformed our 4BHK into a luxury oasis. Their attention to detail in material selection is unmatched.",
    rating: 5,
    designer: "Canvas Interiors",
    photo: "https://picsum.photos/seed/u2/100/100"
  },
  {
    id: 3,
    name: "Meera Malhotra",
    location: "Bangalore",
    text: "Urban Nest Studios did a fantastic job with our modular kitchen. Space optimization was key and they delivered beyond expectations.",
    rating: 4,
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

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {view === 'marketplace' ? (
        <div className="animate-in fade-in duration-700">
          {/* Landing Section */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-0 right-0 hidden lg:block">
               <Badge className="bg-primary text-white border-none py-2 px-6 rounded-2xl animate-pulse shadow-xl">
                  Offer: Get 10% Discount on Furniture!
               </Badge>
            </div>
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Visual Design Intelligence
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Transform Your Space with <span className="text-primary">Expert Interior Designers</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Modern, customized, and budget-friendly interior solutions powered by India's top design talent and AI concepts.
            </p>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Projects Completed", val: "5000+", icon: LayoutGrid },
                { label: "Expert Designers", val: "200+", icon: Users },
                { label: "Avg. Client Rating", val: "4.7★", icon: Star },
                { label: "Verified Partners", val: "100%", icon: ShieldCheck }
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
                Get Free Design Consultation <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => setIsExpertDialogOpen(true)}
              >
                Talk to Design Expert <Headphones className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Service Categories */}
          <div className="mb-20">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Our Design Categories</h3>
              <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all group ${activeCategory === cat.id ? 'bg-primary border-primary text-white shadow-xl scale-105' : 'bg-white border-slate-50 hover:border-primary/20'}`}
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
                  <Label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Design Style</Label>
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
                      <SelectItem value="scandinavian">Scandinavian</SelectItem>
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
                      <SelectItem value="all">Any Experience</SelectItem>
                      <SelectItem value="5">5+ Years</SelectItem>
                      <SelectItem value="10">10+ Years</SelectItem>
                      <SelectItem value="15">15+ Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-50">
               <Badge className="bg-emerald-50 text-emerald-700 border-none px-4 py-2 rounded-full font-bold">
                  <Check className="w-3.5 h-3.5 mr-2" /> Verified Only
               </Badge>
               <Badge variant="outline" className="px-4 py-2 rounded-full font-bold border-primary/20 bg-primary/5 text-primary">
                  <Star className="w-3.5 h-3.5 mr-2" /> 4.5+ Rated
               </Badge>
               <Badge variant="outline" className="px-4 py-2 rounded-full font-bold border-slate-200 bg-slate-50 text-slate-600">
                  <ImageIcon className="w-3.5 h-3.5 mr-2" /> Portfolios Available
               </Badge>
            </div>
          </div>

          {/* Designer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {filteredDesigners.map((d) => (
              <Card key={d.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col lg:flex-row">
                {/* Portfolio Preview Slider/Grid */}
                <div className="relative w-full lg:w-80 h-64 lg:h-auto overflow-hidden shrink-0">
                  <Image src={d.projects[0]} fill alt={d.name} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-white/90 backdrop-blur-md text-primary border-none px-4 py-1.5 rounded-full font-bold shadow-lg text-[10px] uppercase tracking-wider">
                       {d.specialization}
                    </Badge>
                  </div>
                  <div className="absolute bottom-6 right-6">
                    <div className="bg-slate-900/80 backdrop-blur-md text-white px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1.5">
                      <ImageIcon className="w-3 h-3" /> {d.projects.length} Photos
                    </div>
                  </div>
                </div>

                <div className="p-8 flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-black text-slate-900 leading-tight">{d.name}</h3>
                        <Badge className="bg-emerald-50 text-emerald-700 border-none text-[8px] font-black uppercase">Verified</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" /> {d.areas.join(", ")}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-500 mb-1 justify-end">
                        <Star className="w-4 h-4 fill-yellow-500" />
                        <span className="font-black text-sm">{d.rating}</span>
                      </div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{d.reviews} Reviews</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic font-light">"{d.description}"</p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-50">
                    <div className="space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Experience</p>
                      <p className="font-bold text-sm">{d.experience}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Price Range</p>
                      <p className="font-black text-primary text-xs">{d.priceRange}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold" onClick={() => setSelectedDesigner(d)}>
                          View Portfolio
                        </Button>
                      </DialogTrigger>
                      {selectedDesigner && (
                        <DialogContent className="max-w-5xl rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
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
                                      <p className="text-[10px] font-black uppercase text-slate-500">Service Range</p>
                                      <p className="text-xl font-black text-accent">{selectedDesigner.priceRange}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </DialogHeader>
                          </div>
                          <div className="p-10 space-y-10 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                              <div className="col-span-2 space-y-10">
                                <section className="space-y-4">
                                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Company Overview</h4>
                                  <p className="text-slate-600 leading-relaxed">{selectedDesigner.description}</p>
                                </section>
                                
                                <section className="space-y-6">
                                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Portfolio Highlights</h4>
                                  <div className="grid grid-cols-2 gap-6">
                                    {selectedDesigner.projects.map((p, i) => (
                                      <div key={i} className="relative h-60 rounded-3xl overflow-hidden group shadow-lg border-4 border-white">
                                        <Image src={p} fill alt="Portfolio" className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                                          <p className="text-white text-xs font-bold">Featured Design #{i+1}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </section>
                              </div>
                              <div className="space-y-6">
                                <Card className="bg-slate-50 p-8 rounded-[2.5rem] border space-y-6 shadow-none">
                                  <h5 className="font-black text-xs uppercase tracking-widest text-slate-500 border-b pb-2">Design Styles</h5>
                                  <div className="space-y-3">
                                    {selectedDesigner.styles.map(style => (
                                      <div key={style} className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                        <span className="text-sm font-bold text-slate-700">{style}</span>
                                      </div>
                                    ))}
                                  </div>
                                </Card>

                                <Card className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 shadow-none">
                                  <h5 className="font-black text-[10px] uppercase tracking-widest text-primary mb-4">Standard Timelines</h5>
                                  <div className="space-y-4">
                                    <div className="flex justify-between items-center text-xs font-bold">
                                      <span className="text-muted-foreground">Modular Kitchen</span>
                                      <span className="text-primary">25 Days</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs font-bold">
                                      <span className="text-muted-foreground">Full Home (3BHK)</span>
                                      <span className="text-primary">45 - 60 Days</span>
                                    </div>
                                  </div>
                                </Card>

                                <Card className="bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-4">
                                   <div className="flex items-center gap-3">
                                      <ShieldCheck className="w-6 h-6 text-accent" />
                                      <h5 className="font-bold">Project Guarantee</h5>
                                   </div>
                                   <p className="text-xs text-slate-400 leading-relaxed">All projects via Navneet Group include professional quality audits and payment escrow protection.</p>
                                </Card>
                              </div>
                            </div>
                          </div>
                          <DialogFooter className="p-8 bg-slate-50 border-t">
                            <Button className="w-full h-16 rounded-2xl text-xl font-black shadow-xl" onClick={() => { setView('quote'); setIsExpertDialogOpen(false); }}>
                              Request Design Quote from {selectedDesigner.name}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      )}
                    </Dialog>
                    <Button className="flex-1 rounded-xl h-12 font-black shadow-lg shadow-primary/10" onClick={() => setView('quote')}>
                      Get Quote
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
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
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{t.location} • {t.designer}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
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
            <p className="text-muted-foreground text-lg mt-2">Share your property details for an AI-assisted design roadmap and professional quotes.</p>
          </div>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-10 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Palette className="w-6 h-6 text-primary" /> Project Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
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
                    <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="kitchen">Modular Kitchen</SelectItem><SelectItem value="1bhk">Full 1 BHK</SelectItem><SelectItem value="2bhk">Full 2 BHK</SelectItem><SelectItem value="3bhk">Full 3 BHK</SelectItem></SelectContent></Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Budget Range</Label>
                    <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Budget" /></SelectTrigger><SelectContent><SelectItem value="5">Under 5L</SelectItem><SelectItem value="10">5L - 10L</SelectItem><SelectItem value="20">10L - 20L</SelectItem><SelectItem value="plus">20L+</SelectItem></SelectContent></Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Preferred Style</Label>
                    <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Style" /></SelectTrigger><SelectContent><SelectItem value="modern">Modern</SelectItem><SelectItem value="minimal">Minimalist</SelectItem><SelectItem value="traditional">Traditional</SelectItem><SelectItem value="luxury">Luxury</SelectItem></SelectContent></Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Project Timeline</Label>
                  <Select><SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="immediate">Immediate</SelectItem><SelectItem value="1m">Within 1 Month</SelectItem><SelectItem value="3m">3-6 Months</SelectItem></SelectContent></Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                    <Input placeholder="Enter name" required className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                    <Input placeholder="+91 XXXXX XXXXX" required className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email ID</Label>
                    <Input type="email" placeholder="name@example.com" required className="h-14 rounded-2xl" />
                  </div>
                </div>

                <Button type="submit" className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl transition-all hover:scale-[1.02]">
                  Generate Personalized Quote <Sparkles className="w-8 h-8" />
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
                <Headphones className="w-8 h-8 text-white" /> Service Expert Consultation
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a verified Navneet Group specialist for complex interior and design guidance.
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
              <Label className="font-bold flex items-center gap-2"><Palette className="w-3.5 h-3.5" /> Message / Requirement</Label>
              <Textarea placeholder="Describe your design needs, budget, or any specific theme you have in mind..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="expert-consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="expert-consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an expert regarding the requested design services.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button onClick={handleExpertConsultSubmit} className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20">
                Submit Expert Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
