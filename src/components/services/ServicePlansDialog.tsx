"use client";

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

interface ServicePlansDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const PLANS = [
  {
    id: 'basic',
    name: "Basic",
    price: 0,
    priceStr: "₹ 0",
    tagline: "Standard Listing",
    color: "slate",
    features: [
      "Post up to 2 properties",
      "Standard Search Visibility",
      "Basic Lead Alerts",
      "Email Support",
      "Standard Dashboard"
    ],
    cta: "Start Free",
    popular: false
  },
  {
    id: 'standard',
    name: "Standard",
    price: 1999,
    priceStr: "₹ 1,999",
    tagline: "Higher Visibility",
    color: "primary",
    features: [
      "Post up to 10 properties",
      "Higher Search Visibility",
      "Verified Badge",
      "Real-time Lead Alerts",
      "Priority Customer Support",
      "Basic Analytics"
    ],
    cta: "Buy Standard",
    popular: true
  },
  {
    id: 'premium',
    name: "Premium",
    price: 4999,
    priceStr: "₹ 4,999",
    tagline: "Maximum Leads",
    color: "slate-900",
    features: [
      "Unlimited Property Postings",
      "Top Search Visibility",
      "Featured Listing Badge",
      "Advanced ROI Analytics",
      "Dedicated Relationship Manager",
      "Instant WhatsApp Alerts",
      "Priority Customer Support"
    ],
    cta: "Go Premium",
    popular: false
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

export default function ServicePlansDialog({ isOpen, onOpenChange }: ServicePlansDialogProps) {
  const [view, setView] = useState<'plans' | 'payment'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Coupon States
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponStatus, setCouponStatus] = useState<'idle' | 'applied' | 'invalid'>('idle');

  const finalPrice = useMemo(() => {
    if (!selectedPlan) return 0;
    const base = selectedPlan.price;
    return Math.max(0, base - (base * (discount / 100)));
  }, [selectedPlan, discount]);

  const handleBuyNow = (plan: typeof PLANS[0]) => {
    if (plan.price === 0) {
      toast({ title: "Plan Activated", description: "You are now on the Basic plan." });
      onOpenChange(false);
      return;
    }
    setSelectedPlan(plan);
    setView('payment');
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

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      toast({ title: "Purchase Successful", description: `You have successfully upgraded to ${selectedPlan?.name}.` });
      onOpenChange(false);
      setView('plans');
      setCouponCode('');
      setDiscount(0);
      setCouponStatus('idle');
    }, 2000);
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
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setView('plans'); }}>
      <DialogContent className="max-w-6xl rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl h-full sm:h-auto max-h-[95vh] flex flex-col bg-white">
        
        {/* HEADER */}
        <div className="bg-slate-50 p-10 border-b relative shrink-0">
           <DialogHeader className="text-center space-y-3">
              <div className="mx-auto w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
                 <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <DialogTitle className="text-4xl font-black font-headline text-slate-900 tracking-tight">Plans & Service Ecosystem</DialogTitle>
              <DialogDescription className="text-xl font-medium text-slate-500">Choose the right tier to amplify your property results.</DialogDescription>
           </DialogHeader>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
          {view === 'plans' ? (
            <div className="p-8 sm:p-16 space-y-24">
              
              {/* PLAN CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PLANS.map((plan) => (
                  <Card 
                    key={plan.id} 
                    className={cn(
                      "relative border-2 rounded-[3rem] flex flex-col transition-all duration-500 group overflow-hidden",
                      plan.popular ? "border-primary shadow-3xl scale-105 z-10 bg-white" : "border-slate-100 hover:border-primary/20 bg-slate-50/50"
                    )}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 left-0 right-0 bg-primary text-white py-2 text-[10px] font-black uppercase tracking-widest text-center shadow-lg">
                        ⭐ Most Popular Choice
                      </div>
                    )}
                    
                    <CardHeader className={cn("p-10 pt-14 pb-8 text-center", plan.popular ? "bg-primary/5" : "")}>
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{plan.tagline}</p>
                       <CardTitle className="text-3xl font-black text-slate-900 mb-4">{plan.name}</CardTitle>
                       <div className="flex items-baseline justify-center gap-2">
                          <span className="text-5xl font-black text-primary tracking-tighter">{plan.priceStr}</span>
                          <span className="text-xs font-bold text-slate-400">/ one-time</span>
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
              <div className="p-12 bg-slate-900 text-white rounded-[4rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px] group-hover:scale-110 transition-transform duration-1000" />
                 <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                       <Badge className="bg-primary text-white border-none px-4 py-1 font-black text-[10px] uppercase tracking-widest">Enhanced Listing Ecosystem</Badge>
                       <h3 className="text-5xl font-black font-headline leading-tight">Elevate Your <span className="text-primary">Property Presence</span></h3>
                       <p className="text-slate-400 text-xl font-light leading-relaxed">
                          Add professional media and boosting services to your plan to secure leads 12x faster than standard listings.
                       </p>
                       <div className="flex gap-4">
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
                         <div key={i} className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center text-center gap-3 hover:bg-white/10 transition-all cursor-default">
                            <item.i className="w-8 h-8 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-tighter">{item.l}</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* FEATURE COMPARISON MATRIX */}
              <div className="pt-8 space-y-12">
                 <div className="text-center">
                    <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight">The Comparison Framework</h4>
                    <p className="text-slate-500 text-sm mt-2">Deep-dive into plan capabilities.</p>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                       <thead>
                          <tr className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] border-b">
                             <th className="py-6 text-left pl-4">Platform Feature</th>
                             <th className="py-6 text-center">Basic</th>
                             <th className="py-6 text-center">Standard</th>
                             <th className="py-6 text-center">Premium</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y text-slate-600 font-bold">
                          <tr className="hover:bg-slate-50 transition-colors">
                             <td className="py-6 pl-4">Property Posting Slots</td>
                             <td className="py-6 text-center text-slate-400">2 Units</td>
                             <td className="py-6 text-center text-slate-900">10 Units</td>
                             <td className="py-6 text-center text-primary">Unlimited</td>
                          </tr>
                          <tr className="hover:bg-slate-50 transition-colors">
                             <td className="py-6 pl-4">Search Visibility Ranking</td>
                             <td className="py-6 text-center text-slate-400">Standard</td>
                             <td className="py-6 text-center text-slate-900">High</td>
                             <td className="py-6 text-center text-primary">Top Priority</td>
                          </tr>
                          <tr className="hover:bg-slate-50 transition-colors">
                             <td className="py-6 pl-4">Verified Seller Badge</td>
                             <td className="py-6 text-center text-slate-300"><X className="mx-auto w-4 h-4" /></td>
                             <td className="py-6 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-5 h-5" /></td>
                             <td className="py-6 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-5 h-5" /></td>
                          </tr>
                          <tr className="hover:bg-slate-50 transition-colors">
                             <td className="py-6 pl-4">Lead Notification Protocol</td>
                             <td className="py-6 text-center text-slate-400">Email</td>
                             <td className="py-6 text-center text-slate-900">Real-time SMS</td>
                             <td className="py-6 text-center text-primary">Instant WhatsApp</td>
                          </tr>
                          <tr className="hover:bg-slate-50 transition-colors">
                             <td className="py-6 pl-4">Support Architecture</td>
                             <td className="py-6 text-center text-slate-400">Email Only</td>
                             <td className="py-6 text-center text-slate-900">Priority Concierge</td>
                             <td className="py-6 text-center text-primary">Dedicated RM</td>
                          </tr>
                          <tr className="hover:bg-slate-50 transition-colors">
                             <td className="py-6 pl-4">Booster Pack Access</td>
                             <td className="py-6 text-center text-slate-300"><X className="mx-auto w-4 h-4" /></td>
                             <td className="py-6 text-center text-slate-900">Add-on Purchase</td>
                             <td className="py-6 text-center text-primary">Priority Included</td>
                          </tr>
                       </tbody>
                    </table>
                 </div>
              </div>
            </div>
          ) : (
            <div className="p-12 sm:p-20 max-w-2xl mx-auto space-y-12 animate-in fade-in zoom-in-95 duration-500">
               <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-3 px-6 py-2 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase border border-emerald-100 shadow-sm">
                    <ShieldCheck className="w-4 h-4" /> Secure Vetted Payment Flow
                  </div>
                  <h3 className="text-4xl font-black text-slate-900">Checkout Infrastructure</h3>
                  <p className="text-slate-500 text-lg">You are activating the <span className="text-primary font-bold">{selectedPlan?.name}</span> experience.</p>
               </div>

               <Card className="border-none shadow-2xl bg-slate-50 p-10 rounded-[2.5rem] space-y-8 ring-1 ring-slate-100">
                  <div className="space-y-4">
                     <div className="flex justify-between items-center text-xl">
                        <span className="text-slate-500 font-bold">Standard Plan Rate</span>
                        <span className="font-black text-slate-900">{selectedPlan?.priceStr}</span>
                     </div>
                     
                     {discount > 0 && (
                        <div className="flex justify-between items-center text-lg text-emerald-600 animate-in slide-in-from-right-2">
                           <span className="font-bold flex items-center gap-2"><Ticket className="w-5 h-5" /> Coupon Applied (20%)</span>
                           <span className="font-black">- ₹ {(selectedPlan!.price * 0.2).toFixed(0)}</span>
                        </div>
                     )}

                     <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-bold">Regulatory Tax (GST 18%)</span>
                        <span className="font-bold text-slate-700">Inclusive</span>
                     </div>
                  </div>

                  <Separator className="bg-slate-200" />
                  
                  <div className="flex justify-between items-center text-4xl font-black">
                     <span>Final Amount</span>
                     <span className="text-primary tracking-tighter">₹ {finalPrice.toFixed(0)}</span>
                  </div>
               </Card>

               {/* Coupon Section */}
               <div className="space-y-4 p-8 bg-white border-2 rounded-[2.5rem] shadow-sm">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Offer Code / Credits</Label>
                  <div className="flex gap-3">
                     <div className="relative flex-1">
                        <Input 
                          placeholder="Enter Coupon Code" 
                          value={couponCode}
                          onChange={(e) => {
                            setCouponCode(e.target.value);
                            setCouponStatus('idle');
                          }}
                          className={cn(
                            "h-12 rounded-xl text-sm font-bold uppercase",
                            couponStatus === 'applied' && "border-emerald-500 bg-emerald-50 text-emerald-700",
                            couponStatus === 'invalid' && "border-rose-500 bg-rose-50 text-rose-700"
                          )} 
                        />
                        {couponStatus === 'applied' && <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />}
                     </div>
                     <Button 
                       variant="outline" 
                       onClick={handleApplyCoupon}
                       className="h-12 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest border-2"
                     >
                       Apply
                     </Button>
                  </div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase px-1">
                    Suggested: <span className="text-primary hover:underline cursor-pointer" onClick={() => { setCouponCode('SAVE20'); setCouponStatus('idle'); }}>SAVE20</span> for 20% OFF
                  </p>
               </div>

               <div className="space-y-6">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Verified Payment Architecture</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                     {[
                       { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                       { id: 'card', label: 'Credit Card', icon: CreditCard },
                       { id: 'nb', label: 'Net Banking', icon: Landmark }
                     ].map(method => (
                       <button key={method.id} className="p-8 border-2 rounded-3xl flex flex-col items-center gap-4 bg-white hover:border-primary hover:bg-primary/5 transition-all group shadow-sm">
                          <method.icon className="w-8 h-8 text-slate-300 group-hover:text-primary transition-colors" />
                          <span className="text-[10px] font-black uppercase text-slate-600">{method.label}</span>
                       </button>
                     ))}
                  </div>
               </div>

               <div className="flex gap-4 pt-12">
                  <Button variant="ghost" className="flex-1 h-16 rounded-2xl font-black uppercase text-xs tracking-widest" onClick={() => setView('plans')}>Cancel</Button>
                  <Button 
                    className="flex-[2] h-16 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-primary/30 active:scale-95 transition-all" 
                    onClick={handlePayment}
                    disabled={isProcessing}
                  >
                    {isProcessing ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Vetting Payment...</> : "Complete Activation"}
                  </Button>
               </div>
            </div>
          )}
        </div>

        {/* STICKY FOOTER */}
        <div className="p-8 bg-slate-900 text-white text-center shrink-0">
           <div className="flex flex-wrap justify-center gap-10 opacity-60 mb-4">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
                 <ShieldCheck className="w-4 h-4 text-emerald-400" /> Secure Encryption
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
                 <CheckCircle2 className="w-4 h-4 text-emerald-400" /> RBI Compliant
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
                 <Clock className="w-4 h-4 text-emerald-400" /> 24x7 Billing Support
              </div>
           </div>
           <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
              By proceeding, you agree to the PropNavX Platform Service Agreement. Plans are non-refundable once activated.
           </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
