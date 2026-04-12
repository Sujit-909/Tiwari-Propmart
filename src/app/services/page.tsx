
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
  MessageSquareWarning,
  MessageSquareText,
  CheckCircle2,
  LayoutGrid,
  ShieldAlert,
  HelpCircle,
  Filter
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All services', icon: LayoutGrid },
  { id: 'financial', label: 'Financial & legal', icon: Landmark },
  { id: 'maintenance', label: 'Home & maintenance', icon: Hammer },
  { id: 'professional', label: 'Professional services', icon: Star },
  { id: 'investment', label: 'Investment & strategy', icon: TrendingUp },
  { id: 'support', label: 'Support & feedback', icon: HelpCircle }
];

const ALL_SERVICES = [
  {
    id: 1,
    category: 'investment',
    title: "Smart Property Value Estimator",
    description: "AI-driven market estimates based on historical trends and comparable properties.",
    icon: Calculator,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv1/800/600",
    link: "/ai-valuation",
    aspects: ["Location-based pricing", "Comparable properties (last 6–12 months)", "Price range (min–max)", "AI valuation score", "Historical trends"]
  },
  {
    id: 2,
    category: 'financial',
    title: "Instant Rent Receipt Generator",
    description: "Generate tax-compliant rent receipts instantly for HRA claims.",
    icon: FileText,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/serv2/800/600",
    aspects: ["Tenant & landlord details", "Monthly rent / duration", "PAN details (tax compliance)", "Downloadable PDF", "Auto email"]
  },
  {
    id: 3,
    category: 'financial',
    title: "Home Loan EMI Calculator",
    description: "Precise EMI breakdown with interest vs principal visual analysis.",
    icon: TrendingUp,
    color: "bg-green-50 text-green-600",
    image: "https://picsum.photos/seed/serv3/800/600",
    link: "/loan-eligibility",
    aspects: ["Loan amount", "Interest rate", "Tenure", "EMI breakdown", "Interest vs principal graph"]
  },
  {
    id: 4,
    category: 'financial',
    title: "Home Loan Assistance",
    description: "Expert guidance and pre-approved offers from 15+ major banks.",
    icon: Landmark,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/serv4/800/600",
    link: "/loan-eligibility",
    aspects: ["Loan eligibility check", "Bank comparison", "Interest rates", "Pre-approved offers", "Document checklist"]
  },
  {
    id: 5,
    category: 'maintenance',
    title: "Packers & Movers Services",
    description: "Verified relocation partners for a stress-free shifting experience.",
    icon: Truck,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv5/800/600",
    aspects: ["Source & destination", "Inventory list", "Pricing estimate", "Verified vendors", "Insurance option"]
  },
  {
    id: 6,
    category: 'professional',
    title: "Premium Property Services",
    description: "Boost listing visibility and get priority support for faster closures.",
    icon: Star,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/serv6/800/600",
    aspects: ["Featured listing", "Boost visibility", "Professional photography", "Priority support"]
  },
  {
    id: 7,
    category: 'financial',
    title: "Home Insurance Solutions",
    description: "Protect your asset from fire, theft, and natural disasters.",
    icon: ShieldCheck,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/serv7/800/600",
    aspects: ["Property type", "Coverage options", "Risk coverage (fire, theft, etc.)", "Premium calculator"]
  },
  {
    id: 8,
    category: 'maintenance',
    title: "Home Construction Services",
    description: "End-to-end support from plot planning to contractor selection.",
    icon: Hammer,
    color: "bg-slate-50 text-slate-600",
    image: "https://picsum.photos/seed/serv8/800/600",
    aspects: ["Plot details", "Budget", "Contractor selection", "Timeline", "Material estimation"]
  },
  {
    id: 9,
    category: 'investment',
    title: "AI Property Investment Advisor",
    description: "Maximize portfolio with ROI calculations and rental yield forecasting.",
    icon: Brain,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/serv9/800/600",
    aspects: ["ROI calculation", "Rental yield", "Appreciation forecast", "Risk level", "Investment score"]
  },
  {
    id: 10,
    category: 'investment',
    title: "Property Price Trend Analyzer",
    description: "Analyze 5-year historical data to predict future price movements.",
    icon: LineChart,
    color: "bg-cyan-50 text-cyan-600",
    image: "https://picsum.photos/seed/serv10/800/600",
    aspects: ["5-year trend", "Area comparison", "Price per sq ft", "Demand trends"]
  },
  {
    id: 11,
    category: 'financial',
    title: "Legal Document Verification Service",
    description: "Title deeds, RERA filings, and OC/CC verified by legal experts.",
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
    description: "E-signable, state-wise rental agreements with auto-stamp duty.",
    icon: PenTool,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv12/800/600",
    aspects: ["Auto draft agreement", "State-wise format", "Stamp duty calculation", "E-sign option"]
  },
  {
    id: 13,
    category: 'professional',
    title: "Professional Property Photography",
    description: "HDR visuals and 360° shoots that make properties stand out.",
    icon: Camera,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/serv13/800/600",
    aspects: ["Photographer booking", "Package pricing", "Before/after comparison", "360° shoot"]
  },
  {
    id: 14,
    category: 'professional',
    title: "Virtual Tour & 3D Showcase Service",
    description: "Immersive 3D walkthroughs for virtual property visits.",
    icon: Maximize,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/serv14/800/600",
    aspects: ["360° capture", "3D walkthrough", "Hosting", "Integration with listing"]
  },
  {
    id: 15,
    category: 'maintenance',
    title: "Home Cleaning & Maintenance Services",
    description: "Professional deep cleaning for move-in/move-out readiness.",
    icon: Sparkles,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/serv15/800/600",
    aspects: ["Deep cleaning", "Move-in / move-out cleaning", "AMC services"]
  },
  {
    id: 16,
    category: 'maintenance',
    title: "Interior Design & Renovation Services",
    description: "Budget-friendly renovation and interior solutions.",
    icon: Palette,
    color: "bg-pink-50 text-pink-600",
    image: "https://picsum.photos/seed/serv16/800/600",
    link: "/interior-ai",
    aspects: ["Budget", "Design style", "Vendor selection", "Timeline"]
  },
  {
    id: 17,
    category: 'maintenance',
    title: "Property Management Services",
    description: "Hands-free management for NRIs and busy owners.",
    icon: Building2,
    color: "bg-emerald-50 text-emerald-600",
    image: "https://picsum.photos/seed/serv17/800/600",
    aspects: ["Tenant management", "Rent collection", "Maintenance handling"]
  },
  {
    id: 18,
    category: 'financial',
    title: "Tenant Background Verification",
    description: "Peace of mind with ID, employment, and rental history checks.",
    icon: UserCheck,
    color: "bg-amber-50 text-amber-600",
    image: "https://picsum.photos/seed/serv18/800/600",
    aspects: ["ID verification", "Employment check", "Rental history"]
  },
  {
    id: 19,
    category: 'financial',
    title: "Online Rent Payment & Tracking",
    description: "Centralized dashboard for monthly rent payments and tracking.",
    icon: CreditCard,
    color: "bg-violet-50 text-violet-600",
    image: "https://picsum.photos/seed/serv19/800/600",
    aspects: ["Monthly tracking", "Payment reminders", "Digital receipts"]
  },
  {
    id: 20,
    category: 'support',
    title: "Grievance & Complaint Module",
    description: "Dedicated portal for resolving property and service-related issues.",
    icon: MessageSquareWarning,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/serv20/800/600",
    aspects: ["Direct ticket raising", "Real-time tracking", "Dedicated support team", "Resolution SLAs"]
  },
  {
    id: 21,
    category: 'support',
    title: "Service Feedback Module",
    description: "Help us improve by sharing your experience with our services.",
    icon: MessageSquareText,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv21/800/600",
    aspects: ["Review providers", "Rating metrics", "Experience sharing", "Improvement suggestions"]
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
        <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Your complete <span className="text-primary">expert ecosystem</span></h1>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-light leading-relaxed">
          Discover 21+ verified professional services designed to handle every step of your property journey with intelligence and trust.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="lg:w-72 shrink-0">
          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden sticky top-32">
            <div className="p-6 bg-slate-50 border-b">
              <h3 className="font-bold flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" /> Filter by category
              </h3>
            </div>
            <div className="p-3">
              {SERVICE_CATEGORIES.map(cat => (
                <button 
                  key={cat.id} 
                  onClick={() => setActiveTab(cat.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 font-medium text-sm mb-1 ${activeTab === cat.id ? 'bg-primary text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
                >
                  <cat.icon className={`w-4 h-4 ${activeTab === cat.id ? 'text-white' : 'text-primary'}`} />
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="p-6 bg-slate-50 mt-2 border-t">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-3.5 h-3.5" />
                <Input 
                  placeholder="Find a service..." 
                  className="pl-9 h-10 text-xs rounded-xl bg-white" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((s) => (
              <Card key={s.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col sm:flex-row h-auto sm:h-72">
                <div className="relative w-full sm:w-48 h-48 sm:h-auto overflow-hidden shrink-0">
                   <Image src={s.image} fill alt={s.title} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:hidden" />
                   <div className={`absolute top-4 left-4 w-10 h-10 ${s.color} rounded-xl flex items-center justify-center shadow-lg border-2 border-white`}>
                      <s.icon className="w-5 h-5" />
                   </div>
                </div>
                <CardContent className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{s.title}</CardTitle>
                    <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">
                      {s.description}
                    </p>
                    <div className="grid grid-cols-1 gap-1">
                      {s.aspects.slice(0, 3).map((aspect, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                          {aspect}
                        </div>
                      ))}
                      {s.aspects.length > 3 && (
                        <div className="text-[9px] text-primary font-bold pl-5">+{s.aspects.length - 3} more features</div>
                      )}
                    </div>
                  </div>
                  <div className="pt-4 mt-4 border-t flex justify-between items-center">
                    <Link href={s.link || "#"} className="w-full">
                      <Button variant="ghost" className="p-0 h-auto text-primary font-black group/btn hover:bg-transparent text-sm">
                        Explore service <ArrowRight className="w-4 h-4 ml-1.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="py-20 text-center bg-white/50 border-4 border-dashed rounded-[3rem]">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldAlert className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No services found</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">Try adjusting your search or filters to find what you are looking for.</p>
              <Button onClick={() => {setActiveTab('all'); setSearchQuery('');}} className="mt-8 rounded-xl font-bold">Clear all filters</Button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-950 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden mt-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-48 -mt-48 blur-3xl opacity-50" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
             <Badge className="bg-primary text-white border-none mb-6">Navneet Partners Program</Badge>
             <h2 className="text-4xl md:text-5xl font-bold font-headline mb-8 leading-tight">Become a <span className="text-primary">service partner</span></h2>
             <p className="text-xl text-slate-400 mb-10 font-light leading-relaxed">Join India's most advanced property ecosystem. Reach millions of pre-qualified buyers and manage your operations with AI-driven leads.</p>
             <div className="flex flex-wrap gap-4">
               <Button className="bg-primary hover:bg-primary/90 h-14 px-10 rounded-2xl font-black text-lg shadow-2xl transition-transform hover:scale-105 active:scale-95">Register as vendor</Button>
               <Button variant="outline" className="border-slate-700 text-white hover:bg-white hover:text-slate-950 h-14 px-10 rounded-2xl font-black text-lg">Partner benefits</Button>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
             {[
               { val: "10x", lab: "Lead quality", icon: TrendingUp },
               { val: "100%", lab: "Escrow security", icon: ShieldCheck },
               { val: "AI", lab: "Predictive leads", icon: Brain },
               { val: "24/7", lab: "Expert support", icon: UserCheck }
             ].map((stat, i) => (
               <Card key={i} className="bg-white/5 border-slate-800 p-8 rounded-[2rem] text-center backdrop-blur-md">
                 <div className="flex justify-center mb-4 text-primary">
                    <stat.icon className="w-8 h-8" />
                 </div>
                 <div className="text-3xl font-black text-white mb-1">{stat.val}</div>
                 <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">{stat.lab}</div>
               </Card>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
