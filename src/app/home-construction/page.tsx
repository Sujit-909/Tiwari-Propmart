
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
  MessageCircle,
  ExternalLink,
  ChevronLeft,
  Bot,
  Zap,
  Globe,
  Plus,
  LayoutGrid,
  Image as ImageIcon,
  Quote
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
    startingPrice: "₹ 2,800/sq.ft",
    verified: true,
    description: "Premium builders specializing in high-end residential architecture and sustainable smart homes."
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
    startingPrice: "₹ 2,200/sq.ft",
    verified: true,
    description: "Experts in sustainable building materials and cost-effective modular construction techniques."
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
    startingPrice: "₹ 2,500/sq.ft",
    verified: true,
    description: "A legacy of building robust multi-story structures and corporate office spaces with ISO certification."
  },
  {
    id: 4,
    name: "ZenITH Design & Build",
    logo: "https://picsum.photos/seed/build4/100/100",
    experience: "8+ Years",
    areas: ["Hyderabad", "Chennai"],
    specialization: ["Modern Villas", "Interior Fit-outs"],
    rating: 4.6,
    reviews: 190,
    startingPrice: "₹ 2,400/sq.ft",
    verified: true,
    description: "Young and innovative team focusing on contemporary aesthetics and high-speed project delivery."
  },
  {
    id: 5,
    name: "Heritage Restorations",
    logo: "https://picsum.photos/seed/build5/100/100",
    experience: "20+ Years",
    areas: ["Kolkata", "Jaipur"],
    specialization: ["Heritage Buildings", "Boutique Stays"],
    rating: 4.9,
    reviews: 150,
    startingPrice: "₹ 3,500/sq.ft",
    verified: true,
    description: "Specialized in restoring classic Indian architecture and building boutique heritage-style residences."
  },
  {
    id: 6,
    name: "Metro Home Makers",
    logo: "https://picsum.photos/seed/build6/100/100",
    experience: "12+ Years",
    areas: ["Ahmedabad", "Surat"],
    specialization: ["Budget Apartments", "Gated Communities"],
    rating: 4.5,
    reviews: 560,
    startingPrice: "₹ 1,800/sq.ft",
    verified: true,
    description: "Providing high-quality affordable housing solutions across major tier-2 cities in Gujarat."
  },
  {
    id: 7,
    name: "Nova Structurals",
    logo: "https://picsum.photos/seed/build7/100/100",
    experience: "7+ Years",
    areas: ["Pune", "Nashik"],
    specialization: ["Industrial Sheds", "Duplex Homes"],
    rating: 4.4,
    reviews: 120,
    startingPrice: "₹ 2,000/sq.ft",
    verified: true,
    description: "Technical experts in structural engineering and heavy-duty industrial construction."
  },
  {
    id: 8,
    name: "Vastu Shastra Buildcon",
    logo: "https://picsum.photos/seed/build8/100/100",
    experience: "18+ Years",
    areas: ["Nagpur", "Indore"],
    specialization: ["Vastu Compliant Homes", "Plot Development"],
    rating: 4.7,
    reviews: 280,
    startingPrice: "₹ 2,100/sq.ft",
    verified: true,
    description: "Integrating traditional Vastu principles with modern engineering for harmonious living spaces."
  },
  {
    id: 9,
    name: "Regal Mansions India",
    logo: "https://picsum.photos/seed/build9/100/100",
    experience: "14+ Years",
    areas: ["Chandigarh", "Ludhiana"],
    specialization: ["Ultra-Luxury Mansions", "Landscaping"],
    rating: 4.8,
    reviews: 230,
    startingPrice: "₹ 4,000/sq.ft",
    verified: true,
    description: "The preferred choice for luxury farmhouse and estate construction in North India."
  },
  {
    id: 10,
    name: "QuickBuild Prefab",
    logo: "https://picsum.photos/seed/build10/100/100",
    experience: "5+ Years",
    areas: ["Pan India"],
    specialization: ["Prefabricated Homes", "Quick Move-ins"],
    rating: 4.3,
    reviews: 95,
    startingPrice: "₹ 1,500/sq.ft",
    verified: true,
    description: "Disrupting the industry with high-quality prefabricated housing that installs in under 60 days."
  },
  {
    id: 11,
    name: "Southern Craftsmen",
    logo: "https://picsum.photos/seed/build11/100/100",
    experience: "30+ Years",
    areas: ["Kochi", "Trivandrum"],
    specialization: ["Teak-Wood Architecture", "Resorts"],
    rating: 4.9,
    reviews: 410,
    startingPrice: "₹ 3,200/sq.ft",
    verified: true,
    description: "Generations of expertise in Kerala-style wood-heavy luxury construction and resort design."
  },
  {
    id: 12,
    name: "Urban Core Projects",
    logo: "https://picsum.photos/seed/build12/100/100",
    experience: "11+ Years",
    areas: ["Lucknow", "Patna"],
    specialization: ["Turnkey Housing", "Civic Projects"],
    rating: 4.6,
    reviews: 340,
    startingPrice: "₹ 1,900/sq.ft",
    verified: true,
    description: "Reliable government-approved contractors delivering large-scale residential townships."
  }
];

const PORTFOLIO_PROJECTS = [
  { id: 1, title: "The Glass House", type: "Ultra-Luxury Villa", location: "Bandra, Mumbai", image: "https://picsum.photos/seed/p1/800/600", budget: "₹ 12 Cr" },
  { id: 2, title: "Zen Garden Residences", type: "Modern Apartment", location: "Whitefield, Bengaluru", image: "https://picsum.photos/seed/p2/800/600", budget: "₹ 4.5 Cr" },
  { id: 3, title: "Corporate Plaza", type: "Commercial Office", location: "Cyber City, Gurgaon", image: "https://picsum.photos/seed/p3/800/600", budget: "₹ 25 Cr" },
  { id: 4, title: "Emerald Estates", type: "Independent Villa", location: "Jubilee Hills, Hyderabad", image: "https://picsum.photos/seed/p4/800/600", budget: "₹ 8 Cr" }
];

export default function HomeConstructionPage() {
  const [view, setView] = useState<'marketplace' | 'quote'>('marketplace');
  const [searchCity, setSearchCity] = useState('');
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [selectedContractor, setSelectedContractor] = useState<typeof CONTRACTORS[0] | null>(null);

  const filteredContractors = useMemo(() => {
    return CONTRACTORS.filter(c => {
      const cityMatch = !searchCity || c.areas.some(a => a.toLowerCase().includes(searchCity.toLowerCase()));
      return cityMatch;
    });
  }, [searchCity]);

  const handleQuoteSubmit = () => {
    toast({
      title: "Quote Request Submitted",
      description: "Our technical panel is reviewing your plot details. You'll receive AI-verified quotes from 3 contractors within 24 hours.",
    });
    setView('marketplace');
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: "A Navneet Group construction advisor will contact you shortly to assist with your project planning.",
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
                Consult with Expert <Headphones className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-12 bg-white p-8 rounded-[3rem] shadow-xl border flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search by city or area (e.g. Mumbai, Bangalore)..." 
                className="pl-12 h-14 rounded-2xl border-none bg-slate-50 font-medium"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 sm:pb-0">
              {['New Construction', 'Renovation', 'Turnkey', 'Vastu'].map(f => (
                <button 
                  key={f}
                  className={`px-6 h-12 rounded-xl text-xs font-black uppercase tracking-widest bg-slate-50 text-slate-500 hover:bg-slate-100 whitespace-nowrap transition-all`}
                >
                  {f}
                </button>
              ))}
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

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic font-light">"{c.description}"</p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-50">
                    <div className="space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Experience</p>
                      <p className="font-bold text-sm">{c.experience}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Starts From</p>
                      <p className="font-black text-primary text-sm">{c.startingPrice}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {c.specialization.map(s => <Badge key={s} className="bg-slate-100 text-slate-600 border-none font-bold text-[9px] uppercase tracking-tighter">{s}</Badge>)}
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
                              <div>
                                <DialogTitle className="text-3xl font-black">{selectedContractor.name}</DialogTitle>
                                <DialogDescription className="text-slate-400 text-lg flex items-center gap-2 pt-1">
                                  <Badge className="bg-primary text-white border-none">{selectedContractor.experience} Experience</Badge>
                                  <span className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-yellow-400" /> {selectedContractor.rating}</span>
                                </DialogDescription>
                              </div>
                            </div>
                          </DialogHeader>
                        </div>
                        <div className="p-10 space-y-10 max-h-[70vh] overflow-y-auto">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="col-span-2 space-y-6">
                              <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Company Overview</h4>
                              <p className="text-slate-600 leading-relaxed">{selectedContractor.description}</p>
                              
                              <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary pl-4">Project Portfolio</h4>
                              <div className="grid grid-cols-2 gap-4">
                                {[1, 2].map(i => (
                                  <div key={i} className="relative h-48 rounded-2xl overflow-hidden group">
                                    <Image src={`https://picsum.photos/seed/port${i}/400/300`} fill alt="Portfolio" className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                      <p className="text-white text-xs font-bold">Luxury Villa Project #{i}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-6">
                              <div className="bg-slate-50 p-6 rounded-[2rem] border space-y-4">
                                <h5 className="font-black text-xs uppercase tracking-widest text-slate-500">Service Metadata</h5>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center text-sm font-bold">
                                    <span className="text-muted-foreground">Pricing Model</span>
                                    <span className="text-primary">{selectedContractor.startingPrice}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm font-bold">
                                    <span className="text-muted-foreground">ISO Certified</span>
                                    <span className="text-emerald-600">Yes</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm font-bold">
                                    <span className="text-muted-foreground">Timeline</span>
                                    <span className="text-slate-900">8–14 Months</span>
                                  </div>
                                </div>
                              </div>
                              <div className="p-6 bg-primary/5 rounded-[2rem] border-2 border-dashed border-primary/20 space-y-4">
                                <div className="flex items-center gap-2 text-primary">
                                  <Zap className="w-4 h-4" />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Tech Stack</span>
                                </div>
                                <p className="text-xs text-slate-600 font-medium italic">"Uses Navneet AI Audit logs for project tracking."</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <DialogFooter className="p-8 bg-slate-50 border-t">
                          <Button className="w-full h-14 rounded-xl text-lg font-black" onClick={() => setView('quote')}>
                            Request Quote from {selectedContractor.name}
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

          {/* Project Showcase Section */}
          <div className="mt-32 space-y-16">
            <div className="text-center">
              <Badge variant="secondary" className="mb-4 bg-primary/5 text-primary border-primary/10 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">Masterpieces in Motion</Badge>
              <h3 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Portfolio <span className="text-primary">Showcase</span></h3>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PORTFOLIO_PROJECTS.map((p) => (
                <Card key={p.id} className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                  <div className="relative h-64">
                    <Image src={p.image} fill alt={p.title} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 backdrop-blur-md text-primary font-black border-none text-[10px]">{p.budget}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-2">
                    <div className="text-[10px] font-black uppercase text-primary tracking-widest">{p.type}</div>
                    <h4 className="text-lg font-black text-slate-900">{p.title}</h4>
                    <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {p.location}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-32 p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
              <Briefcase className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Join Our Expert Panel</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                Are you a licensed contractor or building firm? Join the Navneet Construction panel and access high-value turnkey projects.
              </p>
            </div>
            <Button className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0">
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
              {/* Plot Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Plot Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <Input placeholder="City, Area, Landmark" className="h-14 rounded-2xl pl-12" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Plot Size (Sq.Ft)</Label>
                  <div className="relative">
                    <LayoutGrid className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <Input type="number" placeholder="e.g. 1200" className="h-14 rounded-2xl pl-12" />
                  </div>
                </div>
              </div>

              {/* Construction Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">No. of Floors</Label>
                  <Select>
                    <SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="g">Ground Only</SelectItem>
                      <SelectItem value="g1">G+1 Floor</SelectItem>
                      <SelectItem value="g2">G+2 Floors</SelectItem>
                      <SelectItem value="g3">G+3 Floors</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Construction Quality</Label>
                  <Select defaultValue="standard">
                    <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic (Economy)</SelectItem>
                      <SelectItem value="standard">Standard (Premium)</SelectItem>
                      <SelectItem value="luxury">Luxury (Ultra)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Expected Start</Label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <Input type="date" className="h-14 rounded-2xl pl-12" />
                  </div>
                </div>
              </div>

              {/* Budget Slider Placeholder */}
              <div className="space-y-6 p-8 bg-primary/5 rounded-[2rem] border border-primary/10">
                <div className="flex justify-between items-center">
                  <Label className="text-sm font-black uppercase tracking-widest text-slate-900">AI Estimated Budget Range</Label>
                  <Badge className="bg-primary text-white font-bold">Smart Estimate</Badge>
                </div>
                <div className="flex items-center gap-4 py-4">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[60%] bg-primary" />
                  </div>
                  <span className="font-black text-lg text-primary">₹ 45L – 65L</span>
                </div>
                <p className="text-[10px] text-muted-foreground italic">* Estimation based on 1200 sq.ft standard construction in your locality.</p>
              </div>

              {/* Contact */}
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
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email ID</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="email" placeholder="name@example.com" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Purpose</Label>
                    <Select defaultValue="own">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="own">Self Residence</SelectItem>
                        <SelectItem value="investment">Investment Property</SelectItem>
                        <SelectItem value="commercial">Commercial Use</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                <Checkbox id="build-consent" className="mt-1" required />
                <div className="grid gap-1 leading-none">
                  <label
                    htmlFor="build-consent"
                    className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                  >
                    I agree to the Navneet Group data handling policy. I consent to my project details being shared with verified construction partners for quote generation and project feasibility study.
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <Button 
                  onClick={handleQuoteSubmit}
                  className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl shadow-primary/30"
                >
                  Generate Professional Quote <Sparkles className="w-8 h-8" />
                </Button>
                <p className="text-center text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                  * Final pricing is subject to architectural design, soil testing, and material market rates.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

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
              
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-primary border-primary/20">
                  <Phone className="w-4 h-4" /> Call Now
                </Button>
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-emerald-600 border-emerald-100 bg-emerald-50">
                  <MessageSquare className="w-4 h-4" /> Chat Now
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
