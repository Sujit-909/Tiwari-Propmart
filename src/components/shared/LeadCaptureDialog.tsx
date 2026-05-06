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
  MapPin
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
    name: 'Rahul Sharma', // Pre-filled from profile
    mobile: '98214 77214', // Pre-filled from profile
    email: 'rahul.s@example.com', // Pre-filled from profile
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
    if (step === 2) return 'Contact & Consent';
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
    // Simulate lead capture API
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4); // Success state for visit
      if (actionType !== 'visit') {
        toast({
          title: "Request Received",
          description: "Your interest has been logged. An expert will reach out shortly.",
        });
      }
    }, 1500);
  };

  const isVisitStepValid = useMemo(() => {
    if (step === 1) return !!(formData.tourType && formData.date && formData.timeSlot);
    if (step === 2) return !!(formData.name && formData.mobile && formData.email && formData.mandatoryConsent);
    return true;
  }, [step, formData]);

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) { setStep(1); setIsUnlocked(false); } }}>
      <DialogContent className="max-w-md sm:max-w-xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl max-h-[95vh] flex flex-col bg-white">
        
        {/* HEADER SECTION */}
        <div className="bg-slate-900 p-8 text-white text-center relative shrink-0">
           <DialogClose className="absolute right-6 top-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
              <X className="w-4 h-4" />
           </DialogClose>
           <div className="absolute top-0 right-0 p-6 opacity-10">
              <Bot className="w-20 h-20 text-primary" />
           </div>
           <DialogHeader>
              <div className="flex justify-center mb-2">
                 {actionType === 'visit' && step < 4 && (
                   <div className="flex gap-1">
                      {[1, 2, 3].map(i => (
                        <div key={i} className={cn("w-6 h-1 rounded-full transition-all", step >= i ? "bg-primary" : "bg-white/10")} />
                      ))}
                   </div>
                 )}
              </div>
              <DialogTitle className="text-2xl font-black tracking-tight uppercase">{getTitle()}</DialogTitle>
              <DialogDescription className="text-slate-400 text-sm mt-1">
                {propertyName ? propertyName : 'PropNavX Intelligence Portal'}
              </DialogDescription>
           </DialogHeader>
        </div>

        <ScrollArea className="flex-1 bg-white">
          <div className="p-8">
            {/* 🟢 STANDARD FLOW (CALL/UNLOCK/INFO) */}
            {actionType !== 'visit' && step === 1 && (
              <div className="space-y-8">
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
                           <Button variant="outline" className="flex-1 h-11 rounded-xl border-2 font-bold gap-2">
                             <MessageCircle className="w-4 h-4 text-emerald-600" /> WhatsApp
                           </Button>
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
                         <Input defaultValue="Rahul Sharma" className="h-12 rounded-xl bg-slate-50/50" />
                      </div>
                      <div className="space-y-2">
                         <Label className="text-[10px] font-black uppercase text-slate-400">Mobile Number</Label>
                         <Input defaultValue="+91 98214 77214" className="h-12 rounded-xl bg-slate-50/50" />
                      </div>
                      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3">
                         <Checkbox id="std-consent" required className="mt-1" />
                         <Label htmlFor="std-consent" className="text-[10px] font-medium leading-relaxed text-slate-600">I agree to be contacted by an advisor regarding this property.</Label>
                      </div>
                   </div>
                </form>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 1: ESSENTIAL INPUTS */}
            {actionType === 'visit' && step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">A. Select Tour Type (Required)</Label>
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
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">B. Select Date</Label>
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
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">C. Time Slot</Label>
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
                             className="h-12 rounded-xl pl-12 bg-slate-50/50" 
                           />
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 2: CONTACT & CONSENT */}
            {actionType === 'visit' && step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2 flex items-center gap-2">
                       <User className="w-4 h-4" /> Identity & Connect Profile
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase text-slate-400">Full Name</Label>
                          <Input 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="h-12 rounded-xl border-slate-100 bg-slate-50/50 font-bold" 
                          />
                       </div>
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase text-slate-400">Mobile Number</Label>
                          <div className="relative">
                             <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                             <Input 
                               value={formData.mobile} 
                               onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                               className="h-12 rounded-xl pl-12 border-slate-100 bg-slate-50/50 font-bold" 
                             />
                          </div>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400">Email ID</Label>
                       <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                          <Input 
                            type="email"
                            value={formData.email} 
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="h-12 rounded-xl pl-12 border-slate-100 bg-slate-50/50 font-bold" 
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400">Message / Notes (Optional)</Label>
                       <Textarea 
                         placeholder="e.g. Will visit with family, Need parking details..." 
                         className="rounded-xl min-h-[100px] border-slate-100 bg-slate-50/50"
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
                    <div className="p-4 bg-slate-900 text-white rounded-2xl flex items-center justify-between shadow-xl">
                       <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-primary" />
                          <div>
                             <p className="text-xs font-black uppercase tracking-tight leading-none mb-1">Allow Direct Contact</p>
                             <p className="text-[9px] text-slate-400 font-medium">Allow owner to call me directly</p>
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
                    <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] uppercase px-4 py-1">Review Booking Details</Badge>
                    <h4 className="text-3xl font-black text-slate-900 tracking-tight">Final Check</h4>
                 </div>

                 <Card className="border-none shadow-2xl rounded-[3rem] bg-slate-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10"><ShieldCheck className="w-32 h-32 text-primary" /></div>
                    <div className="p-10 space-y-8 relative z-10">
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase text-primary tracking-widest">Asset Details</p>
                          <h5 className="text-2xl font-black">{propertyName || 'Luxury Property'}</h5>
                          <p className="text-xs text-slate-400 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Borivali East, Mumbai</p>
                       </div>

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
                                <Mail className="w-3 h-3" /> Contact ID
                             </p>
                             <p className="text-xs font-black text-white truncate">{formData.email}</p>
                          </div>
                       </div>

                       <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                          <Info className="w-5 h-5 text-primary shrink-0" />
                          <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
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
                       Your {formData.tourType.toLowerCase()} has been registered with the owner.
                    </p>
                 </div>
                 
                 <div className="p-8 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 text-left space-y-6">
                    <div className="flex items-center justify-between">
                       <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Next Steps Roadmap</p>
                       <Badge className="bg-emerald-500 text-white border-none text-[8px] font-black uppercase px-2">Active</Badge>
                    </div>
                    <div className="space-y-4">
                       <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-lg bg-primary text-white flex items-center justify-center font-black text-[10px] shrink-0">1</div>
                          <p className="text-sm font-bold text-slate-700 leading-tight">Owner/Agent will review and contact you shortly for confirmation.</p>
                       </div>
                       <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-lg bg-slate-200 text-slate-400 flex items-center justify-center font-black text-[10px] shrink-0">2</div>
                          <p className="text-sm font-bold text-slate-400 leading-tight">Visit details will be added to your <span className="underline decoration-primary/30">Dashboard</span>.</p>
                       </div>
                    </div>
                 </div>

                 <Button className="w-full h-16 rounded-[2rem] font-black text-xl gap-2 shadow-2xl shadow-primary/20" onClick={() => { if(onSuccess) onSuccess(); onOpenChange(false); }}>
                    Continue to Dashboard <ArrowRight className="w-6 h-6" />
                  </Button>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 STICKY FOOTER ACTION BAR */}
        {step < 4 && (
          <div className="p-8 bg-slate-50 border-t shrink-0 flex gap-4">
             {step > 1 && actionType === 'visit' && (
               <Button variant="outline" className="flex-1 h-14 rounded-2xl font-black uppercase text-xs tracking-widest border-2" onClick={handleBack}>
                  Back
               </Button>
             )}
             <Button 
               onClick={handleSubmit} 
               disabled={isSubmitting || (actionType === 'visit' && !isVisitStepValid)} 
               className={cn(
                 "h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/30 transition-all hover:scale-[1.01]",
                 (step > 1 || actionType !== 'visit') ? "flex-[2]" : "w-full"
               )}
             >
                {isSubmitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Vetting Profile...</>
                ) : actionType === 'visit' && step < 3 ? (
                  <>Continue <ChevronRight className="w-4 h-4 ml-1" /></>
                ) : actionType === 'visit' && step === 3 ? (
                  <>Confirm Visit <Sparkles className="w-4 h-4 ml-2 text-accent" /></>
                ) : (
                  <>Log Interaction <Sparkles className="w-4 h-4 ml-2 text-accent" /></>
                )}
             </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
