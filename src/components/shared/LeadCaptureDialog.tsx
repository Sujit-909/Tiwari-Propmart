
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
  Building2,
  Heart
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
  });

  const getTitle = () => {
    if (actionType !== 'visit') {
      switch(actionType) {
        case 'call': return 'Connect with Expert';
        case 'unlock': return 'Unlock Contact Details';
        default: return 'Request Information';
      }
    }
    if (step === 1) return 'Schedule Your Visit';
    if (step === 2) return 'Identity & Contact';
    if (step === 3) return 'Vetting & Consent';
    return 'Visit Scheduled';
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isStepValid = useMemo(() => {
    if (actionType !== 'visit') return !!(formData.name && formData.mobile && formData.mandatoryConsent);
    
    if (step === 1) return !!(formData.tourType && formData.date && formData.timeSlot);
    if (step === 2) return !!(formData.name && formData.mobile && isEmailValid(formData.email));
    if (step === 3) return formData.mandatoryConsent;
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
        <div className="bg-slate-900 p-10 text-white relative shrink-0">
           <DialogClose className="absolute right-6 top-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 group">
              <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
           </DialogClose>
           
           <DialogHeader className="text-left space-y-6">
              <div className="flex items-center gap-4">
                 <div className="w-16 h-16 rounded-[1.5rem] bg-primary/20 flex items-center justify-center text-primary shadow-inner border border-white/10 shrink-0">
                    <Building2 className="w-8 h-8" />
                 </div>
                 <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                       <Badge className="bg-primary/20 text-primary border-none font-black text-[9px] uppercase px-3 py-1">ID: {propertyId || 'PV-98214'}</Badge>
                       <Badge variant="outline" className="text-emerald-400 border-emerald-400/20 text-[9px] font-black uppercase px-2 py-0.5">Verified</Badge>
                    </div>
                    <h3 className="text-2xl font-black tracking-tight text-white truncate">{propertyName || 'Luxury Residential Hub'}</h3>
                    <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5 uppercase tracking-widest"><MapPin className="w-3.5 h-3.5 text-primary" /> Borivali East, Mumbai</p>
                 </div>
              </div>

              <div className="flex items-center justify-between">
                 <DialogTitle className="text-xl font-black uppercase tracking-widest text-primary">{getTitle()}</DialogTitle>
                 {actionType === 'visit' && step < 4 && (
                   <div className="flex gap-1.5">
                      {[1, 2, 3].map(i => (
                        <div key={i} className={cn("h-1 rounded-full transition-all duration-500", step === i ? "w-8 bg-primary" : "w-4 bg-white/10")} />
                      ))}
                   </div>
                 )}
              </div>
           </DialogHeader>
        </div>

        <ScrollArea className="flex-1 bg-white overscroll-contain">
          <div className="p-10 space-y-10">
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
                      <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 text-base font-bold px-6" required />
                   </div>
                   <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Mobile Number (OTP Vetted)</Label>
                      <div className="relative">
                         <span className="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400">+91</span>
                         <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 pl-16 pr-6 text-base font-bold" required />
                      </div>
                   </div>
                   <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 flex items-start gap-4 cursor-pointer group" onClick={() => setFormData({...formData, mandatoryConsent: !formData.mandatoryConsent})}>
                      <Checkbox id="std-consent" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-1" />
                      <Label htmlFor="std-consent" className="text-xs font-bold leading-relaxed text-emerald-800 cursor-pointer">
                         I agree to be contacted by an expert regarding the requested real estate services. <span className="text-rose-500">*</span>
                      </Label>
                   </div>
                </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 1: SCHEDULE CONFIG */}
            {actionType === 'visit' && step === 1 && (
              <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">A. Select Tour Architecture</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'In-Person Visit', icon: MapPin, desc: 'Physical Site Audit' },
                      { id: 'Virtual Tour', icon: Video, desc: 'Remote HD Link' }
                    ].map(type => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({...formData, tourType: type.id})}
                        className={cn(
                          "flex flex-col items-center justify-center p-8 rounded-[2.5rem] border-2 transition-all gap-3 text-center",
                          formData.tourType === type.id 
                            ? "bg-primary/5 border-primary text-primary shadow-xl scale-[1.02]" 
                            : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50 hover:border-slate-200"
                        )}
                      >
                         <type.icon className="w-10 h-10" />
                         <div className="space-y-0.5">
                            <p className="text-[11px] font-black uppercase tracking-tight">{type.id}</p>
                            <p className="text-[9px] font-bold opacity-60 uppercase">{type.desc}</p>
                         </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">B. Coordinate Timeline</Label>
                   <div className="p-6 border rounded-[2.5rem] bg-slate-50/50 flex flex-col items-center">
                      <Calendar
                        mode="single"
                        selected={formData.date}
                        onSelect={(d) => d && setFormData({...formData, date: d})}
                        className="rounded-xl"
                      />
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">C. Prefered Time Slot</Label>
                        <Select value={formData.timeSlot} onValueChange={(v) => setFormData({...formData, timeSlot: v})}>
                          <SelectTrigger className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 font-black text-xs uppercase tracking-wider">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl border-none shadow-3xl">
                             <SelectItem value="Morning (9AM-12PM)">Morning (9AM-12PM)</SelectItem>
                             <SelectItem value="Afternoon (12PM-4PM)">Afternoon (12PM-4PM)</SelectItem>
                             <SelectItem value="Evening (4PM-7PM)">Evening (4PM-7PM)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">D. Visitor Count</Label>
                        <div className="relative">
                           <Users className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                           <Input 
                             type="number" 
                             min="1" 
                             value={formData.visitors} 
                             onChange={(e) => setFormData({...formData, visitors: e.target.value})}
                             className="h-14 rounded-2xl pl-14 bg-slate-50/50 font-black text-base" 
                           />
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 2: IDENTITY */}
            {actionType === 'visit' && step === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                 <div className="p-8 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/20 flex gap-6 items-center">
                    <Bot className="w-12 h-12 text-primary shrink-0 opacity-40" />
                    <p className="text-xs font-bold text-slate-600 leading-relaxed uppercase tracking-tight">
                       We've pre-filled your verified credentials. Please review for final accuracy before the owner audits your request.
                    </p>
                 </div>

                 <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Full Legal Name</Label>
                          <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 font-black text-base px-6" />
                       </div>
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Mobile (OTP Vetted)</Label>
                          <div className="relative">
                             <span className="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-300">+91</span>
                             <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-14 rounded-2xl bg-slate-50/50 pl-16 font-black text-base" />
                          </div>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Email Address (Format Validated)</Label>
                       <div className="relative">
                          <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                          <Input 
                            type="email"
                            value={formData.email} 
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className={cn(
                              "h-14 rounded-2xl bg-slate-50/50 pl-16 font-black text-base",
                              !isEmailValid(formData.email) && formData.email !== '' && "border-rose-300 ring-2 ring-rose-50"
                            )}
                          />
                       </div>
                    </div>
                    <div className="space-y-2 pt-4">
                       <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Optional Message / Requirement</Label>
                       <Textarea 
                         placeholder="e.g. “Visiting with family”, “Need parking access info”" 
                         className="rounded-[2rem] min-h-[120px] p-6 bg-slate-50/50 text-sm font-medium border-slate-100"
                         value={formData.comment}
                         onChange={(e) => setFormData({...formData, comment: e.target.value})}
                       />
                    </div>
                 </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 3: VETTING & CONSENT */}
            {actionType === 'visit' && step === 3 && (
              <div className="space-y-10 animate-in zoom-in-95 duration-500">
                 <Card className="border-none shadow-2xl rounded-[3rem] bg-slate-900 text-white overflow-hidden ring-1 ring-white/10 relative">
                    <div className="absolute top-0 right-0 p-10 opacity-10"><ShieldCheck className="w-40 h-40 text-primary" /></div>
                    <div className="p-10 space-y-8 relative z-10">
                       <p className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">Pre-Submission Summary</p>
                       <div className="grid grid-cols-2 gap-10">
                          <div className="space-y-1">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Visit Date</p>
                             <p className="text-xl font-black text-white">{formData.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Time Window</p>
                             <p className="text-xl font-black text-white">{formData.timeSlot.split(' ')[0]}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Architecture</p>
                             <p className="text-xl font-black text-primary">{formData.tourType}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Credential</p>
                             <p className="text-xl font-black text-white">+91 {formData.mobile}</p>
                          </div>
                       </div>
                       <Separator className="bg-white/10" />
                       <div className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10">
                          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500"><CheckCircle2 className="w-6 h-6" /></div>
                          <p className="text-[10px] font-black text-slate-400 uppercase leading-relaxed">Verification protocol active: Identity & intent vetting successfully completed.</p>
                       </div>
                    </div>
                 </Card>

                 <div className="space-y-6">
                    <div className="p-6 bg-slate-900 text-white rounded-3xl flex items-center justify-between shadow-2xl ring-1 ring-white/10">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary"><Phone className="w-6 h-6" /></div>
                          <div>
                             <p className="text-[11px] font-black uppercase tracking-tight mb-1">Allow Direct Contact</p>
                             <p className="text-[9px] text-slate-400 font-medium">Owner can call me directly to finalize slot</p>
                          </div>
                       </div>
                       <Switch checked={formData.allowDirectContact} onCheckedChange={(c) => setFormData({...formData, allowDirectContact: c})} />
                    </div>

                    <div className="space-y-4">
                       <div className="flex items-start gap-4 p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 cursor-pointer group" onClick={() => setFormData({...formData, mandatoryConsent: !formData.mandatoryConsent})}>
                          <Checkbox id="final-consent" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-1" />
                          <Label htmlFor="final-consent" className="text-sm font-bold leading-relaxed text-emerald-900 cursor-pointer">
                             I agree to share my contact details with the property owner/agent for scheduling this visit. <span className="text-rose-500 font-black">*</span>
                          </Label>
                       </div>
                       <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed px-8">
                          * By submitting, you agree to our platform engagement terms and zero-spam policy.
                       </p>
                    </div>
                 </div>
              </div>
            )}

            {/* 🔵 TOUR FLOW - STEP 4: SUCCESS */}
            {actionType === 'visit' && step === 4 && (
              <div className="py-20 text-center space-y-10 animate-in zoom-in-95 duration-700">
                 <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-2xl border-4 border-white shadow-emerald-100/50">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600" />
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-4xl font-black text-slate-900 leading-tight tracking-tighter uppercase">Visit Scheduled Successfully!</h3>
                    <p className="text-slate-500 font-medium text-xl leading-relaxed max-w-sm mx-auto italic font-light">
                       "Your request has been logged in the property's digital ledger."
                    </p>
                 </div>
                 
                 <div className="p-10 bg-slate-900 text-white rounded-[3.5rem] text-left space-y-8 relative overflow-hidden ring-1 ring-white/10 shadow-3xl">
                    <div className="absolute top-0 right-0 p-8 opacity-10"><Clock className="w-32 h-32 text-primary" /></div>
                    <p className="text-[11px] font-black uppercase text-primary tracking-[0.3em] relative z-10">Procedural Roadmap</p>
                    <div className="space-y-6 relative z-10">
                       <div className="flex gap-5 items-start group">
                          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center font-black text-xs shrink-0 group-hover:bg-primary group-hover:text-white transition-all">1</div>
                          <p className="text-base font-bold text-slate-300 group-hover:text-white transition-colors">Owner will audit your profile and reach out shortly to finalize the meeting details.</p>
                       </div>
                       <div className="flex gap-5 items-start group">
                          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center font-black text-xs shrink-0">2</div>
                          <p className="text-base font-bold text-slate-500">Track real-time status transitions in your platform Command Center.</p>
                       </div>
                    </div>
                 </div>

                 <Button className="w-full h-16 rounded-[2rem] font-black text-xl gap-3 shadow-3xl shadow-primary/20" onClick={() => onOpenChange(false)}>
                    Close Console <ChevronRight className="w-6 h-6" />
                 </Button>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 STICKY FOOTER: MULTI-STEP ACTIONS */}
        {step < 4 && (
          <div className="p-8 bg-slate-50 border-t shrink-0 flex flex-col gap-6 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
             {/* Alternate Channels - Only on initial steps */}
             {step === 1 && (
               <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-14 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest gap-2 text-primary border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all"
                    onClick={() => toast({ title: "Connecting Call", description: "Dialing verified expert hotline..." })}
                  >
                     <Phone className="w-4 h-4" /> Call Now
                  </Button>
                  <a href={WHATSAPP_URL} target="_blank" className="flex-1">
                    <Button 
                      variant="outline" 
                      className="w-full h-14 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest gap-2 text-emerald-600 border-emerald-100 bg-emerald-50 hover:bg-emerald-100 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 fill-emerald-600/10" /> Chat Now
                    </Button>
                  </a>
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
                      <><Loader2 className="w-5 h-5 animate-spin mr-3" /> Vetting Application...</>
                    ) : actionType === 'visit' && step < 3 ? (
                      <>Continue to Step {step + 1} <ChevronRight className="w-5 h-5 ml-1" /></>
                    ) : (
                      <>Finalize & Submit Request <Sparkles className="w-5 h-5 ml-3 text-accent" /></>
                    )}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
