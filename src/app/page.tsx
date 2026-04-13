
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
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
  DialogFooter
} from '@/components/ui/dialog';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Building2, 
  Home, 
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
import Image from 'next/image';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';

export default function LandingPage() {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  const handleContactSubmit = () => {
    toast({
      title: "Request Received",
      description: "A Navneet Group specialist will contact you shortly regarding your selected service.",
    });
    setIsContactDialogOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Smart Real Estate. Powered by Navneet Group</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold font-headline text-white mb-6 leading-tight max-w-5xl mx-auto tracking-tight">
            Find Smarter. <span className="text-accent">Live Better.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Navneet Group ensures transparency, authenticity, and intelligent property solutions. Powered by AI-driven insights, verified listings, and a legacy of trust.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-2.5 rounded-[2rem] shadow-2xl">
              <Tabs defaultValue="buy" className="w-full">
                <TabsList className="bg-transparent border-b rounded-none w-full justify-start gap-8 px-8 pb-3">
                  <TabsTrigger value="buy" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-bold">Buy</TabsTrigger>
                  <TabsTrigger value="rent" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-bold">Rent</TabsTrigger>
                  <TabsTrigger value="commercial" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-bold">Commercial</TabsTrigger>
                  <TabsTrigger value="new-projects" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0 font-bold">New Projects</TabsTrigger>
                </TabsList>
                <div className="p-4 flex flex-col md:flex-row gap-4 items-center">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground w-6 h-6" />
                    <Input 
                      className="pl-14 h-16 text-xl border-none focus-visible:ring-0 placeholder:text-muted-foreground/50 rounded-2xl" 
                      placeholder="Try '3BHK near Bandra Kurla Complex under 5Cr with parking'" 
                    />
                  </div>
                  <Button className="h-16 px-12 text-xl rounded-2xl font-bold shadow-xl shadow-primary/30 w-full md:w-auto transition-transform hover:scale-105 active:scale-95">
                    AI Search
                  </Button>
                </div>
              </Tabs>
            </div>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setIsContactDialogOpen(true)}
                className="h-14 px-8 rounded-2xl font-black text-lg bg-accent hover:bg-accent/90 shadow-2xl shadow-accent/20"
              >
                <Headphones className="w-5 h-5 mr-2" /> Talk to Advisor
              </Button>
              <Link href="/services">
                <Button 
                  variant="outline"
                  className="h-14 px-8 rounded-2xl font-black text-lg border-2 border-white/20 text-white hover:bg-white/10"
                >
                  Explore Ecosystem
                </Button>
              </Link>
            </div>

            <p className="mt-8 text-white/60 text-sm flex items-center justify-center gap-2">
               <ShieldCheck className="w-4 h-4 text-accent" /> 100% RERA Verified & Authentic Listings
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { val: "35L+", label: "Verified Listings" },
              { val: "850+", label: "Cities Covered" },
              { val: "2.1Cr+", label: "Trusted Users" },
              { val: "100%", label: "Transparency" }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl md:text-5xl font-bold font-headline text-primary mb-2 group-hover:scale-110 transition-transform">{stat.val}</div>
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="container px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-none shadow-2xl bg-primary text-white p-12 relative overflow-hidden group rounded-[3rem]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-1000" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-8">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold font-headline mb-6 flex items-center gap-3">
                  Our Vision <span className="animate-pulse">🌟</span>
                </h2>
                <p className="text-2xl text-white/90 leading-relaxed font-light">
                  To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless.
                </p>
              </div>
            </Card>

            <Card className="border-none shadow-2xl bg-white p-12 rounded-[3rem]">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 text-primary">
                <Target className="w-10 h-10" />
              </div>
              <h2 className="text-4xl font-bold font-headline mb-8 flex items-center gap-3">
                Our Mission 🎯
              </h2>
              <ul className="space-y-6">
                {[
                  "Eliminate fake listings with a fully verified marketplace",
                  "Empower users with AI-driven, data-backed decisions",
                  "Simplify the property journey from search to closure",
                  "Integrate professionals on a single unified platform",
                  "Deliver a secure, technology-first experience"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-slate-600 group">
                    <div className="w-3 h-3 rounded-full bg-primary mt-2.5 shrink-0 group-hover:scale-150 transition-transform" />
                    <span className="text-xl font-medium">{item}</span>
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
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-6 py-2 px-6 bg-primary/5 text-primary border-primary/20 text-sm font-bold uppercase tracking-widest">
              Why Choose Navneet Group
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Our Key <span className="text-primary">Differentiators</span></h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-light">We leverage cutting-edge technology to bring unparalleled value to the Indian real estate market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all p-10 rounded-[2.5rem] group hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <Cpu className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold mb-4">🧠 Intelligence First</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">AI property scoring, price trends, and demand insights based on real-time behavior.</p>
              <ul className="text-sm text-slate-500 space-y-3 font-medium">
                <li className="flex items-center gap-3"><Sparkles className="w-4 h-4 text-primary" /> Smart behavior-based picks</li>
                <li className="flex items-center gap-3"><TrendingUp className="w-4 h-4 text-primary" /> Predictive price trends</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-all p-10 rounded-[2.5rem] group hover:-translate-y-2">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-8 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <ShieldCheck className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold mb-4">🔐 Trust & Transparency</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">Verified listings and sellers with advanced document validation and risk scoring.</p>
              <ul className="text-sm text-slate-500 space-y-3 font-medium">
                <li className="flex items-center gap-3"><ShieldAlert className="w-4 h-4 text-green-600" /> Fraud identification</li>
                <li className="flex items-center gap-3"><SearchCheck className="w-4 h-4 text-green-600" /> Document validation</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-all p-10 rounded-[2.5rem] group hover:-translate-y-2">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-8 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <BarChart3 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold mb-4">📊 Data Decisions</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">Locality insights, price trends, and rental yield analytics for smart investments.</p>
              <ul className="text-sm text-slate-500 space-y-3 font-medium">
                <li className="flex items-center gap-3"><Globe className="w-4 h-4 text-orange-600" /> Historical property data</li>
                <li className="flex items-center gap-3"><TrendingUp className="w-4 h-4 text-orange-600" /> Investment analytics</li>
              </ul>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-all p-10 rounded-[2.5rem] group hover:-translate-y-2">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-8 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <MessageSquare className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold mb-4">🤝 Complete Ecosystem</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">Agents, builders, and service providers all integrated into one secure platform.</p>
              <ul className="text-sm text-slate-500 space-y-3 font-medium">
                <li className="flex items-center gap-3"><Video className="w-4 h-4 text-purple-600" /> Immersive virtual tours</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-purple-600" /> End-to-end journey</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Features Grid */}
      <section className="py-32 bg-slate-900 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mb-20">
            <h2 className="text-5xl font-bold font-headline mb-8">Why Choose <span className="text-accent">Navneet Group</span></h2>
            <p className="text-xl text-slate-400 font-light">We are committed to delivering a smarter, safer, and more transparent property experience for every user.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { t: "100% Verified Listings", d: "No fake or misleading properties—only authentic and validated listings." },
              { t: "Smarter Decisions with AI", d: "Get insights on pricing, demand, and property value before making a move." },
              { t: "Faster & Easier Journey", d: "From search to site visit to closure—all managed seamlessly." },
              { t: "Transparent & Secure", d: "Clear information, verified documents, and safe communication channels." },
              { t: "Access to Verified Experts", d: "Connect with trusted agents, builders, and property managers." },
              { t: "Advanced Experience", d: "AI search, map-based exploration, and intelligent recommendations." }
            ].map((feature, i) => (
              <div key={i} className="flex gap-6 border-l border-slate-700 pl-8 py-4 hover:border-accent transition-colors">
                <div className="text-accent text-2xl font-bold">0{i+1}</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">{feature.t}</h4>
                  <p className="text-slate-400 leading-relaxed">{feature.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Contact Advisor Dialog */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Contact Advisor
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Get expert guidance from the Navneet Group ecosystem. Our specialists are here to assist you.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2 uppercase tracking-widest text-[10px] text-muted-foreground">Select Required Service</Label>
              <Select defaultValue="all">
                <SelectTrigger className="h-14 rounded-2xl border-2">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</Label>
                <Input placeholder="Your legal name" className="rounded-xl h-12" required />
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
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Callback Time</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl border-2">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><MessageSquare className="w-3.5 h-3.5" /> Message / Requirement</Label>
              <Textarea placeholder="Tell us about your specific property or business requirement..." className="rounded-xl min-h-[100px] p-4 border-2" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an agent via call, SMS, or email regarding the requested service from Navneet Group.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20" onClick={handleContactSubmit}>
                Submit Request
              </Button>
              
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-primary border-primary/20">
                  <Phone className="w-4 h-4" /> Call Now
                </Button>
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-emerald-600 border-emerald-100 bg-emerald-50">
                  <MessageCircle className="w-4 h-4" /> Chat Now
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-24">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
                  <Sparkles className="text-white w-7 h-7" />
                </div>
                <span className="text-3xl font-bold font-headline">
                  Navneet<span className="text-accent">Group</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                PropVerse AI, a Navneet Group initiative, is India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8">Platform</h4>
              <ul className="space-y-4 text-slate-400 text-base">
                <li><Link href="/search" className="hover:text-white transition-colors">Buy Property</Link></li>
                <li><Link href="/search?type=rent" className="hover:text-white transition-colors">Rent Home</Link></li>
                <li><Link href="/new-projects" className="hover:text-white transition-colors">New Projects</Link></li>
                <li><Link href="/commercial" className="hover:text-white transition-colors">Commercial Space</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8">Navneet Solutions</h4>
              <ul className="space-y-4 text-slate-400 text-base">
                <li><Link href="/agents" className="hover:text-white transition-colors">Verified Agents</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Service Marketplace</Link></li>
                <li><Link href="/insights" className="hover:text-white transition-colors">Market Insights</Link></li>
                <li><Link href="/ai-valuation" className="hover:text-white transition-colors">Price Predictor</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8">Contact Us</h4>
              <p className="text-slate-400 text-sm mb-6">Join the legacy of trust. Stay updated with the latest market trends.</p>
              <div className="flex gap-2">
                <Input className="bg-slate-800 border-slate-700 text-white h-12 rounded-xl" placeholder="Email Address" />
                <Button className="bg-accent hover:bg-accent/90 h-12 px-6 rounded-xl">Subscribe</Button>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm">
            <p>© 2024 Navneet Group Real Estate. Built with Trust & Intelligence.</p>
            <div className="flex gap-10">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
              <Link href="/sitemap" className="hover:text-white">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
