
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
  Filter,
  Check
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services', icon: LayoutGrid },
  { id: 'financial', label: 'Financial & Legal', icon: Landmark },
  { id: 'maintenance', label: 'Home & Maintenance', icon: Hammer },
  { id: 'professional', label: 'Professional Services', icon: Star },
  { id: 'investment', label: 'Investment & Strategy', icon: TrendingUp },
  { id: 'support', label: 'Support & Feedback', icon: HelpCircle }
];

const ALL_SERVICES = [
  {
    id: 1,
    category: 'investment',
    title: "Smart Property Value Estimator",
    description: "Leverage India's most advanced AI valuation engine. We process local registry data (IGRS), demand heatmaps, and historical price movements to provide a precise market estimate.",
    icon: Calculator,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv1/800/600",
    link: "/ai-valuation",
    aspects: [
      "Hyper-local micro-market pricing analysis",
      "Comparable properties (actual transactions from last 12 months)",
      "Dynamic price range (Minimum–Maximum estimate)",
      "AI valuation confidence score based on data density",
      "5-year historical price appreciation analysis"
    ]
  },
  {
    id: 2,
    category: 'financial',
    title: "Instant Rent Receipt Generator",
    description: "Stay tax-compliant and claim HRA effortlessly. Our tool generates legally valid rent receipts with automated landlord PAN verification and digital signatures.",
    icon: FileText,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/serv2/800/600",
    link: "/services/rent-receipt",
    aspects: [
      "Automated tenant & landlord profile management",
      "Flexible monthly, quarterly, or custom duration cycles",
      "PAN details integration for tax compliance (HRA)",
      "One-click high-resolution PDF download",
      "Auto-email service to share receipts directly with HR"
    ]
  },
  {
    id: 3,
    category: 'financial',
    title: "Home Loan EMI Calculator",
    description: "Plan your finances with surgical precision. Visualize your amortization schedule and see exactly how much you pay in interest versus principal over time.",
    icon: TrendingUp,
    color: "bg-green-50 text-green-600",
    image: "https://picsum.photos/seed/serv3/800/600",
    link: "/loan-eligibility",
    aspects: [
      "Dynamic loan amount slider (up to ₹50 Cr)",
      "Real-time interest rate comparison and sensitivity analysis",
      "Adjustable tenure up to 30 years",
      "Visual EMI breakdown (Principal vs. Interest components)",
      "Annual and monthly amortization schedule generator"
    ]
  },
  {
    id: 4,
    category: 'financial',
    title: "Home Loan Assistance",
    description: "Get pre-approved in minutes. We partner with India's top 15+ private and PSU banks to offer you the lowest interest rates and a paperless approval process.",
    icon: Landmark,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/serv4/800/600",
    link: "/loan-eligibility",
    aspects: [
      "Instant multi-bank eligibility algorithm",
      "Real-time bank rate comparison (SBI, HDFC, ICICI, Axis, etc.)",
      "Exclusive low-interest rate offers for Navneet Group users",
      "Digital pre-approved sanction letter issuance",
      "Expert dedicated loan manager for document collection"
    ]
  },
  {
    id: 5,
    category: 'maintenance',
    title: "Packers & Movers Services",
    description: "Relocate without the stress. Our network of Navneet-verified logistics partners ensures safe handling, transit insurance, and timely delivery of your belongings.",
    icon: Truck,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv5/800/600",
    link: "/services/packers-movers",
    aspects: [
      "End-to-end source to destination logistics planning",
      "Digital inventory list with automated price estimation",
      "Fixed pricing with 'No Hidden Charges' guarantee",
      "Only Navneet Group verified and background-checked vendors",
      "Comprehensive transit insurance for fragile/valuable items"
    ]
  },
  {
    id: 6,
    category: 'professional',
    title: "Premium Property Services",
    description: "Maximize your property's visibility. Get 10x more leads with featured listings, expert taglines, and professional relationship managers to handle inquiries.",
    icon: Star,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/serv6/800/600",
    link: "/services/premium",
    aspects: [
      "Priority 'Featured' placement on search result pages",
      "Professional property description writing and highlighting",
      "Dedicated Relationship Manager for end-to-end support",
      "Social media promotion across Facebook, LinkedIn, and Instagram",
      "Detailed lead analytics and performance dashboards"
    ]
  },
  {
    id: 7,
    category: 'financial',
    title: "Home Insurance Solutions",
    description: "Protect your lifetime investment. Our customized insurance plans cover structural damage, internal assets, and provide financial security against natural disasters.",
    icon: ShieldCheck,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/serv7/800/600",
    link: "/services/insurance",
    aspects: [
      "Custom coverage based on property type (Flat, Villa, Shop)",
      "Comprehensive asset protection for interiors and electronics",
      "Risk coverage for fire, earthquake, theft, and floods",
      "Instant premium calculator with top insurance providers",
      "Hassle-free digital policy issuance and renewals"
    ]
  },
  {
    id: 8,
    category: 'maintenance',
    title: "Home Construction Services",
    description: "Build your dream home with experts. From architectural planning and municipal approvals to contractor selection and material procurement monitoring.",
    icon: Hammer,
    color: "bg-slate-50 text-slate-600",
    image: "https://picsum.photos/seed/serv8/800/600",
    link: "/services/construction",
    aspects: [
      "Plot-specific architectural planning and Vastu consulting",
      "Detailed budget estimation with inflation forecasting",
      "Access to verified Grade-A contractors and laborers",
      "Milestone-based progress tracking and quality checks",
      "Material estimation and procurement transparency reports"
    ]
  },
  {
    id: 9,
    category: 'investment',
    title: "AI Property Investment Advisor",
    description: "The ultimate tool for property investors. Our AI calculates potential ROI, rental yields, and appreciation forecasts to identify 'hidden gem' properties.",
    icon: Brain,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/serv9/800/600",
    link: "/services/investment-advisor",
    aspects: [
      "Multi-dimensional ROI calculation (Capital + Rental)",
      "Local rental yield benchmarking and vacancy analysis",
      "10-year appreciation forecast based on infra development",
      "Risk level assessment (Legal, Market, Liquidity)",
      "Global investment score for asset comparison"
    ]
  },
  {
    id: 10,
    category: 'investment',
    title: "Property Price Trend Analyzer",
    description: "Make data-driven decisions. Visualize 5-year price history of any locality, compare with surrounding areas, and understand supply-demand dynamics.",
    icon: LineChart,
    color: "bg-cyan-50 text-cyan-600",
    image: "https://picsum.photos/seed/serv10/800/600",
    link: "/services/price-trends",
    aspects: [
      "Granular 5-year historical price movement analysis",
      "Cross-locality price and infrastructure comparison",
      "Per square foot pricing trends and 'fair price' markers",
      "Demand heatmaps and upcoming inventory forecasts",
      "Macro-economic factor impact analysis on property rates"
    ]
  },
  {
    id: 11,
    category: 'financial',
    title: "Legal Document Verification Service",
    description: "Don't take risks with documentation. Our legal experts verify Title Deeds, RERA registrations, OC/CC, and mother deeds to ensure 100% legal safety.",
    icon: Scale,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/serv11/800/600",
    link: "/legal-check",
    aspects: [
      "Comprehensive Title search and chain of ownership check",
      "RERA compliance and project status validation",
      "Occupancy Certificate (OC) & Completion Certificate (CC) check",
      "Encumbrance Certificate analysis for active claims/loans",
      "Final legal risk score report and expert recommendation"
    ]
  },
  {
    id: 12,
    category: 'financial',
    title: "Rental Agreement Generator",
    description: "Create airtight rental agreements in minutes. State-wise formats, automated stamp duty calculation, and integrated E-sign facility for legal validity.",
    icon: PenTool,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv12/800/600",
    link: "/services/rental-agreement",
    aspects: [
      "Automated agreement drafting based on party details",
      "Legal formats customized for each Indian State",
      "Instant stamp duty and registration fee calculation",
      "Aadhar-based E-sign option for paperless execution",
      "Safe cloud storage for digital agreements and notices"
    ]
  },
  {
    id: 13,
    category: 'professional',
    title: "Professional Property Photography",
    description: "Images that sell. Book HDR professional photographers specialized in real estate to capture your property's best angles and maximize lead generation.",
    icon: Camera,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/serv13/800/600",
    link: "/services/photography",
    aspects: [
      "Booking system for verified real estate photographers",
      "High-end HDR and wide-angle lens photography",
      "Before/After digital retouching and enhancements",
      "360-degree panoramic shots for immersive listings",
      "Standardized photography packages for flats to villas"
    ]
  },
  {
    id: 14,
    category: 'professional',
    title: "Virtual Tour & 3D Showcase Service",
    description: "Bring the property to the buyer. We create immersive 3D walkthroughs and Matterport tours that allow buyers to explore every corner virtually.",
    icon: Maximize,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/serv14/800/600",
    link: "/services/virtual-tour",
    aspects: [
      "Full 360-degree high-definition virtual capture",
      "Seamless 3D interactive walkthrough experience",
      "Custom cloud hosting and integration into portal listing",
      "Virtual open-house capability with guided tours",
      "High engagement metric reporting for virtual visits"
    ]
  },
  {
    id: 15,
    category: 'maintenance',
    title: "Home Cleaning & Maintenance Services",
    description: "Prepare your home for its new owner. Professional deep cleaning, sanitization, and AMC services for stress-free move-ins and move-outs.",
    icon: Sparkles,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/serv15/800/600",
    link: "/services/cleaning",
    aspects: [
      "Full-home deep cleaning and kitchen/bathroom sanitization",
      "Move-in/Move-out specific cleaning packages",
      "Annual Maintenance Contracts (AMC) for long-term care",
      "Pest control and deep upholstery cleaning options",
      "Eco-friendly and professional grade cleaning materials"
    ]
  },
  {
    id: 16,
    category: 'maintenance',
    title: "Interior Design & Renovation Services",
    description: "Transform your space. Our AI-assisted interior design service connects you with budget-friendly professionals who bring your vision to life.",
    icon: Palette,
    color: "bg-pink-50 text-pink-600",
    image: "https://picsum.photos/seed/serv16/800/600",
    link: "/interior-ai",
    aspects: [
      "AI-generated design concepts based on your floor plan",
      "Budget-specific design and material selection",
      "Access to a curated pool of Navneet-verified designers",
      "Project timeline management and contractor oversight",
      "Post-renovation quality audit and warranty support"
    ]
  },
  {
    id: 17,
    category: 'maintenance',
    title: "Property Management Services",
    description: "Hands-free ownership for NRIs and busy owners. We handle tenant sourcing, rent collection, bill payments, and maintenance so you don't have to.",
    icon: Building2,
    color: "bg-emerald-50 text-emerald-600",
    image: "https://picsum.photos/seed/serv17/800/600",
    link: "/services/property-management",
    aspects: [
      "End-to-end tenant sourcing and agreement management",
      "Automated rent collection and digital invoicing",
      "Utility bill payments and society coordination",
      "Routine maintenance handling and vendor oversight",
      "Quarterly property inspection reports with photos"
    ]
  },
  {
    id: 18,
    category: 'financial',
    title: "Tenant Background Verification",
    description: "Total peace of mind. We conduct multi-layer background checks including ID verification, employment confirmation, and rental history audits.",
    icon: UserCheck,
    color: "bg-amber-50 text-amber-600",
    image: "https://picsum.photos/seed/serv18/800/600",
    link: "/services/tenant-verification",
    aspects: [
      "Biometric/Aadhar-based ID and address verification",
      "Employment and salary slip verification",
      "Past rental history and reference check calls",
      "Criminal record check (where public databases allow)",
      "Comprehensive verification report for your records"
    ]
  },
  {
    id: 19,
    category: 'financial',
    title: "Online Rent Payment & Tracking",
    description: "The digital landlord dashboard. Pay and track rent through a secure portal, get automated reminders, and maintain a digital history of all transactions.",
    icon: CreditCard,
    color: "bg-violet-50 text-violet-600",
    image: "https://picsum.photos/seed/serv19/800/600",
    link: "/services/rent-payment",
    aspects: [
      "Multi-mode rent payment (UPI, Cards, Net Banking)",
      "Automated recurring payment reminders to tenants",
      "Centralized rent ledger for tax and record keeping",
      "Instant digital payment receipts for every transaction",
      "Credit card rent payment facility for better cash flow"
    ]
  },
  {
    id: 20,
    category: 'support',
    title: "Grievance & Complaint Module",
    description: "Dedicated resolution center. Raise tickets for property issues, service provider disputes, or platform bugs with real-time tracking.",
    icon: MessageSquareWarning,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/serv20/800/600",
    link: "/services/complaints",
    aspects: [
      "Direct ticket raising system with category tagging",
      "Real-time status tracking from 'Open' to 'Resolved'",
      "Dedicated resolution support team for quick SLAs",
      "Dispute mediation between buyers, sellers, and agents",
      "Transparent resolution history and audit trail"
    ]
  },
  {
    id: 21,
    category: 'support',
    title: "Service Feedback Module",
    description: "Help us stay the best. Share your experience with our verified service providers and help the community identify the top-rated experts.",
    icon: MessageSquareText,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/serv21/800/600",
    link: "/services/feedback",
    aspects: [
      "Provider-specific rating and detailed review system",
      "Verified user reviews only for authentic data",
      "Incentives and badges for helpful community feedback",
      "Direct channel for improvement suggestions to providers",
      "Public leaderboard for top-performing service partners"
    ]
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
          Navneet Group Expert Ecosystem
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Professional <span className="text-primary">Service Marketplace</span></h1>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-light leading-relaxed">
          The only end-to-end platform for the Indian real estate market. 21+ verified services powered by intelligence and legacy trust.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {/* Category Sidebar */}
        <aside className="lg:w-80 shrink-0">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden sticky top-32">
            <div className="p-8 bg-slate-50 border-b">
              <h3 className="font-bold flex items-center gap-2 text-lg">
                <Filter className="w-5 h-5 text-primary" /> Filter Categories
              </h3>
            </div>
            <div className="p-4">
              {SERVICE_CATEGORIES.map(cat => (
                <button 
                  key={cat.id} 
                  onClick={() => setActiveTab(cat.id)}
                  className={`w-full text-left px-5 py-4 rounded-2xl transition-all flex items-center gap-4 font-bold text-sm mb-2 ${activeTab === cat.id ? 'bg-primary text-white shadow-xl' : 'hover:bg-slate-100 text-slate-600'}`}
                >
                  <cat.icon className={`w-5 h-5 ${activeTab === cat.id ? 'text-white' : 'text-primary'}`} />
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="p-8 bg-slate-50 mt-2 border-t">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search services..." 
                  className="pl-11 h-12 text-sm rounded-xl bg-white border-none shadow-inner" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </Card>
        </aside>

        {/* Services List - One card per row */}
        <div className="flex-1 space-y-8">
          {filteredServices.map((s) => (
            <Card key={s.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[3rem] bg-white">
              <div className="flex flex-col md:flex-row h-auto md:min-h-[320px]">
                {/* Image Section */}
                <div className="relative w-full md:w-[320px] h-64 md:h-auto overflow-hidden shrink-0">
                   <Image src={s.image} fill alt={s.title} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent hidden md:block" />
                   <div className={`absolute top-8 left-8 w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white`}>
                      <s.icon className="w-7 h-7" />
                   </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-1">
                        <Badge variant="outline" className="text-[10px] uppercase font-black tracking-widest text-primary border-primary/20 mb-2">
                           Expert Service • {s.category.replace('_', ' ')}
                        </Badge>
                        <CardTitle className="text-3xl font-bold group-hover:text-primary transition-colors leading-tight">
                          {s.title}
                        </CardTitle>
                      </div>
                      <div className="hidden sm:flex items-center gap-1.5 text-green-600">
                         <ShieldCheck className="w-5 h-5" />
                         <span className="text-[10px] font-black uppercase tracking-tighter">Verified Provider</span>
                      </div>
                    </div>

                    <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-2xl font-light">
                      {s.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                      {s.aspects.map((aspect, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm text-slate-600 group/item">
                          <div className="mt-1 shrink-0 w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-primary" />
                          </div>
                          <span className="font-medium group-hover/item:text-primary transition-colors">{aspect}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                       <div className="flex -space-x-3">
                         {[1,2,3].map(i => (
                           <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                             <Image src={`https://picsum.photos/seed/user${i+s.id}/100/100`} fill alt="User" />
                           </div>
                         ))}
                       </div>
                       <span className="text-xs text-muted-foreground font-medium">Joined by 12k+ users this month</span>
                    </div>
                    <Link href={s.link || "#"} className="w-full sm:w-auto">
                      <Button className="w-full sm:w-auto px-10 h-14 rounded-2xl font-black text-lg gap-3 shadow-xl shadow-primary/20 group/btn">
                        Explore Service <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* No Results Fallback */}
      {filteredServices.length === 0 && (
        <div className="py-32 text-center bg-white/50 border-4 border-dashed rounded-[4rem]">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShieldAlert className="w-12 h-12 text-slate-300" />
          </div>
          <h3 className="text-3xl font-bold mb-4">No services found</h3>
          <p className="text-muted-foreground text-lg max-w-sm mx-auto font-light mb-10">
            We couldn't find any services matching your current filter or search query.
          </p>
          <Button onClick={() => {setActiveTab('all'); setSearchQuery('');}} className="rounded-2xl px-10 h-14 font-bold">
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Call to Action Section */}
      <div className="bg-slate-950 rounded-[4rem] p-16 md:p-24 text-white relative overflow-hidden mt-12">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full -mr-64 -mt-64 blur-[120px] opacity-40" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full -ml-64 -mb-64 blur-[120px] opacity-20" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
             <Badge className="bg-primary text-white border-none mb-8 px-6 py-2 rounded-full font-bold">Navneet Partners Program</Badge>
             <h2 className="text-5xl md:text-6xl font-bold font-headline mb-8 leading-tight tracking-tight">Expand your <span className="text-primary text-glow">service reach</span></h2>
             <p className="text-xl text-slate-400 mb-12 font-light leading-relaxed max-w-xl">
               Join India's most advanced property ecosystem. Reach millions of pre-qualified buyers and manage your operations with AI-driven lead intelligence.
             </p>
             <div className="flex flex-wrap gap-6">
               <Button className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-[1.25rem] font-black text-xl shadow-2xl transition-transform hover:scale-105 active:scale-95">Register as Vendor</Button>
               <Button variant="outline" className="border-slate-800 text-white hover:bg-white hover:text-slate-950 h-16 px-12 rounded-[1.25rem] font-black text-xl">View Partner Benefits</Button>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-6 md:gap-8">
             {[
               { val: "10x", lab: "Lead Quality", icon: TrendingUp },
               { val: "100%", lab: "Escrow Security", icon: ShieldCheck },
               { val: "AI", lab: "Predictive Analytics", icon: Brain },
               { val: "24/7", lab: "Support Coverage", icon: UserCheck }
             ].map((stat, i) => (
               <Card key={i} className="bg-white/5 border-slate-800/50 p-10 rounded-[2.5rem] text-center backdrop-blur-xl group hover:bg-white/10 transition-colors">
                 <div className="flex justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                    <stat.icon className="w-10 h-10" />
                 </div>
                 <div className="text-4xl font-black text-white mb-2">{stat.val}</div>
                 <div className="text-[10px] uppercase font-black tracking-widest text-slate-500">{stat.lab}</div>
               </Card>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
