
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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
  HelpCircle,
  Filter,
  Users,
  Phone,
  Mail,
  Headphones,
  Clock,
  User,
  MessageCircle
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';

const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All services', icon: LayoutGrid },
  { id: 'financial', label: 'Financial & legal', icon: Landmark },
  { id: 'maintenance', label: 'Home & maintenance', icon: Hammer },
  { id: 'professional', label: 'Professional services', icon: Star },
  { id: 'investment', label: 'Investment & strategy', icon: TrendingUp },
  { id: 'support', label: 'Support & feedback', icon: HelpCircle }
];

const REGISTRATION_SERVICES = [
  "Packers & Movers Services",
  "Home Construction Services",
  "Premium Property Services",
  "Professional Property Photography",
  "Virtual Tour & 3D Showcase Service",
  "Home Cleaning & Maintenance Services",
  "Interior Design & Renovation Services",
  "Property Management Services",
  "Tenant Background Verification"
];

const ALL_SERVICES = [
  {
    id: 1,
    category: 'investment',
    title: "Smart property value estimator",
    description: "Leverage India's most advanced AI valuation engine. We process local registry data (IGRS) and demand heatmaps.",
    icon: Calculator,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/valuation/800/600",
    imageHint: "property valuation",
    link: "/ai-valuation",
    verifiedProviders: 142,
    aspects: ["Micro-market pricing", "Comparable properties", "AI valuation score", "Historical trends"]
  },
  {
    id: 2,
    category: 'financial',
    title: "Instant rent receipt generator",
    description: "Stay tax-compliant and claim HRA effortlessly. Automated landlord PAN verification and digital signatures.",
    icon: FileText,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/receipt/800/600",
    imageHint: "rent receipt",
    link: "#",
    verifiedProviders: 85,
    aspects: ["Tenant & landlord profiles", "PAN integration", "High-res PDF", "Auto-email service"]
  },
  {
    id: 3,
    category: 'financial',
    title: "Home loan EMI calculator",
    description: "Plan your finances with precision. Visualize amortization schedules and interest vs principal components.",
    icon: TrendingUp,
    color: "bg-green-50 text-green-600",
    image: "https://picsum.photos/seed/calculator/800/600",
    imageHint: "loan calculator",
    link: "/loan-emi-calculator",
    verifiedProviders: 0,
    hideExpertBadges: true,
    aspects: ["Dynamic amount slider", "Interest sensitivity", "Tenure up to 30 years", "Amortization schedule"]
  },
  {
    id: 4,
    category: 'financial',
    title: "Home loan assistance",
    description: "Get pre-approved in minutes. We partner with India's top 15+ private and PSU banks for best rates.",
    icon: Landmark,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/bank/800/600",
    imageHint: "bank building",
    link: "/loan-assistance",
    verifiedProviders: 320,
    satisfiedCustomers: "15,400+",
    yearlyGrowth: "28%",
    showEmiShortcut: true,
    hideExpertBadges: true,
    aspects: ["Multi-bank eligibility", "Sanction letter issuance", "Exclusive bank rates", "Dedicated loan manager"]
  },
  {
    id: 5,
    category: 'maintenance',
    title: "Packers & movers services",
    description: "Relocate without the stress. Navneet-verified logistics partners ensure safe handling and insurance.",
    icon: Truck,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/moving/800/600",
    imageHint: "delivery truck",
    link: "/packers-movers",
    verifiedProviders: 540,
    satisfiedCustomers: "15,400+",
    yearlyGrowth: "28%",
    showExpertConsult: true,
    aspects: ["End-to-end logistics", "Digital inventory list", "Fixed pricing", "Transit insurance"]
  },
  {
    id: 6,
    category: 'professional',
    title: "Premium property services",
    description: "Maximize your property's visibility. Get 10x more leads with featured listings and priority support.",
    icon: Star,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/premium/800/600",
    imageHint: "luxury apartment",
    link: "#",
    verifiedProviders: 15,
    aspects: ["Featured placement", "Expert taglines", "Relationship manager", "Social media promotion"]
  },
  {
    id: 7,
    category: 'financial',
    title: "Home insurance solutions",
    description: "Protect your lifetime investment. Cover structural damage, internal assets, and natural disasters.",
    icon: ShieldCheck,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/insurance/800/600",
    imageHint: "home security",
    link: "/home-insurance",
    verifiedProviders: 65,
    satisfiedCustomers: "8,200+",
    yearlyGrowth: "15%",
    hideExpertBadges: true,
    aspects: ["Custom structural coverage", "Interior asset protection", "Risk coverage (theft/fire)", "Instant policy issuance"]
  },
  {
    id: 8,
    category: 'maintenance',
    title: "Home construction services",
    description: "Build your dream home with experts. From architectural planning to material procurement monitoring.",
    icon: Hammer,
    color: "bg-slate-50 text-slate-600",
    image: "https://picsum.photos/seed/construction/800/600",
    imageHint: "construction site",
    link: "/home-construction",
    verifiedProviders: 540,
    satisfiedCustomers: "15,400+",
    yearlyGrowth: "28%",
    showExpertConsult: true,
    aspects: ["Vastu consulting", "Budget estimation", "Verified contractors", "Quality audits"]
  },
  {
    id: 9,
    category: 'investment',
    title: "AI property investment advisor",
    description: "Ultimate tool for investors. Calculate potential ROI, rental yields, and appreciation forecasts.",
    icon: Brain,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/advisor/800/600",
    imageHint: "data chart",
    link: "#",
    verifiedProviders: 45,
    aspects: ["Rental yield analysis", "Appreciation forecast", "Risk level assessment", "Investment score"]
  },
  {
    id: 10,
    category: 'investment',
    title: "Property price trend analyzer",
    description: "Make data-driven decisions. Visualize 5-year price history and understand supply-demand dynamics.",
    icon: LineChart,
    color: "bg-cyan-50 text-cyan-600",
    image: "https://picsum.photos/seed/trends/800/600",
    imageHint: "financial graph",
    link: "#",
    verifiedProviders: 120,
    aspects: ["5-year movement analysis", "Cross-locality comparison", "Per sq.ft trends", "Demand heatmaps"]
  },
  {
    id: 11,
    category: 'financial',
    title: "Legal document verification service",
    description: "Don't take risks with documentation. Experts verify Title Deeds, RERA registrations, and OC/CC.",
    icon: Scale,
    color: "bg-orange-50 text-orange-600",
    image: "https://picsum.photos/seed/legal/800/600",
    imageHint: "law documents",
    link: "/legal-check",
    verifiedProviders: 240,
    aspects: ["Title search & ownership", "RERA status validation", "Encumbrance check", "Final risk score"]
  },
  {
    id: 12,
    category: 'financial',
    title: "Rental agreement generator",
    description: "Create airtight rental agreements in minutes. State-wise formats with integrated E-sign facility.",
    icon: PenTool,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/contract/800/600",
    imageHint: "signing paper",
    link: "/rental-agreement",
    verifiedProviders: 110,
    satisfiedCustomers: "12,500+",
    yearlyGrowth: "22%",
    showExpertConsult: true,
    hideExpertBadges: true,
    aspects: ["Automated drafting", "Stamp duty calculator", "E-sign option", "Safe cloud storage"]
  },
  {
    id: 13,
    category: 'professional',
    title: "Professional property photography",
    description: "Images that sell. Book HDR photographers specialized in real estate to maximize lead generation.",
    icon: Camera,
    color: "bg-purple-50 text-purple-600",
    image: "https://picsum.photos/seed/camera/800/600",
    imageHint: "professional camera",
    link: "#",
    verifiedProviders: 95,
    aspects: ["HDR wide-angle shots", "Digital retouching", "360 panoramic views", "Package pricing"]
  },
  {
    id: 14,
    category: 'professional',
    title: "Virtual tour & 3D showcase service",
    description: "Bring the property to the buyer. Immersive 3D walkthroughs that allow buyers to explore virtually.",
    icon: Maximize,
    color: "bg-indigo-50 text-indigo-600",
    image: "https://picsum.photos/seed/virtual/800/600",
    imageHint: "virtual reality",
    link: "#",
    verifiedProviders: 35,
    aspects: ["Matterport tours", "HD interactive walk", "Integration into listing", "Cloud hosting"]
  },
  {
    id: 15,
    category: 'maintenance',
    title: "Home cleaning & maintenance services",
    description: "Prepare your home for its new owner. Professional deep cleaning and AMC services.",
    icon: Sparkles,
    color: "bg-yellow-50 text-yellow-600",
    image: "https://picsum.photos/seed/cleaning/800/600",
    imageHint: "clean interior",
    link: "/home-cleaning",
    verifiedProviders: 540,
    satisfiedCustomers: "15,400+",
    yearlyGrowth: "28%",
    showExpertConsult: true,
    aspects: ["Full-home deep clean", "Move-in/out sanitization", "Pest control", "Eco-friendly materials"]
  },
  {
    id: 16,
    category: 'maintenance',
    title: "Interior design & renovation services",
    description: "Transform your space. AI-assisted design connects you with budget-friendly professionals.",
    icon: Palette,
    color: "bg-pink-50 text-pink-600",
    image: "https://picsum.photos/seed/interior/800/600",
    imageHint: "modern livingroom",
    link: "/interior-ai",
    verifiedProviders: 540,
    satisfiedCustomers: "15,400+",
    yearlyGrowth: "28%",
    showExpertConsult: true,
    aspects: ["AI design concepts", "Budget-specific plans", "Verified contractors", "Post-renovation audit"]
  },
  {
    id: 17,
    category: 'maintenance',
    title: "Property management services",
    description: "Hands-free ownership. We handle tenant sourcing, rent collection, and maintenance handling.",
    icon: Building2,
    color: "bg-emerald-50 text-emerald-600",
    image: "https://picsum.photos/seed/management/800/600",
    imageHint: "apartment complex",
    link: "/property-management",
    verifiedProviders: 540,
    satisfiedCustomers: "15,400+",
    yearlyGrowth: "28%",
    showExpertConsult: true,
    aspects: ["Tenant management", "Rent ledger tracking", "Utility bill payment", "Routine inspections"]
  },
  {
    id: 18,
    category: 'financial',
    title: "Tenant background verification",
    description: "Total peace of mind. Multi-layer background checks including ID and employment verification.",
    icon: UserCheck,
    color: "bg-amber-50 text-amber-600",
    image: "https://picsum.photos/seed/verify/800/600",
    imageHint: "security background",
    link: "#",
    verifiedProviders: 160,
    aspects: ["Aadhar ID check", "Employment audit", "Past rental history", "Verification report"]
  },
  {
    id: 19,
    category: 'financial',
    title: "Online rent payment & tracking",
    description: "Digital landlord dashboard. Track rent through a secure portal with automated reminders.",
    icon: CreditCard,
    color: "bg-violet-50 text-violet-600",
    image: "https://picsum.photos/seed/payment/800/600",
    imageHint: "online payment",
    link: "#",
    verifiedProviders: 45,
    aspects: ["Multi-mode payment", "Automated reminders", "Digital receipts", "Credit card facility"]
  },
  {
    id: 20,
    category: 'support',
    title: "Grievance & complaint module",
    description: "Dedicated resolution center. Raise tickets for property issues or service provider disputes.",
    icon: MessageSquareWarning,
    color: "bg-red-50 text-red-600",
    image: "https://picsum.photos/seed/support/800/600",
    imageHint: "customer support",
    link: "/grievance",
    verifiedProviders: 0,
    hideExpertBadges: true,
    satisfiedCustomers: "98% Resolution",
    yearlyGrowth: "40% Reduced Complaints",
    aspects: ["Ticket raising system", "Real-time tracking", "Dedicated SLAs", "Dispute mediation"]
  },
  {
    id: 21,
    category: 'support',
    title: "Service feedback module",
    description: "Help us stay the best. Share your experience with verified experts and help the community.",
    icon: MessageSquareText,
    color: "bg-blue-50 text-blue-600",
    image: "https://picsum.photos/seed/feedback/800/600",
    imageHint: "feedback stars",
    link: "/feedback",
    verifiedProviders: 0,
    hideExpertBadges: true,
    satisfiedCustomers: "15,000+ Received",
    yearlyGrowth: "25% Growth",
    aspects: ["Rating & reviews", "Verified user data", "Public leaderboards", "Direct feedback channel"]
  }
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  const [expertServiceContext, setExpertServiceContext] = useState('General Marketplace');
  const [regType, setRegType] = useState('individual');

  const filteredServices = ALL_SERVICES.filter(service => {
    const matchesTab = activeTab === 'all' || service.category === activeTab;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application submitted",
      description: "Our compliance team will review your PAN/Aadhar documents and contact you within 24 hours.",
    });
    setIsDialogOpen(false);
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Consultation Request Received",
      description: `A legal or service expert from Navneet Group will contact you to assist with ${expertServiceContext}.`,
    });
    setIsExpertDialogOpen(false);
  };

  const openExpertDialog = (context: string) => {
    setExpertServiceContext(context);
    setIsExpertDialogOpen(true);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-6 py-2 px-6 bg-primary/5 text-primary border-primary/20 font-bold uppercase tracking-widest text-xs">
          Navneet Group Expert Ecosystem
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Professional <span className="text-primary">service marketplace</span></h1>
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
                <Filter className="w-5 h-5 text-primary" /> Filter categories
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

        {/* Services List */}
        <div className="flex-1 space-y-6">
          {filteredServices.map((s) => (
            <Card key={s.id} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 rounded-[2rem] bg-white">
              <div className="flex flex-col md:flex-row min-h-[220px]">
                {/* Image Section */}
                <div className="relative w-full md:w-[240px] h-48 md:h-auto overflow-hidden shrink-0">
                   <Image 
                     src={s.image} 
                     fill 
                     alt={s.title} 
                     data-ai-hint={s.imageHint || "service image"}
                     className="object-cover group-hover:scale-110 transition-transform duration-700" 
                   />
                   <div className={`absolute top-6 left-6 w-12 h-12 ${s.color} rounded-xl flex items-center justify-center shadow-xl border-4 border-white`}>
                      <s.icon className="w-6 h-6" />
                   </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center flex-wrap gap-3 mb-1">
                          <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
                            {s.title}
                          </CardTitle>
                          {!(s as any).hideExpertBadges && (
                            <Badge variant="secondary" className="bg-green-50 text-green-700 border-none font-bold text-[10px]">
                              <Users className="w-3 h-3 mr-1" /> {s.verifiedProviders}+ Verified
                            </Badge>
                          )}
                          {s.satisfiedCustomers && (
                            <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-none font-bold text-[10px]">
                               <UserCheck className="w-3 h-3 mr-1" /> {s.satisfiedCustomers}
                            </Badge>
                          )}
                          {s.yearlyGrowth && (
                            <Badge variant="secondary" className="bg-primary/10 text-primary border-none font-bold text-[10px]">
                               <TrendingUp className="w-3 h-3 mr-1" /> {s.yearlyGrowth}
                            </Badge>
                          )}
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-2xl font-light">
                          {s.description}
                        </p>
                      </div>
                      
                      {s.showEmiShortcut && (
                        <Link href="/loan-emi-calculator">
                          <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-primary/20 text-primary hover:bg-primary hover:text-white" title="Call EMI Calculator">
                            <Calculator className="w-5 h-5" />
                          </Button>
                        </Link>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">
                      {s.aspects.map((aspect, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="font-medium truncate">{aspect}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                       {!(s as any).hideExpertBadges ? (
                         <>
                           <ShieldCheck className="w-4 h-4 text-primary" />
                           Navneet Verified Expert Guarantee
                         </>
                       ) : (
                         <div className="h-4" />
                       )}
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto">
                      {(s as any).showExpertConsult && (
                        <Button 
                          variant="outline" 
                          className="flex-1 sm:flex-initial h-12 rounded-xl font-bold text-sm gap-2 text-primary border-primary/20 hover:bg-primary/5"
                          onClick={() => openExpertDialog(s.title)}
                        >
                          <Headphones className="w-4 h-4" /> Consult with expert
                        </Button>
                      )}
                      <Link href={s.link} className="flex-1 sm:flex-initial">
                        <Button className="w-full px-8 h-12 rounded-xl font-bold text-sm gap-2 group/btn shadow-lg shadow-primary/10">
                          Explore service <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* No Results Fallback */}
      {filteredServices.length === 0 && (
        <div className="py-24 text-center bg-white/50 border-4 border-dashed rounded-[3rem]">
          <h3 className="text-2xl font-bold mb-4">No services found</h3>
          <Button onClick={() => {setActiveTab('all'); setSearchQuery('');}} className="rounded-xl px-8 h-12 font-bold">
            Clear all filters
          </Button>
        </div>
      )}

      {/* Service Partner Registration Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[700px] rounded-3xl p-8 max-h-[90vh] overflow-y-auto">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-3xl font-headline font-bold">Service Partner Registration</DialogTitle>
            <DialogDescription className="text-base">
              Join India's most trusted real estate ecosystem. Please provide accurate business details for verification.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRegisterSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="font-bold">Full Name</Label>
                <Input id="fullName" placeholder="Enter your legal name" required className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="serviceType" className="font-bold">Primary Service</Label>
                <Select required>
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {REGISTRATION_SERVICES.map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold">Email ID</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="name@company.com" required className="rounded-xl h-12 pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="font-bold">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" required className="rounded-xl h-12 pl-10" />
                </div>
              </div>
            </div>

            <div className="space-y-4 p-4 bg-slate-50 rounded-2xl border">
              <Label className="font-bold">Registration Type</Label>
              <RadioGroup defaultValue="individual" className="flex gap-8" onValueChange={setRegType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="individual" id="individual" />
                  <Label htmlFor="individual" className="cursor-pointer">Individual / Freelancer</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="organization" id="organization" />
                  <Label htmlFor="organization" className="cursor-pointer">Organization / Company</Label>
                </div>
              </RadioGroup>
            </div>

            {regType === 'organization' && (
              <div className="space-y-2 animate-in fade-in duration-300">
                <Label htmlFor="companyName" className="font-bold">Company Name (as per GST)</Label>
                <Input id="companyName" placeholder="Enter registered organization name" className="rounded-xl h-12" />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="pan" className="font-bold">PAN Card</Label>
                  <span className="text-[10px] text-green-600 font-bold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Auto-Verified</span>
                </div>
                <Input id="pan" placeholder="ABCDE1234F" required className="rounded-xl h-12 uppercase" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="aadhar" className="font-bold">Aadhar Card</Label>
                  <span className="text-[10px] text-green-600 font-bold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Auto-Verified</span>
                </div>
                <Input id="aadhar" placeholder="XXXX XXXX XXXX" required className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gst" className="font-bold">GST Number</Label>
                <Input id="gst" placeholder="27XXXXX..." className="rounded-xl h-12 uppercase" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="experience" className="font-bold">Experience (Years)</Label>
                <Input id="experience" type="number" placeholder="e.g. 5" required className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customers" className="font-bold">Total Customers Served</Label>
                <Input id="customers" type="number" placeholder="e.g. 1500" required className="rounded-xl h-12" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="about" className="font-bold">About Company / Professional Profile</Label>
              <Textarea id="about" placeholder="Detail your core competencies and area of operations..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="callback" className="mt-1" />
              <div className="grid gap-1.5 leading-none">
                <label
                  htmlFor="callback"
                  className="text-sm font-bold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Want us to call/connect you back?
                </label>
                <p className="text-xs text-muted-foreground">
                  Get a callback from our customer service team.
                </p>
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full h-14 rounded-xl text-lg font-bold shadow-xl shadow-primary/20">
                Apply to Join Network
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Expert Consultation Dialog */}
      <Dialog open={isExpertDialogOpen} onOpenChange={setIsExpertDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Service Expert Consultation
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a verified Navneet Group specialist for expert guidance.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">{expertServiceContext}</Badge>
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
              <Label className="font-bold flex items-center gap-2"><MessageSquareText className="w-3.5 h-3.5" /> Message / Requirement</Label>
              <Textarea placeholder="Describe your specific requirements or any questions you have for our expert..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="expert-consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="expert-consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an expert regarding the requested services.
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

      {/* Call to Action Section */}
      <div className="bg-slate-950 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden mt-8">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px] opacity-30" />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
           <Badge className="bg-primary text-white border-none mb-6 px-4 py-1.5 rounded-full font-bold">Navneet Partners Program</Badge>
           <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6 leading-tight tracking-tight">Expand your <span className="text-primary">service reach</span></h2>
           <p className="text-lg text-slate-400 mb-10 font-light leading-relaxed">
             Join India's most advanced property ecosystem. Reach millions of pre-qualified buyers and manage your operations with AI-driven lead intelligence.
           </p>
           
           <Button 
             className="bg-primary hover:bg-primary/90 h-14 px-12 rounded-xl font-bold text-lg shadow-2xl transition-transform hover:scale-105"
             onClick={() => setIsDialogOpen(true)}
           >
             Register as service provider
           </Button>
        </div>
      </div>
    </div>
  );
}
