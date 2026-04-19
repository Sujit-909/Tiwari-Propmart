
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
} from '@/components/ui/dialog';
import { 
  Search, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  Target, 
  Eye, 
  ShieldAlert, 
  SearchCheck,
  Cpu,
  BarChart3,
  Globe,
  MessageSquare,
  Video,
  CheckCircle,
  Headphones,
  User,
  Mail,
  Phone,
  Clock,
  MessageCircle
} from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import HeroCarousel from '@/components/layout/HeroCarousel';

export default function LandingPage() {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  const handleContactSubmit = () => {
    toast({
      title: "Request Received",
      description: "A PropNavX specialist will contact you shortly regarding your selected service.",
    });
    setIsContactDialogOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="relative pt-20">
        <HeroCarousel />
        
        {/* Floating AI Search - Overlapping with Carousel Bottom */}
        <div className="container relative z-40 -mt-24 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white p-2.5 rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] border">
              <Tabs defaultValue="buy" className="w-full">
                <TabsList className="bg-transparent border-b rounded-none w-full justify-start gap-8 px-10 pb-3">
                  <TabsTrigger value="buy" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-black uppercase tracking-widest h-10">Buy</TabsTrigger>
                  <TabsTrigger value="rent" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-black uppercase tracking-widest h-10">Rent</TabsTrigger>
                  <TabsTrigger value="commercial" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-black uppercase tracking-widest h-10">Commercial</TabsTrigger>
                  <TabsTrigger value="new-projects" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-black uppercase tracking-widest h-10">New Projects</TabsTrigger>
                </TabsList>
                <div className="p-4 flex flex-col md:flex-row gap-4 items-center">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground w-6 h-6" />
                    <Input 
                      className="pl-16 h-18 text-xl border-none focus-visible:ring-0 placeholder:text-muted-foreground/40 rounded-3xl bg-slate-50 font-medium" 
                      placeholder="Try '3BHK near Bandra Kurla Complex under 5Cr'..." 
                    />
                  </div>
                  <Button className="h-18 px-12 text-xl rounded-3xl font-black shadow-2xl shadow-primary/20 w-full md:w-auto transition-all hover:scale-[1.02] active:scale-95 flex gap-3">
                    AI Search <Sparkles className="w-5 h-5 text-accent" />
                  </Button>
                </div>
              </Tabs>
            </div>
            <div className="mt-6 flex items-center justify-center gap-6 text-sm font-bold text-muted-foreground uppercase tracking-widest">
               <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-green-600" /> 100% RERA Verified</span>
               <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
               <span className="flex items-center gap-2"><SearchCheck className="w-4 h-4 text-blue-600" /> AI Document Audits</span>
               <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
               <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4 text-orange-600" /> Zero Spam Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
            {[
              { val: "35L+", label: "Verified Listings" },
              { val: "850+", label: "Cities Covered" },
              { val: "2.1Cr+", label: "Trusted Users" },
              { val: "100%", label: "Transparency" }
            ].map((stat, i) => (
              <div key={i} className="text-center group border-r last:border-0 border-slate-100">
                <div className="text-5xl md:text-6xl font-black font-headline text-slate-900 mb-3 group-hover:text-primary transition-colors tracking-tighter">{stat.val}</div>
                <div className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="container px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-none shadow-2xl bg-slate-900 text-white p-12 relative overflow-hidden group rounded-[3.5rem]">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-[100px] group-hover:scale-150 transition-transform duration-1000" />
              <div className="relative z-10">
                <div className="w-24 h-24 bg-white/5 backdrop-blur-md rounded-3xl flex items-center justify-center mb-10 border border-white/10">
                  <Eye className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-5xl font-black font-headline mb-8 flex items-center gap-4 tracking-tight">
                  Our Vision <Sparkles className="text-accent animate-pulse" />
                </h2>
                <p className="text-3xl text-slate-300 leading-relaxed font-light">
                  To redefine real estate by creating a <span className="text-white font-medium">transparent, intelligent</span> ecosystem where every decision is secure and seamless.
                </p>
              </div>
            </Card>

            <Card className="border-none shadow-2xl bg-white p-12 rounded-[3.5rem] border border-slate-100">
              <div className="w-24 h-24 bg-primary/5 rounded-3xl flex items-center justify-center mb-10 text-primary border border-primary/10">
                <Target className="w-12 h-12" />
              </div>
              <h2 className="text-5xl font-black font-headline mb-10 tracking-tight">
                Our Mission
              </h2>
              <ul className="space-y-8">
                {[
                  "Eliminate fake listings with fully verified marketplace",
                  "Empower users with AI-driven, data-backed decisions",
                  "Simplify property journey from search to closure",
                  "Integrate professionals on a single unified platform",
                  "Deliver a secure, technology-first experience"
                ].map((item, i) => (
                  <li key={i} className="flex gap-6 text-slate-600 group">
                    <div className="w-4 h-4 rounded-full bg-primary mt-2 shrink-0 group-hover:scale-125 transition-all shadow-lg shadow-primary/20" />
                    <span className="text-2xl font-bold tracking-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-32 bg-white">
        <div className="container px-4">
          <div className="text-center mb-24">
            <Badge variant="outline" className="mb-6 py-2 px-8 bg-primary/5 text-primary border-primary/20 text-xs font-black uppercase tracking-[0.3em]">
              PropNavX Edge
            </Badge>
            <h2 className="text-6xl md:text-7xl font-black font-headline mb-8 tracking-tighter">Our Key <span className="text-primary">Differentiators</span></h2>
            <p className="text-muted-foreground text-2xl max-w-3xl mx-auto font-light leading-relaxed">We leverage cutting-edge technology to bring unparalleled value to the Indian real estate market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                <Cpu className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Intelligence First</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">AI property scoring, price trends, and demand insights based on real-time behavior.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><Sparkles className="w-5 h-5 text-primary" /> Smart Match</li>
                <li className="flex items-center gap-3"><TrendingUp className="w-5 h-5 text-primary" /> Price Trends</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-green-600 mb-10 group-hover:bg-green-600 group-hover:text-white transition-all shadow-inner">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Full Trust</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">Verified listings and sellers with advanced document validation and risk scoring.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><ShieldAlert className="w-5 h-5 text-green-600" /> Fraud Protect</li>
                <li className="flex items-center gap-3"><SearchCheck className="w-5 h-5 text-green-600" /> Doc Audit</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center text-orange-600 mb-10 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-inner">
                <BarChart3 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Data Strategy</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">Locality insights, price history, and rental yield analytics for smart investors.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><Globe className="w-5 h-5 text-orange-600" /> Market Data</li>
                <li className="flex items-center gap-3"><TrendingUp className="w-5 h-5 text-orange-600" /> ROI Predictor</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-3xl transition-all p-12 rounded-[3rem] group hover:-translate-y-4 bg-white border border-slate-50">
              <div className="w-20 h-20 bg-purple-50 rounded-3xl flex items-center justify-center text-purple-600 mb-10 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-inner">
                <MessageSquare className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Total Sync</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">Agents, builders, and service providers integrated on one secure platform.</p>
              <ul className="text-sm text-slate-900 space-y-4 font-black uppercase tracking-widest">
                <li className="flex items-center gap-3"><Video className="w-5 h-5 text-purple-600" /> 3D Tours</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-purple-600" /> Pure Support</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Features Grid */}
      <section className="py-40 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full -mr-96 -mt-96 blur-[150px]" />
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mb-24">
            <h2 className="text-6xl md:text-8xl font-black font-headline mb-10 tracking-tighter">Why Choose <span className="text-primary">PropNavX</span></h2>
            <p className="text-2xl text-slate-400 font-light leading-relaxed">Commitment to delivering a smarter, safer, and more transparent property experience for every user in the Indian market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {[
              { t: "100% Verified Listings", d: "No fake or misleading properties—only authentic and validated listings." },
              { t: "Smarter Decisions with AI", d: "Get insights on pricing, demand, and property value before making a move." },
              { t: "Faster & Easier Journey", d: "From search to site visit to closure—all managed seamlessly." },
              { t: "Transparent & Secure", d: "Clear information, verified documents, and safe communication channels." },
              { t: "Access to Verified Experts", d: "Connect with trusted agents, builders, and property managers." },
              { t: "Advanced Experience", d: "AI search, map-based exploration, and intelligent recommendations." }
            ].map((feature, i) => (
              <div key={i} className="flex gap-10 border-l-2 border-slate-800 pl-12 py-6 group hover:border-primary transition-all">
                <div className="text-primary text-4xl font-black tracking-tighter opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                <div>
                  <h4 className="text-3xl font-black mb-4 tracking-tight group-hover:text-primary transition-colors">{feature.t}</h4>
                  <p className="text-slate-400 text-xl font-light leading-relaxed">{feature.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Contact Advisor Dialog */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[3rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-10 text-white">
            <DialogHeader>
              <DialogTitle className="text-4xl font-black flex items-center gap-4">
                <Headphones className="w-10 h-10 text-white" /> Contact Advisor
              </DialogTitle>
              <DialogDescription className="text-white/80 text-lg pt-4 leading-relaxed">
                Get expert guidance from the PropNavX ecosystem. Our specialists are here to assist you in making high-value property decisions.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="space-y-3">
              <Label className="font-black flex items-center gap-2 uppercase tracking-widest text-[10px] text-muted-foreground">Select Required Service</Label>
              <Select defaultValue="all">
                <SelectTrigger className="h-16 rounded-2xl border-2 text-lg font-bold">
                  <SelectValue placeholder="Select Service" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="all">All Services Inquiry</SelectItem>
                  <SelectItem value="registration">Registration & Legal</SelectItem>
                  <SelectItem value="rent">For Rent Assistance</SelectItem>
                  <SelectItem value="sell">For Sale Assistance</SelectItem>
                  <SelectItem value="agent">Agent Registration</SelectItem>
                  <SelectItem value="partner">Partner Program</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="font-bold flex items-center gap-2 text-sm"><User className="w-4 h-4 text-primary" /> Full Name</Label>
                <Input placeholder="Your legal name" className="rounded-2xl h-14 text-lg" required />
              </div>
              <div className="space-y-3">
                <Label className="font-bold flex items-center gap-2 text-sm"><Mail className="w-4 h-4 text-primary" /> Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-2xl h-14 text-lg" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="font-bold flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-primary" /> Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-2xl h-14 pl-14 text-lg" required />
                </div>
              </div>
              <div className="space-y-3">
                <Label className="font-bold flex items-center gap-2 text-sm"><Clock className="w-4 h-4 text-primary" /> Preferred Slot</Label>
                <Select>
                  <SelectTrigger className="h-14 rounded-2xl border-2 font-bold">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl">
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="font-bold flex items-center gap-2 text-sm"><MessageSquare className="w-4 h-4 text-primary" /> Message</Label>
              <Textarea placeholder="Tell us about your specific property or business requirement..." className="rounded-2xl min-h-[120px] p-6 border-2 text-lg" required />
            </div>

            <div className="flex items-start space-x-4 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
              <Checkbox id="consent" className="mt-1.5" required />
              <div className="grid gap-1.5 leading-none">
                <label htmlFor="consent" className="text-sm font-bold leading-relaxed text-slate-600 cursor-pointer">
                  I agree to be contacted by an agent via call, SMS, or email regarding requested PropNavX services.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-6 pt-4">
              <Button className="w-full h-20 rounded-[2rem] text-2xl font-black shadow-2xl shadow-primary/20 transition-all hover:scale-[1.02]" onClick={handleContactSubmit}>
                Submit Request
              </Button>
              
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-16 rounded-2xl font-black text-lg gap-3 border-2">
                  <Phone className="w-5 h-5" /> Call Now
                </Button>
                <Button variant="outline" className="h-16 rounded-2xl font-black text-lg gap-3 border-emerald-100 bg-emerald-50 text-emerald-700">
                  <MessageCircle className="w-5 h-5" /> Chat Now
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-32">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-1 space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/20">
                  <Sparkles className="text-white w-8 h-8" />
                </div>
                <span className="text-4xl font-black font-headline tracking-tighter">
                  PropNavX
                </span>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
              </p>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 uppercase tracking-widest text-slate-500">Platform</h4>
              <ul className="space-y-5 text-slate-400 text-lg font-medium">
                <li><Link href="/search" className="hover:text-primary transition-colors">Buy Property</Link></li>
                <li><Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent Home</Link></li>
                <li><Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link></li>
                <li><Link href="/commercial" className="hover:text-primary transition-colors">Commercial Space</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 uppercase tracking-widest text-slate-500">Solutions</h4>
              <ul className="space-y-5 text-slate-400 text-lg font-medium">
                <li><Link href="/agents" className="hover:text-primary transition-colors">Verified Agents</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Service Marketplace</Link></li>
                <li><Link href="/insights" className="hover:text-primary transition-colors">Market Insights</Link></li>
                <li><Link href="/ai-valuation" className="hover:text-primary transition-colors">Price Predictor</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <h4 className="font-black text-xl mb-2 uppercase tracking-widest text-slate-500">Stay Updated</h4>
              <p className="text-slate-400 text-lg font-light leading-relaxed">Join 50k+ investors receiving weekly data-driven reports on Indian real estate.</p>
              <div className="flex gap-3">
                <Input className="bg-slate-900 border-slate-800 text-white h-14 rounded-2xl text-lg px-6" placeholder="Email Address" />
                <Button className="bg-primary hover:bg-primary/90 h-14 px-8 rounded-2xl font-black">Subscribe</Button>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-8 text-slate-500 text-sm font-bold uppercase tracking-widest">
            <p>© 2024 PropNavX Real Estate. Built with Trust & Intelligence.</p>
            <div className="flex gap-12">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
