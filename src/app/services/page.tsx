
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Truck, 
  Camera, 
  Scale, 
  Landmark, 
  Paintbrush, 
  Hammer, 
  ShieldCheck, 
  Star, 
  MapPin,
  Search,
  ArrowRight,
  Calculator,
  FileText,
  TrendingUp,
  Brain,
  LineChart,
  PenTool,
  Maximize,
  Sparkles,
  Palette,
  Building2,
  UserCheck,
  CreditCard,
  Briefcase
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'financial', label: 'Financial & Legal' },
  { id: 'maintenance', label: 'Home & Maintenance' },
  { id: 'professional', label: 'Professional Services' },
  { id: 'investment', label: 'Investment & Strategy' }
];

const ALL_SERVICES = [
  {
    id: 1,
    category: 'investment',
    title: "Smart Property Value Estimator",
    description: "Get accurate market estimates using AI-driven location data and historical price trends.",
    icon: Calculator,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv1/800/600",
    link: "/ai-valuation",
    aspects: ["Location-based pricing", "Comparable properties (6-12m)", "AI Valuation Score", "Historical trends"]
  },
  {
    id: 2,
    category: 'financial',
    title: "Instant Rent Receipt Generator",
    description: "Generate tax-compliant rent receipts instantly for HRA claims and record keeping.",
    icon: FileText,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/serv2/800/600",
    aspects: ["Tenant & Landlord details", "PAN compliance", "Downloadable PDF", "Auto-email feature"]
  },
  {
    id: 3,
    category: 'financial',
    title: "Home Loan EMI Calculator",
    description: "Plan your finances with our precise EMI breakdown and interest vs principal analysis.",
    icon: TrendingUp,
    color: "bg-green-50 text-green-600",
    image: "https://picsum.photos/seed/serv3/800/600",
    link: "/loan-eligibility",
    aspects: ["Loan amount & Tenure", "Interest rate slider", "Detailed amortization", "Visual graph analysis"]
  },
  {
    id: 4,
    category: 'financial',
    title: "Home Loan Assistance",
    description: "Expert guidance to find the best interest rates and pre-approved offers from 15+ banks.",
    icon: Landmark,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/serv4/800/600",
    link: "/loan-eligibility",
    aspects: ["Eligibility check", "Bank comparison", "Pre-approved offers", "Document checklist"]
  },
  {
    id: 5,
    category: 'professional',
    title: "Packers & Movers Services",
    description: "Verified relocation partners for a stress-free shifting experience with insurance coverage.",
    icon: Truck,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv5/800/600",
    aspects: ["Source & Destination", "Inventory list builder", "Verified vendors", "Insurance options"]
  },
  {
    id: 6,
    category: 'professional',
    title: "Premium Property Services",
    description: "Boost your listing visibility and get priority support for faster closures.",
    icon: Star,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/serv6/800/600",
    aspects: ["Featured listing status", "Priority support", "Pro Photography", "Boost visibility"]
  },
  {
    id: 7,
    category: 'financial',
    title: "Home Insurance Solutions",
    description: "Protect your asset from fire, theft, and natural disasters with tailor-made coverage.",
    icon: ShieldCheck,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/serv7/800/600",
    aspects: ["Risk coverage (Fire, Theft)", "Property type based", "Premium calculator", "Instant policy"]
  },
  {
    id: 8,
    category: 'maintenance',
    title: "Home Construction Services",
    description: "End-to-end construction support from plot planning to contractor selection.",
    icon: Hammer,
    color: "bg-slate-50 text-slate-600",
    image: "https://picsum.photos/seed/serv8/800/600",
    aspects: ["Plot details & Budget", "Contractor selection", "Material estimation", "Timeline tracking"]
  },
  {
    id: 9,
    category: 'investment',
    title: "AI Property Investment Advisor",
    description: "Maximize your portfolio with ROI calculations and rental yield forecasting.",
    icon: Brain,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/serv9/800/600",
    aspects: ["ROI calculation", "Rental yield analytics", "Appreciation forecast", "Investment score"]
  },
  {
    id: 10,
    category: 'investment',
    title: "Property Price Trend Analyzer",
    description: "Analyze 5-year historical data to predict future price movements in your locality.",
    icon: LineChart,
    color: "bg-cyan-50 text-cyan-600",
    image: "https://picsum.photos/seed/serv10/800/600",
    aspects: ["5-year trends", "Area comparison", "Price per sq.ft", "Demand heatmaps"]
  },
  {
    id: 11,
    category: 'financial',
    title: "Legal Document Verification",
    description: "Get your title deeds, RERA filings, and OC/CC verified by legal experts.",
    icon: Scale,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/serv11/800/600",
    link: "/legal-check",
    aspects: ["Title check", "RERA validation", "OC/CC validation", "Legal risk score"]
  },
  {
    id: 12,
    category: 'financial',
    title: "Rental Agreement Generator",
    description: "E-signable, state-wise rental agreements with auto-calculation of stamp duty.",
    icon: PenTool,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv12/800/600",
    aspects: ["Auto draft agreement", "State-wise format", "Stamp duty calc", "E-sign option"]
  },
  {
    id: 13,
    category: 'professional',
    title: "Professional Property Photography",
    description: "Stunning HDR visuals that make your property stand out from the crowd.",
    icon: Camera,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/serv13/800/600",
    aspects: ["Package pricing", "360° shoot", "Pro editing", "Before/After comparisons"]
  },
  {
    id: 14,
    category: 'professional',
    title: "Virtual Tour & 3D Showcase",
    description: "Immersive 3D walkthroughs that allow buyers to visit your property virtually.",
    icon: Maximize,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/serv14/800/600",
    aspects: ["360° capture", "3D walkthrough", "Hosting", "Listing integration"]
  },
  {
    id: 15,
    category: 'maintenance',
    title: "Home Cleaning & Maintenance",
    description: "Professional deep cleaning and AMC services for move-in/move-out readiness.",
    icon: Sparkles,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/serv15/800/600",
    aspects: ["Deep cleaning", "Move-in/out clean", "AMC services", "Verified staff"]
  },
  {
    id: 16,
    category: 'maintenance',
    title: "Interior Design & Renovation",
    description: "Transform your space with budget-friendly, high-style interior solutions.",
    icon: Palette,
    color: "bg-pink-50 text-pink-600",
    image: "https://picsum.photos/seed/serv16/800/600",
    link: "/interior-ai",
    aspects: ["Budget planning", "Style selection", "Vendor selection", "Timeline mgmt"]
  },
  {
    id: 17,
    category: 'maintenance',
    title: "Property Management Services",
    description: "Hands-free management for NRIs and busy owners—from rent collection to repairs.",
    icon: Building2,
    color: "bg-emerald-50 text-emerald-600",
    image: "https://picsum.photos/seed/serv17/800/600",
    aspects: ["Tenant management", "Rent collection", "Maintenance", "Legal liaison"]
  },
  {
    id: 18,
    category: 'financial',
    title: "Tenant Background Verification",
    description: "Ensure peace of mind with ID, employment, and rental history checks for tenants.",
    icon: UserCheck,
    color: "bg-amber-50 text-amber-600",
    image: "https://picsum.photos/seed/serv18/800/600",
    aspects: ["ID verification", "Employment check", "Rental history", "Criminal check"]
  },
  {
    id: 19,
    category: 'financial',
    title: "Online Rent Payment & Tracking",
    description: "A centralized dashboard to pay rent via credit cards and track payment history.",
    icon: CreditCard,
    color: "bg-violet-50 text-violet-600",
    image: "https://picsum.photos/seed/serv19/800/600",
    aspects: ["Monthly tracking", "Payment reminders", "Digital receipts", "Credit card pay"]
  }
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = ALL_SERVICES.filter(service => {
    const matchesTab = activeTab === 'all' || service.category === activeTab;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-6 py-2 px-6 bg-primary/5 text-primary border-primary/20 font-bold uppercase tracking-widest text-xs">
          Navneet Solutions Marketplace
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Your Complete <span className="text-primary">Expert Ecosystem</span></h1>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-light leading-relaxed">
          From AI-driven advisors to legal experts—discover 19+ verified services to handle every step of your property journey.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
          {SERVICE_CATEGORIES.map(cat => (
            <Button 
              key={cat.id} 
              variant={activeTab === cat.id ? "default" : "outline"}
              className="rounded-full px-6 font-bold whitespace-nowrap"
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search services..." 
            className="pl-10 h-12 rounded-2xl" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {filteredServices.map((s) => (
          <Card key={s.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col h-full">
            <div className="relative h-48 overflow-hidden">
               <Image src={s.image} fill alt={s.title} className="object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
               <div className={`absolute top-5 left-5 w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center shadow-lg border-2 border-white`}>
                  <s.icon className="w-6 h-6" />
               </div>
            </div>
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{s.title}</CardTitle>
              <CardDescription className="text-slate-500 text-sm leading-relaxed mb-4">
                {s.description}
              </CardDescription>
              <div className="space-y-2">
                <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground mb-3">Key Aspects</p>
                <div className="grid grid-cols-1 gap-2">
                  {s.aspects.map((aspect, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {aspect}
                    </div>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 pt-0 mt-auto">
              <Link href={s.link || "#"} className="w-full">
                <Button className="w-full h-14 rounded-2xl font-black text-base shadow-lg shadow-primary/10 group-hover:bg-primary transition-all gap-2">
                  Explore Service <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
             <h2 className="text-4xl md:text-5xl font-bold font-headline mb-8 leading-tight">Are you a <span className="text-primary">Service Expert?</span></h2>
             <p className="text-xl text-slate-400 mb-10 font-light leading-relaxed">Join India's most trusted property ecosystem. List your services and reach millions of pre-qualified buyers and sellers.</p>
             <div className="flex flex-wrap gap-4">
               <Button className="bg-primary hover:bg-primary/90 px-10 py-7 text-xl rounded-2xl font-bold shadow-2xl">Register as Vendor</Button>
               <Button variant="outline" className="border-slate-700 text-white hover:bg-white hover:text-slate-900 px-10 py-7 text-xl rounded-2xl font-bold">Partner Benefits</Button>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
             {[
               { val: "10x", lab: "Lead Quality" },
               { val: "100%", lab: "Escrow Security" },
               { val: "AI", lab: "Predictive Leads" },
               { val: "24/7", lab: "Admin Concierge" }
             ].map((stat, i) => (
               <Card key={i} className="bg-white/5 border-slate-800 p-8 rounded-[2rem] text-center backdrop-blur-md">
                 <div className="text-3xl font-black text-primary mb-1">{stat.val}</div>
                 <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">{stat.lab}</div>
               </Card>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
