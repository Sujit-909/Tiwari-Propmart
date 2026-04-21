
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { 
  Check, 
  Sparkles, 
  Zap, 
  Star, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  CreditCard, 
  Smartphone, 
  Building2, 
  CheckCircle2,
  X,
  Loader2,
  Landmark,
  Info,
  Rocket,
  Camera,
  Film,
  Video,
  UserCheck,
  Ticket,
  LayoutGrid,
  ShieldAlert,
  Search,
  Users,
  Award,
  Clock,
  ChevronLeft,
  QrCode,
  Copy,
  Download,
  ShieldEllipsis,
  Lock,
  RefreshCcw,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

const PLANS = [
  {
    id: 'basic',
    name: "Free",
    price: 0,
    priceStr: "₹ 0",
    tagline: "Standard Explorer",
    color: "slate",
    features: [
      "Standard Search Visibility",
      "Save up to 5 properties",
      "Email Lead Alerts",
      "Basic Support",
      "1 Verified Visit included"
    ],
    cta: "Start Free",
    popular: false,
    validity: "Lifetime"
  },
  {
    id: 'standard',
    name: "Standard",
    price: 1999,
    priceStr: "₹ 1,999",
    tagline: "Higher Visibility",
    color: "primary",
    features: [
      "Higher Search Visibility",
      "Verified Buyer Badge",
      "Real-time Lead Alerts",
      "Priority Customer Support",
      "5 Verified Visits credits",
      "Legal Vetting Assist"
    ],
    cta: "Select & Upgrade",
    popular: true,
    validity: "1 Year"
  },
  {
    id: 'premium',
    name: "Premium",
    price: 4999,
    priceStr: "₹ 4,999",
    tagline: "Maximum Intelligence",
    color: "slate-900",
    features: [
      "Unlimited Property Postings",
      "Top Search Visibility",
      "Featured Badge",
      "Advanced ROI Analytics",
      "Dedicated RM Access",
      "Unlimited Visits credits",
      "Tax & Compliance Hub"
    ],
    cta: "Select & Upgrade",
    popular: false,
    validity: "1 Year"
  }
];

const SERVICE_DIRECTORY = [
  {
    group: "Listing & Visibility",
    items: [
      { t: "Property Postings", d: "Standard slot to list your property on the global marketplace.", i: LayoutGrid },
      { t: "Search Visibility", d: "Determines how high your property appears in buyer search results.", i: Search },
      { t: "Property Booster 🚀", d: "Boost your listing to top positions for higher visibility and faster leads.", i: Rocket, highlight: true },
      { t: "Featured Listing Badge", d: "Differentiates your property with a 'Premium' badge to attract elite buyers.", i: Award }
    ]
  },
  {
    group: "Lead & Support",
    items: [
      { t: "Zero Brokerage Contacts", d: "Direct connect with owners without paying any intermediary brokerage.", i: Users },
      { t: "Priority Support", d: "Skip the queue with our 24/7 dedicated customer success desk.", i: ShieldAlert },
      { t: "Instant Alerts", d: "Get notified the second a matching property or lead is registered.", i: Zap },
      { t: "Dedicated RM", d: "A personal real estate expert to manage your entire transaction lifecycle.", i: UserCheck }
    ]
  },
  {
    group: "Experience & Engagement",
    items: [
      { t: "Property Video Tours", d: "Standard video walkthroughs to showcase property layout.", i: Video },
      { t: "Professional Photoshoot 📸", d: "Professional photography to improve listing quality and engagement.", i: Camera, highlight: true },
      { t: "Video Walkthroughs 🎬", d: "High-definition, stabilized video production for an immersive experience.", i: Film, highlight: true }
    ]
  }
];

export default function PlansPage() {
  const [view, setView] = useState<'plans' | 'payment' | 'confirming' | 'success'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null);
  const [activeMethod, setActiveMethod] = useState<'upi' | 'card' | 'nb'>('upi');
  
  // Coupon States
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponStatus, setCouponStatus] = useState<'idle' | 'applied' | 'invalid'>('idle');

  // Timer for QR validity
  const [timer, setTimer] = useState(300); // 5 mins

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (view === 'payment' && activeMethod === 'upi' && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [view, activeMethod, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const finalPrice = useMemo(() => {
    if (!selectedPlan) return 0;
    const base = selectedPlan.price;
    return Math.max(0, base - (base * (discount / 100)));
  }, [selectedPlan, discount]);

  const handleBuyNow = (plan: typeof PLANS[0]) => {
    if (plan.price === 0) {
      toast({ title: "Plan Activated", description: "You are now on the Free plan." });
      return;
    }
    setSelectedPlan(plan);
    setView('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE20') {
      setDiscount(20);
      setCouponStatus('applied');
      toast({ title: "Coupon Applied", description: "You got 20% OFF your purchase!" });
    } else {
      setDiscount(0);
      setCouponStatus('invalid');
      toast({ variant: "destructive", title: "Invalid Code", description: "Please try SAVE20 for a discount." });
    }
  };

  const startVerification = () => {
    setView('confirming');
    setTimeout(() => {
      setView('success');
      toast({ title: "Payment Verified", description: "Your ecosystem access is now active." });
    }, 3000);
  };

  const FeatureInfo = ({ title, desc }: { title: string, desc: string }) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="text-slate-300 hover:text-primary transition-colors p-1">
            <Info className="w-3 h-3" />
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-[200px] p-3 rounded-xl bg-slate-900 text-white border-none shadow-2xl">
          <p className="text-[10px] font-bold uppercase mb-1 text-primary">{title}</p>
          <p className="text-[10px] leading-relaxed opacity-80">{desc}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-32 pb-20">
      <div className="container px-4 max-w-7xl mx-auto">
        
        {view === 'plans' && (
          <div className="space-y-24 animate-in fade-in duration-700">
            {/* HERO HEADER */}
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <Badge className="bg-primary/5 text-primary border-primary/20 px-6 py-2 font-black text-[10px] uppercase tracking-[0.3em] rounded-xl mb-4">Ecosystem Access v2.0</Badge>
              <h1 className="text-5xl md:text-6xl font-black font-headline text-slate-900 tracking-tight leading-none">Choose Your <span className="text-primary">Plan</span></h1>
              <p className="text-xl font-medium text-slate-500">Boost your property visibility and get verified leads from genuine buyers across India.</p>
            </div>

            {/* PLAN CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {PLANS.map((plan) => (
                <Card 
                  key={plan.id} 
                  className={cn(
                    "relative border-2 rounded-[3rem] flex flex-col transition-all duration-500 group overflow-hidden bg-white",
                    plan.popular ? "border-primary shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] scale-105 z-10" : "border-slate-100 hover:border-primary/20"
                  )}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-primary text-white py-2 text-[10px] font-black uppercase tracking-widest text-center shadow-lg">
                      ⭐ Most Popular Choice
                    </div>
                  )}
                  
                  <CardHeader className={cn("p-10 pt-14 pb-8 text-center", plan.popular ? "bg-primary/5" : "")}>
                     <div className="flex flex-col items-center gap-1 mb-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{plan.tagline}</p>
                        <Badge variant="outline" className="border-slate-200 text-slate-400 font-black text-[8px] uppercase">{plan.validity}</Badge>
                     </div>
                     <CardTitle className="text-3xl font-black text-slate-900 mb-4">{plan.name}</CardTitle>
                     <div className="flex items-baseline justify-center gap-2">
                        <span className="text-5xl font-black text-primary tracking-tighter">{plan.priceStr}</span>
                        <span className="text-xs font-bold text-slate-400">/ setup</span>
                     </div>
                     <p className="text-[9px] font-black text-slate-400 uppercase mt-4 tracking-widest">Incl. GST • Secure Checkout</p>
                  </CardHeader>

                  <CardContent className="p-10 space-y-5 flex-1">
                     {plan.features.map((feature, i) => (
                       <div key={i} className="flex gap-4 items-start">
                          <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                             <Check className="w-3 h-3" />
                          </div>
                          <span className="text-sm font-bold text-slate-600 leading-tight">{feature}</span>
                       </div>
                     ))}
                  </CardContent>

                  <CardFooter className="p-10 pt-0">
                     <Button 
                       onClick={() => handleBuyNow(plan)}
                       className={cn(
                         "w-full h-16 rounded-2xl font-black uppercase text-xs tracking-widest transition-all shadow-xl",
                         plan.popular ? "bg-primary hover:bg-primary/90 shadow-primary/30" : "bg-slate-900 hover:bg-slate-800"
                       )}
                     >
                       {plan.cta} <ArrowRight className="w-5 h-5 ml-2" />
                     </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* CORE SERVICES DIRECTORY */}
            <div className="space-y-12">
               <div className="text-center space-y-4">
                  <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Our Core Services</h3>
                  <p className="text-slate-500 max-w-xl mx-auto">Standard features included in your ecosystem journey.</p>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {SERVICE_DIRECTORY.map((group, idx) => (
                    <div key={idx} className="space-y-6">
                       <h4 className="text-xs font-black text-primary uppercase tracking-[0.2em] border-b pb-3">{group.group}</h4>
                       <div className="space-y-4">
                          {group.items.map((item, i) => (
                            <div key={i} className={cn("flex items-center justify-between p-4 rounded-2xl border bg-white group/item hover:border-primary/20 transition-all shadow-sm", item.highlight && "bg-primary/5 border-primary/20")}>
                               <div className="flex items-center gap-4">
                                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.highlight ? "bg-primary text-white" : "bg-slate-50 text-slate-400")}>
                                    <item.i className="w-5 h-5" />
                                  </div>
                                  <span className="text-xs font-bold text-slate-700">{item.t}</span>
                               </div>
                               <FeatureInfo title={item.t} desc={item.d} />
                            </div>
                          ))}
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* ECOSYSTEM UPSELL SECTION */}
            <div className="p-12 md:p-20 bg-slate-900 text-white rounded-[4rem] relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px] group-hover:scale-110 transition-transform duration-1000" />
               <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-6">
                     <Badge className="bg-primary text-white border-none px-4 py-1 font-black text-[10px] uppercase tracking-widest">Enhanced Listing Ecosystem</Badge>
                     <h3 className="text-5xl font-black font-headline leading-tight">Elevate Your <span className="text-primary">Property Presence</span></h3>
                     <p className="text-slate-400 text-xl font-light leading-relaxed">
                        Add professional media and boosting services to your plan to secure leads 12x faster than standard listings.
                     </p>
                     <div className="flex flex-wrap gap-4">
                        <Button className="h-14 px-8 rounded-xl font-black uppercase text-[10px] tracking-widest">Explore Add-ons</Button>
                        <Button variant="outline" className="h-14 px-8 rounded-xl border-white/20 text-white hover:bg-white/10 font-black uppercase text-[10px] tracking-widest">Upgrade Listing</Button>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     {[
                       { l: "Professional Photos", i: Camera },
                       { l: "Drone Walkthrough", i: Film },
                       { l: "Position Booster", i: Rocket },
                       { l: "ROI Analytics", i: TrendingUp }
                     ].map((item, i) => (
                       <div key={i} className="p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center text-center gap-4 hover:bg-white/10 transition-all cursor-default shadow-xl">
                          <item.i className="w-10 h-10 text-primary" />
                          <span className="text-xs font-black uppercase tracking-tighter">{item.l}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* FEATURE COMPARISON MATRIX */}
            <div className="space-y-12 pb-12">
               <div className="text-center">
                  <h4 className="text-3xl font-black text-slate-900 uppercase tracking-tight">The Comparison Framework</h4>
                  <p className="text-slate-500 text-lg mt-2">Deep-dive into plan capabilities and specific platform overrides.</p>
               </div>
               <div className="overflow-x-auto bg-white rounded-[3rem] border shadow-sm">
                  <table className="w-full text-sm">
                     <thead>
                        <tr className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] border-b bg-slate-50/50">
                           <th className="py-8 text-left pl-10">Platform Feature</th>
                           <th className="py-8 text-center">Free</th>
                           <th className="py-8 text-center">Standard</th>
                           <th className="py-8 text-center">Premium</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y text-slate-600 font-bold">
                        <tr className="hover:bg-slate-50 transition-colors">
                           <td className="py-8 pl-10">Property Posting Slots</td>
                           <td className="py-8 text-center text-slate-400">2 Units</td>
                           <td className="py-8 text-center text-slate-900">10 Units</td>
                           <td className="py-8 text-center text-primary">Unlimited</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                           <td className="py-8 pl-10">Search Visibility Ranking</td>
                           <td className="py-8 text-center text-slate-400">Standard</td>
                           <td className="py-8 text-center text-slate-900">High</td>
                           <td className="py-8 text-center text-primary">Top Priority</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                           <td className="py-8 pl-10">Verified Seller Badge</td>
                           <td className="py-8 text-center text-slate-300"><X className="mx-auto w-5 h-5" /></td>
                           <td className="py-8 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-6 h-6" /></td>
                           <td className="py-8 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-6 h-6" /></td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                           <td className="py-8 pl-10">Lead Notification Protocol</td>
                           <td className="py-8 text-center text-slate-400">Email</td>
                           <td className="py-8 text-center text-slate-900">Real-time SMS</td>
                           <td className="py-8 text-center text-primary">Instant WhatsApp</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                           <td className="py-8 pl-10">Support Architecture</td>
                           <td className="py-8 text-center text-slate-400">Email Only</td>
                           <td className="py-8 text-center text-slate-900">Priority Concierge</td>
                           <td className="py-8 text-center text-primary">Dedicated RM</td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                           <td className="py-8 pl-10">Booster Pack Access</td>
                           <td className="py-8 text-center text-slate-300"><X className="mx-auto w-5 h-5" /></td>
                           <td className="py-8 text-center text-slate-900">Add-on Purchase</td>
                           <td className="py-8 text-center text-primary">Priority Included</td>
                        </tr>
                     </tbody>
                  </table>
               </div>
            </div>
          </div>
        )}

        {view === 'payment' && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 animate-in fade-in zoom-in-95 duration-500">
            {/* LEFT: Checkout Section */}
            <div className="lg:col-span-8 space-y-10">
               <div className="flex items-center justify-between">
                  <Button variant="ghost" className="rounded-xl font-bold gap-2 text-slate-500" onClick={() => setView('plans')}>
                    <ChevronLeft className="w-4 h-4" /> Change Plan
                  </Button>
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
                    <ShieldCheck className="w-4 h-4" /> Secure Vetted Payment Flow
                  </div>
               </div>

               <div className="space-y-8">
                  <div className="space-y-2">
                     <h2 className="text-4xl font-black text-slate-900 tracking-tight">Secure Payment</h2>
                     <p className="text-slate-500 font-medium">Choose your preferred payment architecture.</p>
                  </div>

                  {/* Payment Tabs */}
                  <div className="grid grid-cols-3 gap-3">
                     {[
                       { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                       { id: 'card', label: 'Cards', icon: CreditCard },
                       { id: 'nb', label: 'Net Banking', icon: Landmark }
                     ].map(method => (
                       <button 
                         key={method.id} 
                         onClick={() => setActiveMethod(method.id as any)}
                         className={cn(
                           "p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3",
                           activeMethod === method.id ? "border-primary bg-primary/5 text-primary shadow-lg" : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                         )}
                       >
                          <method.icon className="w-6 h-6" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{method.label}</span>
                       </button>
                     ))}
                  </div>

                  {/* Method Content */}
                  <Card className="border-none shadow-2xl rounded-[3rem] p-10 bg-white ring-1 ring-slate-100 overflow-hidden relative">
                     {activeMethod === 'upi' && (
                       <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
                          <div className="flex flex-col md:flex-row gap-10 items-center">
                             <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 relative group">
                                <QrCode className="w-48 h-48 text-slate-900" />
                                <div className="absolute inset-0 bg-white/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[2.5rem]">
                                   <Button size="sm" variant="outline" className="rounded-xl font-bold bg-white"><Download className="w-4 h-4 mr-2" /> Save QR</Button>
                                </div>
                             </div>
                             <div className="flex-1 space-y-6 w-full text-center md:text-left">
                                <div className="space-y-1">
                                   <p className="text-[10px] font-black uppercase text-slate-400">Scan via any UPI App</p>
                                   <p className="text-xl font-black text-slate-900">Pay ₹ {finalPrice.toFixed(0)}</p>
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 group">
                                   <code className="text-xs font-bold text-slate-600 flex-1 truncate">propnavx.982142@ybl</code>
                                   <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white"><Copy className="w-3.5 h-3.5" /></Button>
                                </div>
                                <div className="flex items-center justify-center md:justify-start gap-4">
                                   <span className="text-[10px] font-black uppercase text-slate-400">Valid for: <span className="text-primary">{formatTime(timer)}</span></span>
                                   <button className="text-[10px] font-black uppercase text-primary hover:underline flex items-center gap-1"><RefreshCcw className="w-3 h-3" /> Refresh</button>
                                </div>
                             </div>
                          </div>

                          <div className="pt-6 border-t">
                             <p className="text-[10px] font-black uppercase text-slate-400 mb-6 text-center">Or pay using installed apps</p>
                             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {["Google Pay", "PhonePe", "Paytm", "Amazon Pay"].map(app => (
                                  <button key={app} className="h-14 rounded-2xl border-2 hover:border-primary hover:bg-primary/5 transition-all text-xs font-black uppercase text-slate-600 flex items-center justify-center">
                                     {app}
                                  </button>
                                ))}
                             </div>
                          </div>
                       </div>
                     )}

                     {activeMethod === 'card' && (
                       <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                          <div className="space-y-3">
                             <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Cardholder Name</Label>
                             <Input placeholder="As printed on card" className="h-14 rounded-2xl" />
                          </div>
                          <div className="space-y-3">
                             <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Card Number</Label>
                             <div className="relative">
                                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <Input placeholder="XXXX XXXX XXXX XXXX" className="h-14 pl-12 rounded-2xl" />
                             </div>
                          </div>
                          <div className="grid grid-cols-2 gap-8">
                             <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Expiry Date</Label>
                                <Input placeholder="MM / YY" className="h-14 rounded-2xl" />
                             </div>
                             <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">CVV</Label>
                                <div className="relative">
                                   <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                   <Input placeholder="123" type="password" maxLength={3} className="h-14 pl-12 rounded-2xl" />
                                </div>
                             </div>
                          </div>
                          <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                             <Checkbox id="save-card" />
                             <Label htmlFor="save-card" className="text-xs font-bold text-slate-600 cursor-pointer">Save this card for future fast-tracked purchases</Label>
                          </div>
                       </div>
                     )}

                     {activeMethod === 'nb' && (
                       <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Your Bank</Label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Bank", "Union Bank"].map(bank => (
                               <button key={bank} className="h-14 px-6 rounded-2xl border-2 text-left text-sm font-bold text-slate-700 hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-between group">
                                  {bank}
                                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                               </button>
                             ))}
                          </div>
                       </div>
                     )}
                  </Card>
                  
                  <Button 
                    className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-3xl shadow-primary/30 transition-all hover:scale-[1.01]" 
                    onClick={startVerification}
                  >
                    Complete Activation <ArrowRight className="w-8 h-8" />
                  </Button>
               </div>
            </div>

            {/* RIGHT: Order Summary */}
            <aside className="lg:col-span-4 space-y-8 sticky top-32">
               <Card className="border-none shadow-2xl rounded-[3rem] bg-slate-900 text-white overflow-hidden ring-1 ring-white/10">
                  <CardHeader className="p-8 border-b border-white/5">
                     <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mb-2">Order Intelligence</p>
                     <CardTitle className="text-2xl font-black">Plan Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-8">
                     <div className="space-y-6">
                        <div className="flex justify-between items-center text-xl">
                           <span className="text-slate-400 font-bold">{selectedPlan?.name} Plan</span>
                           <span className="font-black">₹ {selectedPlan?.price}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between items-center text-lg text-emerald-400">
                            <span className="font-bold flex items-center gap-2"><Ticket className="w-5 h-5" /> Code: SAVE20</span>
                            <span className="font-black">- ₹ {(selectedPlan!.price * 0.2).toFixed(0)}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                           <span>Regulatory Tax (GST 18%)</span>
                           <span className="uppercase tracking-widest text-emerald-500">Inclusive</span>
                        </div>
                        <Separator className="bg-white/10 my-8" />
                        <div className="flex justify-between items-center text-5xl font-black">
                           <span className="text-3xl">Total</span>
                           <span className="text-primary tracking-tighter">₹ {finalPrice.toFixed(0)}</span>
                        </div>
                     </div>
                  </CardContent>
               </Card>

               <Card className="p-8 border-2 rounded-[3rem] bg-white space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Promo Code</Label>
                  <div className="flex gap-2">
                     <Input 
                       placeholder="SAVE20" 
                       value={couponCode}
                       onChange={(e) => {
                         setCouponCode(e.target.value);
                         setCouponStatus('idle');
                       }}
                       className={cn(
                        "h-12 rounded-xl text-sm font-bold uppercase",
                        couponStatus === 'applied' && "border-emerald-500 bg-emerald-50 text-emerald-700"
                       )} 
                     />
                     <Button variant="outline" className="h-12 rounded-xl font-bold border-2" onClick={handleApplyCoupon}>Apply</Button>
                  </div>
               </Card>

               <div className="space-y-6 px-4">
                  <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-400">
                     <ShieldCheck className="w-6 h-6 text-emerald-500" /> Secure Payments
                  </div>
                  <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-400">
                     <CheckCircle2 className="w-6 h-6 text-emerald-500" /> PCI-DSS Compliant
                  </div>
               </div>
            </aside>
          </div>
        )}

        {view === 'confirming' && (
          <div className="max-w-xl mx-auto py-20 text-center space-y-10 animate-in fade-in zoom-in-95 duration-500">
             <div className="relative w-32 h-32 mx-auto">
                <Loader2 className="w-32 h-32 text-primary animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <ShieldEllipsis className="w-12 h-12 text-slate-900" />
                </div>
             </div>
             <div className="space-y-4">
                <h2 className="text-4xl font-black text-slate-900">Verifying Transaction</h2>
                <p className="text-slate-500 text-xl font-light">We are communicating with your banking architecture. Please do not close this window.</p>
             </div>
             <div className="flex justify-center gap-1.5">
                {[1,2,3].map(i => <div key={i} className="w-12 h-1.5 bg-primary/20 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
             </div>
          </div>
        )}

        {view === 'success' && (
          <div className="max-w-4xl mx-auto animate-in zoom-in-95 duration-700">
             <Card className="border-none shadow-3xl rounded-[4rem] overflow-hidden bg-white">
                <div className="bg-emerald-600 p-16 text-center text-white space-y-6 relative">
                   <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                      <Sparkles className="w-full h-full" />
                   </div>
                   <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto shadow-2xl border-2 border-white/30">
                      <Check className="w-12 h-12 text-white" />
                   </div>
                   <h2 className="text-5xl font-black font-headline tracking-tight">Payment Successful</h2>
                   <p className="text-emerald-50 text-xl font-light">Your <span className="font-bold underline uppercase">{selectedPlan?.name}</span> access is now live.</p>
                </div>
                <CardContent className="p-16 space-y-12">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-6">
                         <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest border-b pb-4">Transaction Details</h4>
                         <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                               <span className="text-slate-500 font-bold">Transaction ID</span>
                               <span className="font-black font-mono">#PNX-982142-7721</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                               <span className="text-slate-500 font-bold">Date & Time</span>
                               <span className="font-black">{new Date().toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                               <span className="text-slate-500 font-bold">Payment Mode</span>
                               <span className="font-black uppercase">{activeMethod}</span>
                            </div>
                            <div className="flex justify-between items-center text-lg pt-4 border-t">
                               <span className="text-slate-900 font-black">Amount Paid</span>
                               <span className="font-black text-primary">₹ {finalPrice.toFixed(0)}</span>
                            </div>
                         </div>
                      </div>
                      <div className="space-y-6">
                         <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest border-b pb-4">Next Steps</h4>
                         <div className="space-y-4">
                            <Link href="/dashboard" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all border group">
                               <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                                  <LayoutGrid className="w-5 h-5" />
                               </div>
                               <div>
                                  <p className="font-black text-sm uppercase">Visit Dashboard</p>
                                  <p className="text-[10px] text-slate-400 font-bold">Manage your active listings</p>
                               </div>
                            </Link>
                            <Link href="/post" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all border group">
                               <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-sm group-hover:scale-110 transition-transform">
                                  <Plus className="w-5 h-5" />
                               </div>
                               <div>
                                  <p className="font-black text-sm uppercase">Post Property</p>
                                  <p className="text-[10px] text-slate-400 font-bold">Use your new unlimited slots</p>
                               </div>
                            </Link>
                         </div>
                      </div>
                   </div>
                   
                   <div className="pt-10 flex flex-col sm:flex-row gap-4">
                      <Button className="flex-1 h-14 rounded-2xl font-black text-lg gap-3 shadow-xl">
                        <FileText className="w-5 h-5" /> Download Invoice (PDF)
                      </Button>
                      <Link href="/" className="flex-1">
                        <Button variant="outline" className="w-full h-14 rounded-2xl font-black text-lg border-2">
                           Return Home
                        </Button>
                      </Link>
                   </div>
                </CardContent>
             </Card>
          </div>
        )}

      </div>
    </div>
  );
}
