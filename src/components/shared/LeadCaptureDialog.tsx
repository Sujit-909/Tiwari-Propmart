"use client";

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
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
  Building2
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Calendar } from '@/components/ui/calendar';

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
    tourType: 'In-Person Visit',
    date: new Date(),
    timeSlot: 'Morning (9AM-12PM)',
    visitors: '1',
    comment: '',
    allowDirectContact: false,
    mandatoryConsent: false,
    contactConsent: false,
    marketingConsent: false,
  });

  const getTitle = () => {
    if (actionType !== 'visit') {
      switch(actionType) {
        case 'call': return 'Connect with Expert';
        case 'unlock': return 'Unlock Contact Details';
        default: return 'Request Information';
      }
    }
    if (step === 1) return 'Configure Your Tour';
    if (step === 2) return 'Identity & Message';
    if (step === 3) return 'Final Confirmation';
    return 'Visit Scheduled';
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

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
      } else {
        toast({
          title: "Request Received",
          description: "Your interest has been logged. Our expert will contact you shortly.",
        });
        onOpenChange(false);
      }
    }, 1500);
  };

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isStepValid = useMemo(() => {
    if (actionType !== 'visit') return !!(formData.name && formData.mobile && formData.mandatoryConsent);
    
    if (step === 1) return !!(formData.tourType && formData.date && formData.timeSlot);
    if (step === 2) return !!(formData.name && formData.mobile && isEmailValid(formData.email) && formData.mandatoryConsent);
    return true;
  }, [step, formData, actionType]);

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) { setStep(1); setIsUnlocked(false); } }}>
      <DialogContent className="max-w-md sm:max-w-xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl max-h-[95vh] flex flex-col bg-white">
        
        {/* HEADER SECTION */}
        <div className="bg-slate-900 p-8 text-white text-center relative shrink-0">
           <DialogClose className="absolute right-6 top-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
              <X className="w-4 h-4" />
           </DialogClose>
           <DialogHeader>
              <div className="flex justify-center mb-4">
                 {actionType === 'visit' && step < 4 && (
                   <div className="flex gap-1">
                      {[1, 2, 3].map(i => (
                        <div key={i} className={cn("w-6 h-1 rounded-full transition-all", step >= i ? "bg-primary" : "bg-white/10")} />
                      ))}
                   </div>
                 )}
              </div>
              <DialogTitle className="text-2xl font-black tracking-tight uppercase leading-none">{getTitle()}</DialogTitle>
              <div className="mt-4 p-4 bg-white/5 rounded-2xl border border-white/10 text-left flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary shrink-0">
                   <Building2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                   <p className="text-xs font-black uppercase text-primary tracking-widest">{propertyId || 'PV-GLOBAL'}</p>
                   <p className="text-sm font-bold text-white truncate">{propertyName || 'Luxury Residential Hub'}</p>
                   <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> Borivali East, Mumbai</p>
                </div>
              </div>
           </DialogHeader>
        </div>

        <ScrollArea className="flex-1 bg-white">
          <div className="p-8">
            {/* 🟢 STANDARD FLOW (CALL/UNLOCK/INFO) */}
            {actionType !== 'visit' && step === 1 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                {(actionType === 'call' || actionType === 'unlock') && (
                  <div className="p-6 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 text-center space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Verified Contact Channel</p>
                    {isUnlocked ? (
                      <div className="space-y-4 animate-in fade-in zoom-in-95">
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">+91 98214 77214</p>
                        <div className="flex gap-3 justify-center">
                           <a href="tel:+919821477214" className="flex-1">
                             <Button className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold gap-2">
                                <Phone className="w-4 h-4" /> Click to Call
                             </Button>
                           </a>
                           <a href={WHATSAPP_URL} target="_blank" className="flex-1">
                            <Button variant="outline" className="w-full h-11 rounded-xl border-2 font-bold gap-2">
                              <MessageCircle className="w-4 h-4 text-emerald-600" /> WhatsApp
                            </Button>
                           </a>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-xl font-black text-slate-400 tracking-tighter">+91 XXXXX XXXXX</p>
                        <Button onClick={() => setIsUnlocked(true)} className="h-11 px-8 rounded-xl font-bold bg-slate-900">
                          Unlock Verified Number
                        </Button>
                      </div>
                    )}
                    <Separator />
                    <p className="text-[9px] font-bold text-slate-400 uppercase">Or request an immediate callback below</p>
                  </div>
                )}
                <form onSubmit={handleSubmit} id="standard-lead-form" className="space-y-6">
                   <div className="space-y-4">
                      <div className="space-y-2">
                         <Label className="text-[10px] font-black uppercase text-slate-400">Full Name</Label>
                         <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-12 rounded-xl bg-slate-50/50" required />
                      </div>
                      <div className="space-y-2">
                         <Label className="text-[10px] font-black uppercase text-slate-400">Mobile Number</Label>
                         <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">+91</span>
                            <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-12 rounded-xl bg-slate-50/50 pl-12" required />
                         </div>
                      </div>
                      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3 cursor-pointer" onClick={() => setFormData({...formData, mandatoryConsent: !formData.mandatoryConsent})}>
                         <Checkbox id="std-consent" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-1" />
                         <Label htmlFor="std-consent" className="text-[10px] font-bold leading-relaxed text-emerald-800 cursor-pointer">I agree to be contacted by an expert regarding the requested services.</Label>
                      </div>
                   </div>
                </form>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 1: CONFIGURATION */}
            {actionType === 'visit' && step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">A. Tour Type (Required)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'In-Person Visit', icon: MapPin },
                      { id: 'Virtual Tour', icon: Video }
                    ].map(type => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({...formData, tourType: type.id})}
                        className={cn(
                          "flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all gap-2",
                          formData.tourType === type.id ? "bg-primary/5 border-primary text-primary shadow-md" : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                        )}
                      >
                         <type.icon className="w-8 h-8" />
                         <span className="text-[10px] font-black uppercase">{type.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">B. Select Date (Required)</Label>
                      <div className="p-2 border rounded-2xl bg-slate-50">
                        <Calendar
                          mode="single"
                          selected={formData.date}
                          onSelect={(d) => d && setFormData({...formData, date: d})}
                          className="scale-90 origin-top"
                        />
                      </div>
                   </div>
                   <div className="space-y-6">
                      <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">C. Time Slot (Required)</Label>
                        <Select value={formData.timeSlot} onValueChange={(v) => setFormData({...formData, timeSlot: v})}>
                          <SelectTrigger className="h-12 rounded-xl border-slate-100 bg-slate-50/50 font-bold">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-2xl">
                             <SelectItem value="Morning (9AM-12PM)">Morning (9AM-12PM)</SelectItem>
                             <SelectItem value="Afternoon (12PM-4PM)">Afternoon (12PM-4PM)</SelectItem>
                             <SelectItem value="Evening (4PM-7PM)">Evening (4PM-7PM)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">D. Visitors (Optional)</Label>
                        <div className="relative">
                           <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                           <Input 
                             type="number" 
                             min="1" 
                             value={formData.visitors} 
                             onChange={(e) => setFormData({...formData, visitors: e.target.value})}
                             className="h-12 rounded-xl pl-12 bg-slate-50/50 font-bold" 
                           />
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 2: IDENTITY & MESSAGE */}
            {actionType === 'visit' && step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2 flex items-center gap-2">
                       <User className="w-4 h-4" /> Identity & Contact details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase text-slate-400">Full Name (Mandatory)</Label>
                          <Input 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="h-12 rounded-xl border-slate-100 bg-slate-50/50 font-bold" 
                          />
                       </div>
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase text-slate-400">Mobile Number (Mandatory)</Label>
                          <div className="relative">
                             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-300">+91</span>
                             <Input 
                               value={formData.mobile} 
                               onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                               className="h-12 rounded-xl pl-12 border-slate-100 bg-slate-50/50 font-bold" 
                             />
                          </div>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400">Email ID (Mandatory)</Label>
                       <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                          <Input 
                            type="email"
                            value={formData.email} 
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className={cn(
                              "h-12 rounded-xl pl-12 border-slate-100 bg-slate-50/50 font-bold",
                              !isEmailValid(formData.email) && formData.email !== '' && "border-rose-300 bg-rose-50/30"
                            )}
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400">Message / Requirement (Optional)</Label>
                       <Textarea 
                         placeholder="e.g. “Will visit with family”, “Need parking details”" 
                         className="rounded-xl min-h-[100px] border-slate-100 bg-slate-50/50 text-sm font-medium"
                         value={formData.comment}
                         onChange={(e) => setFormData({...formData, comment: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2 flex items-center gap-2">
                       <ShieldCheck className="w-4 h-4" /> Compliance & Preferences
                    </h4>
                    
                    {/* Allow Direct Contact Toggle */}
                    <div className="p-5 bg-slate-900 text-white rounded-3xl flex items-center justify-between shadow-xl ring-1 ring-white/10">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                             <Phone className="w-5 h-5" />
                          </div>
                          <div>
                             <p className="text-[11px] font-black uppercase tracking-tight leading-none mb-1">Allow Direct Contact</p>
                             <p className="text-[9px] text-slate-400 font-medium">Owner can call me directly for coordination</p>
                          </div>
                       </div>
                       <Switch 
                         checked={formData.allowDirectContact} 
                         onCheckedChange={(c) => setFormData({...formData, allowDirectContact: c})} 
                       />
                    </div>

                    <div className="space-y-4">
                       <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 group cursor-pointer" onClick={() => setFormData({...formData, mandatoryConsent: !formData.mandatoryConsent})}>
                          <Checkbox id="mandatory" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-1" />
                          <Label htmlFor="mandatory" className="text-xs font-bold leading-relaxed text-emerald-800 cursor-pointer">
                             I agree to share my contact details with the property owner/agent for scheduling this visit. <span className="text-red-500">*</span>
                          </Label>
                       </div>

                       <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100 group cursor-pointer" onClick={() => setFormData({...formData, contactConsent: !formData.contactConsent})}>
                          <Checkbox id="secondary" checked={formData.contactConsent} onCheckedChange={(c) => setFormData({...formData, contactConsent: !!c})} className="mt-1" />
                          <Label htmlFor="secondary" className="text-[11px] font-medium leading-relaxed text-slate-500 cursor-pointer">
                             I agree to be contacted via call/SMS/WhatsApp regarding this property.
                          </Label>
                       </div>

                       <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100 group cursor-pointer" onClick={() => setFormData({...formData, marketingConsent: !formData.marketingConsent})}>
                          <Checkbox id="marketing" checked={formData.marketingConsent} onCheckedChange={(c) => setFormData({...formData, marketingConsent: !!c})} className="mt-1" />
                          <Label htmlFor="marketing" className="text-[11px] font-medium leading-relaxed text-slate-400 cursor-pointer">
                             I agree to receive updates on similar properties.
                          </Label>
                       </div>
                    </div>
                 </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 3: FINAL CONFIRMATION */}
            {actionType === 'visit' && step === 3 && (
              <div className="space-y-8 animate-in zoom-in-95 duration-500">
                 <div className="text-center space-y-2">
                    <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] uppercase px-4 py-1">Review Booking Architecture</Badge>
                    <h4 className="text-3xl font-black text-slate-900 tracking-tight">One Final Check</h4>
                 </div>

                 <Card className="border-none shadow-2xl rounded-[3rem] bg-slate-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10"><ShieldCheck className="w-32 h-32 text-primary" /></div>
                    <div className="p-10 space-y-8 relative z-10">
                       <div className="grid grid-cols-2 gap-10 py-8 border-y border-white/5">
                          <div className="space-y-1.5">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-tighter flex items-center gap-1.5">
                                <CalendarIcon className="w-3 h-3" /> Scheduled Date
                             </p>
                             <p className="text-lg font-black text-white">{formData.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          </div>
                          <div className="space-y-1.5">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-tighter flex items-center gap-1.5">
                                <Clock className="w-3 h-3" /> Time Slot
                             </p>
                             <p className="text-lg font-black text-white">{formData.timeSlot.split(' ')[0]}</p>
                          </div>
                          <div className="space-y-1.5">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-tighter flex items-center gap-1.5">
                                <Layers className="w-3 h-3" /> Tour Architecture
                             </p>
                             <p className="text-lg font-black text-primary">{formData.tourType}</p>
                          </div>
                          <div className="space-y-1.5">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-tighter flex items-center gap-1.5">
                                <Users className="w-3 h-3" /> Visitors
                             </p>
                             <p className="text-lg font-black text-white">{formData.visitors} Person(s)</p>
                          </div>
                       </div>

                       <div className="space-y-4">
                          <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                             <span className="text-[9px] font-black text-slate-500 uppercase">Registered Mobile</span>
                             <span className="font-bold text-white">+91 {formData.mobile}</span>
                          </div>
                          <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                             <span className="text-[9px] font-black text-slate-500 uppercase">Contact Email</span>
                             <span className="font-bold text-white truncate max-w-[200px]">{formData.email}</span>
                          </div>
                       </div>

                       <div className="flex items-center gap-3 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                          <Info className="w-5 h-5 text-emerald-500 shrink-0" />
                          <p className="text-[10px] text-emerald-100 font-medium leading-relaxed italic">
                             * Verification successful. Our platform protocol ensures only verified owners will receive these credentials.
                          </p>
                       </div>
                    </div>
                 </Card>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 4: SUCCESS */}
            {actionType === 'visit' && step === 4 && (
              <div className="p-12 text-center space-y-10 animate-in zoom-in-95 duration-700 py-16">
                 <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-inner border-4 border-white shadow-emerald-100/50">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600" />
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-4xl font-black text-slate-900 leading-tight uppercase tracking-tighter">Visit Scheduled!</h3>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-sm mx-auto">
                       Your tour request has been submitted. Our expert will contact you shortly.
                    </p>
                 </div>
                 
                 <div className="p-8 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 text-left space-y-6">
                    <div className="flex items-center justify-between">
                       <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Procedural Roadmap</p>
                       <Badge className="bg-emerald-500 text-white border-none text-[8px] font-black uppercase px-2">Active</Badge>
                    </div>
                    <div className="space-y-4">
                       <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-lg bg-primary text-white flex items-center justify-center font-black text-[10px] shrink-0">1</div>
                          <p className="text-sm font-bold text-slate-700 leading-tight">Owner will review your profile and contact you for final slot confirmation.</p>
                       </div>
                       <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-lg bg-slate-200 text-slate-400 flex items-center justify-center font-black text-[10px] shrink-0">2</div>
                          <p className="text-sm font-bold text-slate-400 leading-tight">Meeting confirmed once owner updates status in the CRM ledger.</p>
                       </div>
                    </div>
                 </div>

                 <Button className="w-full h-16 rounded-[2rem] font-black text-xl gap-2 shadow-2xl shadow-primary/20" onClick={() => { if(onSuccess) onSuccess(); onOpenChange(false); }}>
                    Back to Dashboard <ArrowRight className="w-6 h-6" />
                  </Button>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 STICKY FOOTER ACTION BAR */}
        {step < 4 && (
          <div className="p-8 bg-slate-50 border-t shrink-0 flex flex-col gap-6">
             {/* Secondary Instant Connect (Optional but Powerful) */}
             {step === 1 && (
               <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1 h-12 rounded-xl border-2 font-bold text-xs gap-2 text-primary border-primary/10 bg-primary/5 hover:bg-primary/10"
                    onClick={() => toast({ title: "Connecting Call", description: "Dialing verified expert..." })}
                  >
                     <Phone className="w-4 h-4" /> Call Now
                  </Button>
                  <a href={WHATSAPP_URL} target="_blank" className="flex-1">
                    <Button 
                      variant="outline" 
                      className="w-full h-12 rounded-xl border-2 font-bold text-xs gap-2 text-emerald-600 border-emerald-100 bg-emerald-50 hover:bg-emerald-100"
                    >
                      <MessageCircle className="w-4 h-4" /> Chat Now
                    </Button>
                  </a>
               </div>
             )}

             <div className="flex gap-4">
                {step > 1 && actionType === 'visit' && (
                  <Button variant="outline" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs tracking-widest border-2" onClick={handleBack}>
                     Back
                  </Button>
                )}
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isStepValid} 
                  className={cn(
                    "h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/30 transition-all hover:scale-[1.01]",
                    (step > 1 || actionType !== 'visit') ? "flex-[2]" : "w-full"
                  )}
                >
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Vetting Profile...</>
                    ) : actionType === 'visit' && step < 3 ? (
                      <>Continue to Details <ChevronRight className="w-4 h-4 ml-1" /></>
                    ) : actionType === 'visit' && step === 3 ? (
                      <>Confirm Tour Request <Sparkles className="w-4 h-4 ml-2 text-accent" /></>
                    ) : (
                      <>Log Interaction <Sparkles className="w-4 h-4 ml-2 text-accent" /></>
                    )}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
