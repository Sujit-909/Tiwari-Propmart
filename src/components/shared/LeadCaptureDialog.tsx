
"use client";

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  ShieldCheck, 
  Phone, 
  User, 
  Mail, 
  MessageCircle, 
  Clock, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  Loader2,
  Bot,
  X,
  Smartphone,
  Video,
  Calendar as CalendarIcon,
  Users,
  ChevronRight,
  ChevronLeft,
  Info,
  Layers,
  MapPin,
  Building2,
  Heart,
  Eye,
  Camera,
  Search,
  Check
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Calendar } from '@/components/ui/calendar';
import Image from 'next/image';

export type LeadActionType = 'visit' | 'call' | 'info' | 'unlock';

interface LeadCaptureDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  actionType: LeadActionType;
  propertyId?: string;
  propertyName?: string;
  onSuccess?: () => void;
}

export default function LeadCaptureDialog({ 
  isOpen, 
  onOpenChange, 
  actionType, 
  propertyId, 
  propertyName,
  onSuccess 
}: LeadCaptureDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<number>(1);
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: 'Rahul Sharma',
    mobile: '98214 77214',
    email: 'rahul.s@example.com',
    tourType: '',
    date: new Date(),
    timeSlot: '',
    visitors: '1',
    comment: '',
    allowDirectContact: false,
    mandatoryConsent: false,
  });

  const getTitle = () => {
    if (actionType !== 'visit') {
      switch(actionType) {
        case 'call': return 'Connect with Expert';
        case 'unlock': return 'Unlock Contact Details';
        default: return 'Request Information';
      }
    }
    if (step === 1) return 'Select Tour Type';
    if (step === 2) return 'Select Preferred Slot';
    if (step === 3) return 'Enter Your Details';
    return 'Visit Scheduled';
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isStepValid = useMemo(() => {
    if (actionType !== 'visit') return !!(formData.name && formData.mobile && formData.mandatoryConsent);
    
    if (step === 1) return !!formData.tourType;
    if (step === 2) return !!(formData.date && formData.timeSlot);
    if (step === 3) return !!(formData.name && formData.mobile && isEmailValid(formData.email) && formData.mandatoryConsent);
    return true;
  }, [step, formData, actionType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (actionType === 'visit' && step < 3) {
      handleNext();
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (actionType === 'visit') {
        setStep(4);
        onSuccess?.();
      } else {
        toast({
          title: "Request Received",
          description: "Your interest has been logged. Our expert will contact you shortly.",
        });
        onOpenChange(false);
      }
    }, 1500);
  };

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) { setStep(1); setIsUnlocked(false); } }}>
      <DialogContent className="max-w-xl rounded-[3rem] p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col bg-white">
        
        {/* HEADER: PROPERTY CONTEXT */}
        <div className="bg-slate-900 p-8 text-white relative shrink-0">
           <DialogClose className="absolute right-6 top-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 group">
              <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
           </DialogClose>
           
           <DialogHeader className="text-left space-y-6">
              <div className="flex items-center gap-5">
                 <div className="w-20 h-20 rounded-2xl relative overflow-hidden shrink-0 border border-white/10 shadow-2xl">
                    <Image 
                      src={`https://picsum.photos/seed/${propertyId || 'prop'}/200/200`} 
                      fill 
                      alt="Property" 
                      className="object-cover"
                    />
                 </div>
                 <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                       <Badge className="bg-primary/20 text-primary border-none font-black text-[9px] uppercase px-3 py-1">PV ID: {propertyId || '98214'}</Badge>
                       <Badge variant="outline" className="text-emerald-400 border-emerald-400/20 text-[9px] font-black uppercase px-2 py-0.5">Verified</Badge>
                    </div>
                    <h3 className="text-2xl font-black tracking-tight text-white truncate leading-tight">{propertyName || 'Luxury Residential Hub'}</h3>
                    <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5 uppercase tracking-widest"><MapPin className="w-3.5 h-3.5 text-primary" /> Borivali East, Mumbai</p>
                 </div>
              </div>

              <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10">
                 <DialogTitle className="text-sm font-black uppercase tracking-[0.2em] text-primary">{getTitle()}</DialogTitle>
                 {actionType === 'visit' && step < 4 && (
                   <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mr-2">Progress</span>
                      {[1, 2, 3].map(i => (
                        <div key={i} className={cn("h-1.5 rounded-full transition-all duration-500", step === i ? "w-8 bg-primary shadow-[0_0_10px_rgba(37,99,235,0.5)]" : step > i ? "w-4 bg-emerald-500" : "w-4 bg-white/10")} />
                      ))}
                   </div>
                 )}
              </div>
           </DialogHeader>
        </div>

        <ScrollArea className="flex-1 bg-white overscroll-contain">
          <div className="p-8 space-y-8">
            
            {/* 🟢 STANDARD FLOW (CALL/UNLOCK) */}
            {actionType !== 'visit' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                {(actionType === 'call' || actionType === 'unlock') && (
                  <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center space-y-6">
                    <div className="space-y-1">
                       <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Procedural Status</p>
                       <Badge variant="outline" className="border-primary/20 text-primary uppercase font-bold text-[9px]">Gated Access Control</Badge>
                    </div>
                    {isUnlocked ? (
                      <div className="space-y-6 animate-in zoom-in-95">
                        <p className="text-4xl font-black text-slate-900 tracking-tighter">+91 98214 77214</p>
                        <div className="flex gap-4">
                           <Button className="flex-1 h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 font-black text-xs gap-3 shadow-xl">
                              <Phone className="w-5 h-5" /> Call Person
                           </Button>
                           <Link href={WHATSAPP_URL} target="_blank" className="flex-1">
                             <Button variant="outline" className="w-full h-14 rounded-2xl border-2 font-black text-xs gap-3 text-emerald-600 border-emerald-100 bg-emerald-50">
                                <MessageCircle className="w-5 h-5 fill-emerald-600/10" /> WhatsApp
                             </Button>
                           </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <p className="text-2xl font-black text-slate-300 tracking-widest">+91 XXXXX XXXXX</p>
                        <Button onClick={() => setIsUnlocked(true)} className="h-14 px-10 rounded-2xl font-black uppercase text-xs tracking-widest bg-slate-900 shadow-xl">
                           <ShieldCheck className="w-5 h-5 mr-3" /> Unlock Credentials
                        </Button>
                      </div>
                    )}
                    <Separator />
                    <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed max-w-xs mx-auto">
                       Register your details below to receive a formal callback from the property advisor.
                    </p>
                  </div>
                )}

                <div className="space-y-6">
                   <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Full Legal Name</Label>
                      <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 text-base font-bold px-6 border-none shadow-inner" required />
                   </div>
                   <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Mobile Number (OTP Vetted)</Label>
                      <div className="relative">
                         <span className="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400">+91</span>
                         <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 pl-16 pr-6 text-base font-bold border-none shadow-inner" required />
                      </div>
                   </div>
                   <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 flex items-start gap-4 cursor-pointer group" onClick={() => setFormData({...formData, mandatoryConsent: !formData.mandatoryConsent})}>
                      <Checkbox id="std-consent" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-1" />
                      <Label htmlFor="std-consent" className="text-xs font-bold leading-relaxed text-emerald-800 cursor-pointer">
                         I agree to be contacted by an expert regarding the requested real estate services. <span className="text-rose-500 font-black">*</span>
                      </Label>
                   </div>
                </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 1: TOUR TYPE */}
            {actionType === 'visit' && step === 1 && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                 <div className="grid grid-cols-1 gap-4">
                    {[
                      { id: 'In-Person Visit', icon: MapPin, desc: 'Physical site walk-through with an expert.', color: 'text-blue-600 bg-blue-50' },
                      { id: 'Virtual Tour', icon: Video, desc: 'Remote high-definition 3D video walkthrough.', color: 'text-purple-600 bg-purple-50' },
                      { id: 'Site + Sales Office', icon: Building2, desc: 'Complete tour of property and project masterplan.', color: 'text-emerald-600 bg-emerald-50' }
                    ].map(type => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({...formData, tourType: type.id})}
                        className={cn(
                          "flex items-center gap-5 p-6 rounded-[2rem] border-2 transition-all text-left group",
                          formData.tourType === type.id 
                            ? "bg-primary/5 border-primary shadow-lg scale-[1.01]" 
                            : "bg-white border-slate-50 hover:border-slate-200"
                        )}
                      >
                         <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", type.color)}>
                            <type.icon className="w-7 h-7" />
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className="text-lg font-black text-slate-900 leading-tight mb-1">{type.id}</p>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed">{type.desc}</p>
                         </div>
                         <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0", formData.tourType === type.id ? "bg-primary border-primary text-white" : "border-slate-100")}>
                            {formData.tourType === type.id && <Check className="w-3.5 h-3.5" />}
                         </div>
                      </button>
                    ))}
                 </div>
                 <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm"><Info className="w-5 h-5" /></div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed">
                       Selection determines the assignment of a specialized RM for your tour.
                    </p>
                 </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 2: SLOT SELECTION */}
            {actionType === 'visit' && step === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                 <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">A. Coordinate Timeline</Label>
                    <div className="p-6 border rounded-[2.5rem] bg-slate-50/50 flex flex-col items-center shadow-inner">
                       <Calendar
                         mode="single"
                         selected={formData.date}
                         onSelect={(d) => d && setFormData({...formData, date: d})}
                         className="rounded-xl"
                       />
                    </div>
                 </div>

                 <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">B. Select Time Window</Label>
                    <div className="grid grid-cols-1 gap-3">
                       {[
                         { id: 'Morning (9AM-12PM)', label: 'Morning', time: '9:00 AM - 12:00 PM' },
                         { id: 'Afternoon (12PM-4PM)', label: 'Afternoon', time: '12:00 PM - 4:00 PM' },
                         { id: 'Evening (4PM-7PM)', label: 'Evening', time: '4:00 PM - 7:00 PM' }
                       ].map(slot => (
                         <button
                           key={slot.id}
                           onClick={() => setFormData({...formData, timeSlot: slot.id})}
                           className={cn(
                             "flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left",
                             formData.timeSlot === slot.id ? "bg-primary/5 border-primary shadow-md" : "bg-white border-slate-50 hover:bg-slate-100/50"
                           )}
                         >
                            <div className="flex items-center gap-4">
                               <Clock className={cn("w-5 h-5", formData.timeSlot === slot.id ? "text-primary" : "text-slate-400")} />
                               <div>
                                  <p className="text-sm font-black text-slate-900 uppercase">{slot.label}</p>
                                  <p className="text-[10px] font-bold text-slate-400">{slot.time}</p>
                               </div>
                            </div>
                            {formData.timeSlot === slot.id && <CheckCircle2 className="w-5 h-5 text-primary" />}
                         </button>
                       ))}
                    </div>
                 </div>

                 <div className="p-4 bg-primary/5 rounded-2xl border-2 border-dashed border-primary/20 flex gap-4 items-center">
                    <Bot className="w-8 h-8 text-primary opacity-40 shrink-0" />
                    <p className="text-[10px] font-bold text-slate-600 leading-relaxed uppercase">
                       "Suggesting: Afternoon slots are less congested for Borivali traffic cycles."
                    </p>
                 </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 3: DETAILS & CONSENT */}
            {actionType === 'visit' && step === 3 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Full Legal Name</Label>
                       <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 font-black text-base px-6 border-none shadow-inner" />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Mobile (OTP Vetted)</Label>
                       <div className="relative">
                          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-300">+91</span>
                          <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 pl-16 font-black text-base border-none shadow-inner" />
                       </div>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Email Address</Label>
                    <div className="relative">
                       <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                       <Input 
                         type="email"
                         value={formData.email} 
                         onChange={(e) => setFormData({...formData, email: e.target.value})}
                         className={cn(
                           "h-14 rounded-2xl bg-slate-50/50 pl-16 font-black text-base border-none shadow-inner",
                           !isEmailValid(formData.email) && formData.email !== '' && "ring-2 ring-rose-500/20 bg-rose-50/50"
                         )}
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Optional Message / Requirement</Label>
                    <Textarea 
                      placeholder="e.g. “Visiting with family”, “Need parking info”" 
                      className="rounded-[2rem] min-h-[100px] p-6 bg-slate-50/50 text-sm font-medium border-none shadow-inner resize-none"
                      value={formData.comment}
                      onChange={(e) => setFormData({...formData, comment: e.target.value})}
                    />
                 </div>

                 <div className="p-6 bg-slate-900 text-white rounded-[2rem] flex items-center justify-between shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10"><Phone className="w-16 h-16 text-primary" /></div>
                    <div className="flex items-center gap-4 relative z-10">
                       <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary"><Smartphone className="w-5 h-5" /></div>
                       <div>
                          <p className="text-[11px] font-black uppercase tracking-tight">Allow Direct Contact</p>
                          <p className="text-[9px] text-slate-400 font-medium">Owner can call me directly to finalize</p>
                       </div>
                    </div>
                    <Switch checked={formData.allowDirectContact} onCheckedChange={(c) => setFormData({...formData, allowDirectContact: c})} className="relative z-10" />
                 </div>

                 <div className="space-y-4 pt-4 border-t">
                    <div className="flex items-start gap-4 p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 cursor-pointer group" onClick={() => setFormData({...formData, mandatoryConsent: !formData.mandatoryConsent})}>
                       <Checkbox id="tour-consent" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-1" />
                       <Label htmlFor="tour-consent" className="text-xs font-bold leading-relaxed text-emerald-900 cursor-pointer">
                          I agree to be contacted by an expert regarding the requested services. <span className="text-rose-500 font-black">*</span>
                       </Label>
                    </div>
                    <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                       * Privacy protocol active. Your data is encrypted and shared only for this transaction.
                    </p>
                 </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 4: SUCCESS */}
            {actionType === 'visit' && step === 4 && (
              <div className="py-16 text-center space-y-10 animate-in zoom-in-95 duration-700">
                 <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-3xl border-4 border-white">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600" />
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-4xl font-black text-slate-900 leading-tight tracking-tighter uppercase">Tour Scheduled Successfully!</h3>
                    <p className="text-slate-500 font-medium text-lg max-w-sm mx-auto italic">
                       "Your tour has been successfully scheduled. Our expert will contact you shortly."
                    </p>
                 </div>
                 
                 <div className="p-8 bg-slate-900 text-white rounded-[3rem] text-left space-y-6 relative overflow-hidden ring-1 ring-white/10 shadow-3xl">
                    <div className="absolute top-0 right-0 p-8 opacity-10"><Clock className="w-32 h-32 text-primary" /></div>
                    <p className="text-[11px] font-black uppercase text-primary tracking-[0.3em] relative z-10">Nex-Steps Ledger</p>
                    <div className="space-y-4 relative z-10">
                       <div className="flex gap-4 items-start group">
                          <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center font-black text-[10px] shrink-0">1</div>
                          <p className="text-sm font-bold text-slate-300">Property owner has been notified via the encrypted dashboard.</p>
                       </div>
                       <div className="flex gap-4 items-start group">
                          <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center font-black text-[10px] shrink-0">2</div>
                          <p className="text-sm font-bold text-slate-500">Track your verified visit status in the dashboard anytime.</p>
                       </div>
                    </div>
                 </div>

                 <Button className="w-full h-16 rounded-[2rem] font-black text-xl gap-3 shadow-3xl shadow-primary/30" onClick={() => onOpenChange(false)}>
                    Return to Hub <ArrowRight className="w-6 h-6" />
                 </Button>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 STICKY FOOTER */}
        {step < 4 && (
          <div className="p-8 bg-slate-50 border-t shrink-0 flex flex-col gap-6">
             {/* Secondary Actions for Help */}
             {(step === 1 || actionType !== 'visit') && (
               <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Need immediate help? Connect with an expert</p>
                  <div className="grid grid-cols-2 gap-4">
                     <Button 
                       variant="outline" 
                       className="h-12 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest gap-2 text-primary border-primary/20 bg-primary/5 hover:bg-primary/10"
                       onClick={() => toast({ title: "Dialing...", description: "Connecting to a property advisor." })}
                     >
                        <Phone className="w-4 h-4" /> Call Now
                     </Button>
                     <a href={WHATSAPP_URL} target="_blank" className="flex-1">
                       <Button 
                         variant="outline" 
                         className="w-full h-12 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest gap-2 text-emerald-600 border-emerald-100 bg-emerald-50"
                       >
                         <MessageCircle className="w-4 h-4 fill-emerald-600/10" /> Chat Now
                       </Button>
                     </a>
                  </div>
               </div>
             )}

             <div className="flex gap-4">
                {step > 1 && actionType === 'visit' && (
                  <Button variant="outline" className="flex-1 h-16 rounded-2xl font-black uppercase text-xs tracking-widest border-2" onClick={handleBack}>
                     <ChevronLeft className="w-5 h-5 mr-1" /> Back
                  </Button>
                )}
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isStepValid} 
                  className={cn(
                    "h-16 rounded-2xl font-black uppercase text-xs tracking-[0.15em] shadow-3xl shadow-primary/30 transition-all hover:scale-[1.01] active:scale-95",
                    (step > 1 || actionType !== 'visit') ? "flex-[2]" : "w-full"
                  )}
                >
                    {isSubmitting ? (
                      <><Loader2 className="w-5 h-5 animate-spin mr-3" /> Vetting Request...</>
                    ) : actionType === 'visit' ? (
                      step === 3 ? (
                        <>Confirm Booking <Sparkles className="w-5 h-5 ml-3 text-accent" /></>
                      ) : (
                        <>Continue to Step {step + 1} <ChevronRight className="w-5 h-5 ml-1" /></>
                      )
                    ) : (
                      <>Submit Request <ArrowRight className="w-5 h-5 ml-3" /></>
                    )}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

