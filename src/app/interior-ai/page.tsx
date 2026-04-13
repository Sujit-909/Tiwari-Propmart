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
          {/* Landing Section - Scaled Down for Professionalism */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-0 right-0 hidden lg:block">
               <Badge className="bg-primary text-white border-none py-1.5 px-4 rounded-xl animate-pulse shadow-md text-[10px]">
                  Limited: 10% Off Furniture
               </Badge>
            </div>
            <Badge variant="outline" className="mb-4 py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[9px]">
               Visual Design Intelligence
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black font-headline mb-4 text-slate-900 tracking-tight">
              Transform Your Space with <span className="text-primary">Experts</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light leading-relaxed">
              Curated, customized, and budget-friendly interior solutions powered by top-tier designers and AI concepts.
            </p>
            
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {[
                { label: "Completed", val: "5000+", icon: LayoutGrid },
                { label: "Experts", val: "200+", icon: Users },
                { label: "Rating", val: "4.7★", icon: Star },
                { label: "Verified", val: "100%", icon: ShieldCheck }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center p-4 bg-white rounded-2xl border shadow-sm">
                  <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary mb-2">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="font-black text-xl text-slate-900">{stat.val}</div>
                  <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                onClick={() => setView('quote')}
                className="h-12 px-8 rounded-xl font-bold shadow-lg shadow-primary/20"
              >
                Free Consultation <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="h-12 px-8 rounded-xl font-bold border-2 border-primary/10 text-primary hover:bg-primary/5"
                onClick={() => setIsExpertDialogOpen(true)}
              >
                Talk to Advisor <Headphones className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Service Categories - More Compact */}
          <div className="mb-16">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${activeCategory === cat.id ? 'bg-primary border-primary text-white shadow-md' : 'bg-white hover:border-primary/20 text-slate-600'}`}
                >
                  <cat.icon className={`w-5 h-5 ${activeCategory === cat.id ? 'text-white' : 'text-primary'}`} />
                  <span className="text-[10px] font-black uppercase text-left leading-tight">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Search & Filters - Structured Bar */}
          <div className="mb-10 bg-white p-6 rounded-[2rem] shadow-md border flex flex-col lg:flex-row gap-6 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search city (e.g. Mumbai, Bangalore)..." 
                className="pl-10 h-12 rounded-xl border-none bg-slate-50 font-medium text-sm"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>
            <div className="flex gap-3 w-full lg:w-auto">
              <Select value={activeStyle} onValueChange={setActiveStyle}>
                <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-bold text-xs w-full lg:w-40">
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
              <Select defaultValue="all">
                <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-none font-bold text-xs w-full lg:w-40">
                  <SelectValue placeholder="Experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Exp.</SelectItem>
                  <SelectItem value="10">10+ Yrs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Designer Grid - Professional Business View */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredDesigners.map((d) => (
              <Card key={d.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2rem] bg-white flex flex-col lg:flex-row h-auto lg:h-64">
                <div className="relative w-full lg:w-64 h-48 lg:h-auto overflow-hidden shrink-0">
                  <Image src={d.projects[0]} fill alt={d.name} className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 backdrop-blur-md text-primary border-none px-3 py-1 rounded-full font-bold shadow-sm text-[9px] uppercase">
                       {d.specialization}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">{d.name}</h3>
                        <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3 text-primary" /> {d.areas.join(", ")}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500 justify-end">
                          <Star className="w-3.5 h-3.5 fill-yellow-500" />
                          <span className="font-black text-xs">{d.rating}</span>
                        </div>
                        <p className="text-[9px] font-bold text-muted-foreground uppercase">{d.reviews} Reviews</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 italic font-light">"{d.description}"</p>
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-slate-50 mt-4">
                    <div className="flex gap-4">
                      <div className="space-y-0.5">
                        <p className="text-[8px] text-muted-foreground font-black uppercase">Experience</p>
                        <p className="font-bold text-xs">{d.experience}</p>
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[8px] text-muted-foreground font-black uppercase">Price per sqft</p>
                        <p className="font-bold text-xs text-primary">₹ {d.priceRange.split('-')[0].trim()}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="rounded-lg h-9 font-bold text-xs px-4" onClick={() => setSelectedDesigner(d)}>
                            Portfolio
                          </Button>
                        </DialogTrigger>
                        {selectedDesigner && (
                          <DialogContent className="max-w-4xl rounded-[2rem] p-0 overflow-hidden border-none shadow-2xl">
                            <div className="bg-slate-900 p-6 text-white">
                              <DialogHeader>
                                <div className="flex items-center gap-4">
                                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-2 relative overflow-hidden shrink-0">
                                    <Image src={selectedDesigner.logo} fill alt={selectedDesigner.name} className="object-contain" />
                                  </div>
                                  <div className="flex-1">
                                    <DialogTitle className="text-2xl font-black">{selectedDesigner.name}</DialogTitle>
                                    <div className="flex items-center gap-3 mt-1">
                                      <Badge className="bg-primary text-white border-none text-[9px]">{selectedDesigner.experience} Exp.</Badge>
                                      <span className="flex items-center gap-1 text-yellow-400 text-xs font-bold"><Star className="w-3 h-3 fill-yellow-400" /> {selectedDesigner.rating}</span>
                                    </div>
                                  </div>
                                </div>
                              </DialogHeader>
                            </div>
                            <div className="p-8 space-y-8 max-h-[60vh] overflow-y-auto">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="col-span-2 space-y-8">
                                  <p className="text-slate-600 text-sm leading-relaxed">{selectedDesigner.description}</p>
                                  <div className="grid grid-cols-2 gap-4">
                                    {selectedDesigner.projects.map((p, i) => (
                                      <div key={i} className="relative h-48 rounded-2xl overflow-hidden shadow-md">
                                        <Image src={p} fill alt="Project" className="object-cover" />
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <div className="space-y-4">
                                  <div className="bg-slate-50 p-5 rounded-2xl border space-y-4">
                                    <h5 className="font-black text-[10px] uppercase text-slate-500 border-b pb-2">Information</h5>
                                    <div className="space-y-2">
                                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Standard Price</p>
                                      <p className="text-sm font-black text-primary">{selectedDesigner.priceRange}</p>
                                    </div>
                                    <div className="space-y-2 pt-2 border-t">
                                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Design Styles</p>
                                      <div className="flex flex-wrap gap-1.5 mt-1">
                                        {selectedDesigner.styles.map(s => <Badge key={s} variant="secondary" className="text-[8px] bg-white border">{s}</Badge>)}
                                      </div>
                                    </div>
                                  </div>
                                  <Button className="w-full h-12 rounded-xl font-bold" onClick={() => setView('quote')}>Request Quote</Button>
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        )}
                      </Dialog>
                      <Button size="sm" className="rounded-lg h-9 font-bold text-xs px-4" onClick={() => setView('quote')}>
                        Get Quote
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Testimonials - Refined for Business Look */}
          <div className="mt-24 space-y-10">
            <div className="text-center">
              <Badge variant="secondary" className="mb-3 bg-primary/5 text-primary border-primary/10 px-4 py-1 text-[9px] font-black uppercase tracking-widest">Voices of Success</Badge>
              <h3 className="text-3xl font-black font-headline text-slate-900 tracking-tight">Client Feedback</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <Card key={t.id} className="border-none shadow-lg rounded-[2rem] bg-white p-8 flex flex-col h-full hover:shadow-xl transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-0.5">
                      {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[8px] uppercase">Verified</Badge>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic flex-1">"{t.text}"</p>
                  <div className="pt-6 border-t border-slate-50 mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl overflow-hidden relative shadow-sm">
                      <Image src={t.photo} fill alt={t.name} className="object-cover" />
                    </div>
                    <div>
                      <div className="font-black text-slate-900 text-xs">{t.name}</div>
                      <div className="text-[9px] font-bold text-muted-foreground uppercase">{t.location} • {t.designer}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => setView('marketplace')}
          >
            <ChevronLeft className="w-4 h-4" /> Back to Marketplace
          </Button>

          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-8 border-b text-center">
              <CardTitle className="text-2xl font-black font-headline">Request Project Quote</CardTitle>
              <CardDescription className="text-sm">Get an AI-assisted cost roadmap and professional designer matches.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <form onSubmit={handleQuoteSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Location</Label>
                    <Input placeholder="City, Locality" required className="h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Property Size (Sq.Ft)</Label>
                    <Input type="number" placeholder="e.g. 1200" required className="h-12 rounded-xl" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Rooms</Label>
                    <Select><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="kitchen">Modular Kitchen</SelectItem><SelectItem value="1bhk">1 BHK</SelectItem><SelectItem value="2bhk">2 BHK</SelectItem><SelectItem value="3bhk">3 BHK</SelectItem></SelectContent></Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Budget</Label>
                    <Select><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Budget" /></SelectTrigger><SelectContent><SelectItem value="5">Under 5L</SelectItem><SelectItem value="10">5L - 10L</SelectItem><SelectItem value="20">10L - 20L</SelectItem></SelectContent></Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Style</Label>
                    <Select><SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Style" /></SelectTrigger><SelectContent><SelectItem value="modern">Modern</SelectItem><SelectItem value="minimal">Minimalist</SelectItem><SelectItem value="traditional">Traditional</SelectItem></SelectContent></Select>
                  </div>
                </div>

                <div className="pt-6 border-t space-y-6">
                  <h4 className="font-black text-sm uppercase text-slate-900 tracking-wider">Contact Detail</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Full Name</Label>
                      <Input placeholder="Enter name" required className="h-12 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-muted-foreground ml-1">Mobile</Label>
                      <Input placeholder="+91 XXXXX XXXXX" required className="h-12 rounded-xl" />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full h-16 rounded-2xl text-xl font-black gap-3 shadow-xl transition-all">
                  Generate Quote Roadmap <Sparkles className="w-6 h-6" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Expert Consultation Dialog */}
      <Dialog open={isExpertDialogOpen} onOpenChange={setIsExpertDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-6 text-white text-center">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black flex items-center justify-center gap-3">
                <Headphones className="w-6 h-6 text-white" /> Professional Advisory
              </DialogTitle>
              <DialogDescription className="text-white/80 text-sm pt-1">
                Consult with our senior design panel for your interior project.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase text-muted-foreground">Full Name</Label>
                <Input placeholder="Your name" className="rounded-xl h-11" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase text-muted-foreground">Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-xl h-11" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase text-muted-foreground">Mobile Number</Label>
                <Input placeholder="+91 XXXXX XXXXX" className="rounded-xl h-11" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase text-muted-foreground">Callback Slot</Label>
                <Select>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning</SelectItem>
                    <SelectItem value="Afternoon">Afternoon</SelectItem>
                    <SelectItem value="Evening">Evening</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold text-xs uppercase text-muted-foreground">Message</Label>
              <Textarea placeholder="How can we help you?" className="rounded-xl min-h-[80px]" required />
            </div>

            <Button onClick={handleExpertConsultSubmit} className="w-full h-12 rounded-xl text-lg font-black shadow-md">
              Submit Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
