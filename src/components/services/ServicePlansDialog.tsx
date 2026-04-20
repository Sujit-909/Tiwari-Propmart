"use client";

import { useState } from 'react';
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
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface ServicePlansDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const PLANS = [
  {
    name: "Basic",
    price: "₹ 0",
    tagline: "Standard Listing",
    color: "slate",
    features: [
      "Post up to 2 properties",
      "Standard search visibility",
      "Basic lead alerts",
      "Email support",
      "Standard dashboard"
    ],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Standard",
    price: "₹ 1,999",
    tagline: "Higher Visibility",
    color: "primary",
    features: [
      "Post up to 10 properties",
      "Higher search ranking",
      "Verified Seller badge",
      "Real-time lead notifications",
      "Basic performance analytics",
      "Priority email support"
    ],
    cta: "Buy Standard",
    popular: true
  },
  {
    name: "Premium",
    price: "₹ 4,999",
    tagline: "Maximum Leads",
    color: "slate-900",
    features: [
      "Unlimited property postings",
      "Top placement in search",
      "Featured listing badge",
      "Advanced ROI analytics",
      "Dedicated relationship manager",
      "Instant WhatsApp lead alerts",
      "Professional photo session"
    ],
    cta: "Go Premium",
    popular: false
  }
];

export default function ServicePlansDialog({ isOpen, onOpenChange }: ServicePlansDialogProps) {
  const [view, setView] = useState<'plans' | 'payment'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBuyNow = (plan: typeof PLANS[0]) => {
    if (plan.price === "₹ 0") {
      toast({ title: "Plan Activated", description: "You are now on the Basic plan." });
      onOpenChange(false);
      return;
    }
    setSelectedPlan(plan);
    setView('payment');
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      toast({ title: "Purchase Successful", description: `You have successfully upgraded to the ${selectedPlan?.name} plan.` });
      onOpenChange(false);
      setView('plans');
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setView('plans'); }}>
      <DialogContent className="max-w-5xl rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl h-full sm:h-auto max-h-[95vh] flex flex-col bg-white">
        
        {/* HEADER */}
        <div className="bg-slate-50 p-8 border-b relative shrink-0">
           <DialogHeader className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
                 <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <DialogTitle className="text-3xl font-black font-headline text-slate-900">Choose Your Plan</DialogTitle>
              <DialogDescription className="text-lg font-medium text-slate-500">Boost your property visibility and get more verified leads instantly.</DialogDescription>
           </DialogHeader>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {view === 'plans' ? (
            <div className="p-8 sm:p-12 space-y-16">
              {/* PLAN CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PLANS.map((plan) => (
                  <Card 
                    key={plan.name} 
                    className={cn(
                      "relative border-2 rounded-[2.5rem] flex flex-col transition-all duration-500 group overflow-hidden",
                      plan.popular ? "border-primary shadow-2xl scale-105 z-10 bg-white" : "border-slate-100 hover:border-primary/20 bg-slate-50/50"
                    )}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 left-0 right-0 bg-primary text-white py-1.5 text-[10px] font-black uppercase tracking-widest text-center">
                        ⭐ Most Popular
                      </div>
                    )}
                    
                    <CardHeader className={cn("p-8 pt-10 pb-6", plan.popular ? "bg-primary/5" : "")}>
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{plan.tagline}</p>
                       <CardTitle className="text-2xl font-black text-slate-900 mb-2">{plan.name}</CardTitle>
                       <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-black text-primary">{plan.price}</span>
                          <span className="text-xs font-bold text-slate-400">/ one-time</span>
                       </div>
                       <p className="text-[9px] font-bold text-slate-400 uppercase mt-2">GST Included • No Hidden Charges</p>
                    </CardHeader>

                    <CardContent className="p-8 space-y-4 flex-1">
                       {plan.features.map((feature, i) => (
                         <div key={i} className="flex gap-3 items-start">
                            <div className="mt-1 w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                               <Check className="w-2.5 h-2.5" />
                            </div>
                            <span className="text-xs font-bold text-slate-600 leading-tight">{feature}</span>
                         </div>
                       ))}
                    </CardContent>

                    <CardFooter className="p-8 pt-0">
                       <Button 
                         onClick={() => handleBuyNow(plan)}
                         className={cn(
                           "w-full h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all",
                           plan.popular ? "bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20" : "bg-slate-900 hover:bg-slate-800"
                         )}
                       >
                         {plan.cta} <ArrowRight className="w-4 h-4 ml-2" />
                       </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              {/* COMPARISON MATRIX */}
              <div className="pt-8 border-t space-y-8">
                 <h4 className="text-xl font-black text-slate-900 text-center uppercase tracking-tight">Feature Comparison</h4>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                       <thead>
                          <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest border-b">
                             <th className="py-4 text-left">Feature</th>
                             <th className="py-4 text-center">Basic</th>
                             <th className="py-4 text-center">Standard</th>
                             <th className="py-4 text-center">Premium</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y text-slate-600 font-bold">
                          <tr>
                             <td className="py-5">Property Postings</td>
                             <td className="py-5 text-center">2 Units</td>
                             <td className="py-5 text-center">10 Units</td>
                             <td className="py-5 text-center text-primary">Unlimited</td>
                          </tr>
                          <tr>
                             <td className="py-5">Search Visibility</td>
                             <td className="py-5 text-center">Standard</td>
                             <td className="py-5 text-center">High</td>
                             <td className="py-5 text-center text-primary">Priority Top</td>
                          </tr>
                          <tr>
                             <td className="py-5">Verified Badge</td>
                             <td className="py-5 text-center text-slate-300"><X className="mx-auto w-4 h-4" /></td>
                             <td className="py-5 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-4 h-4" /></td>
                             <td className="py-5 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-4 h-4" /></td>
                          </tr>
                          <tr>
                             <td className="py-5">Relationship Manager</td>
                             <td className="py-5 text-center text-slate-300"><X className="mx-auto w-4 h-4" /></td>
                             <td className="py-5 text-center text-slate-300"><X className="mx-auto w-4 h-4" /></td>
                             <td className="py-5 text-center text-emerald-500"><CheckCircle2 className="mx-auto w-4 h-4" /></td>
                          </tr>
                       </tbody>
                    </table>
                 </div>
              </div>
            </div>
          ) : (
            <div className="p-12 max-w-2xl mx-auto space-y-10 animate-in fade-in zoom-in-95 duration-500">
               <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase border border-emerald-100">
                    <ShieldCheck className="w-3 h-3" /> Secure Checkout
                  </div>
                  <h3 className="text-3xl font-black">Confirm Your Upgrade</h3>
                  <p className="text-slate-500">You are upgrading to the <span className="text-primary font-bold">{selectedPlan?.name}</span> plan.</p>
               </div>

               <Card className="border-none shadow-xl bg-slate-50 p-8 rounded-3xl space-y-6">
                  <div className="flex justify-between items-center text-lg">
                     <span className="text-slate-500 font-bold">Plan Total</span>
                     <span className="font-black">{selectedPlan?.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                     <span className="text-slate-500 font-bold">GST (18%)</span>
                     <span className="font-bold text-emerald-600">Included</span>
                  </div>
                  <div className="pt-6 border-t flex justify-between items-center text-3xl font-black">
                     <span>Final Amount</span>
                     <span className="text-primary">{selectedPlan?.price}</span>
                  </div>
               </Card>

               <div className="space-y-6">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Select Payment Method</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                     {[
                       { id: 'upi', label: 'UPI', icon: Smartphone },
                       { id: 'card', label: 'Card', icon: CreditCard },
                       { id: 'nb', label: 'Net Banking', icon: Landmark }
                     ].map(method => (
                       <button key={method.id} className="p-6 border-2 rounded-2xl flex flex-col items-center gap-3 bg-white hover:border-primary hover:bg-primary/5 transition-all group">
                          <method.icon className="w-6 h-6 text-slate-400 group-hover:text-primary" />
                          <span className="text-[10px] font-black uppercase">{method.label}</span>
                       </button>
                     ))}
                  </div>
               </div>

               <div className="flex gap-4 pt-6">
                  <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs" onClick={() => setView('plans')}>Cancel</Button>
                  <Button 
                    className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs shadow-2xl shadow-primary/20" 
                    onClick={handlePayment}
                    disabled={isProcessing}
                  >
                    {isProcessing ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying...</> : "Complete Purchase"}
                  </Button>
               </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-6 bg-slate-900 text-white text-center shrink-0">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              By proceeding, you agree to PropNavX Terms of Service. Payment secured via 256-bit SSL encryption.
           </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
