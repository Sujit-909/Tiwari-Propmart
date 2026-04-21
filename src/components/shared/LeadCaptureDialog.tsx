"use client";

import { useState } from 'react';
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
  X
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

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
  const [step, setStep] = useState<'form' | 'success'>('form');

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    intent: 'Site Visit',
    preferredTime: 'Morning',
    comment: '',
    whatsappOptIn: true,
    consent: false
  });

  const getTitle = () => {
    switch(actionType) {
      case 'visit': return 'Schedule Property Tour';
      case 'call': return 'Connect with Expert';
      case 'unlock': return 'Unlock Contact Details';
      default: return 'Request Information';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      toast({ variant: "destructive", title: "Consent Required", description: "Please agree to be contacted to proceed." });
      return;
    }

    setIsSubmitting(true);
    // Simulate lead capture API
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
      toast({
        title: "Request Received",
        description: "Your interest has been logged. An expert will reach out shortly.",
      });
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setStep('form'); }}>
      <DialogContent className="max-w-md sm:max-w-lg rounded-[2.5rem] p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col">
        {step === 'form' ? (
          <>
            <div className="bg-slate-900 p-8 text-white text-center relative shrink-0">
               <DialogClose className="absolute right-6 top-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10">
                  <X className="w-4 h-4" />
               </DialogClose>
               <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Bot className="w-20 h-20 text-primary" />
               </div>
               <DialogHeader>
                  <DialogTitle className="text-2xl font-black tracking-tight">{getTitle()}</DialogTitle>
                  <DialogDescription className="text-slate-400 text-sm mt-1">
                    {propertyName ? `Interested in ${propertyName}` : 'Share your details to connect with a verified expert.'}
                  </DialogDescription>
               </DialogHeader>
            </div>
            
            <ScrollArea className="flex-1">
              <form onSubmit={handleSubmit} id="lead-form" className="p-8 space-y-6">
                 <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                          <User className="w-3 h-3 text-primary" /> Full Name
                       </Label>
                       <Input 
                         placeholder="Enter your name" 
                         required 
                         className="h-12 rounded-xl border-slate-100 bg-slate-50/50" 
                         value={formData.name}
                         onChange={(e) => setFormData({...formData, name: e.target.value})}
                       />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                          <Phone className="w-3 h-3 text-primary" /> Mobile Number (Mandatory)
                       </Label>
                       <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">+91</span>
                          <Input 
                            placeholder="XXXXX XXXXX" 
                            required 
                            className="h-12 rounded-xl border-slate-100 bg-slate-50/50 pl-12" 
                            value={formData.mobile}
                            onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                          />
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Primary Interest</Label>
                       <Select defaultValue={formData.intent} onValueChange={(v) => setFormData({...formData, intent: v})}>
                          <SelectTrigger className="h-12 rounded-xl border-slate-100 bg-slate-50/50">
                             <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-2xl">
                             <SelectItem value="Site Visit">Site Visit</SelectItem>
                             <SelectItem value="Price Discussion">Price Discussion</SelectItem>
                             <SelectItem value="Loan Assistance">Loan Assistance</SelectItem>
                             <SelectItem value="Just Exploring">Just Exploring</SelectItem>
                          </SelectContent>
                       </Select>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Best Time to Call</Label>
                       <Select defaultValue={formData.preferredTime} onValueChange={(v) => setFormData({...formData, preferredTime: v})}>
                          <SelectTrigger className="h-12 rounded-xl border-slate-100 bg-slate-50/50">
                             <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-2xl">
                             <SelectItem value="Morning">Morning</SelectItem>
                             <SelectItem value="Afternoon">Afternoon</SelectItem>
                             <SelectItem value="Evening">Evening</SelectItem>
                          </SelectContent>
                       </Select>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Specific Requirements (Optional)</Label>
                    <Textarea 
                      placeholder="e.g. Budget constraints, specific floor, etc..." 
                      className="rounded-xl border-slate-100 bg-slate-50/50 min-h-[80px]" 
                      value={formData.comment}
                      onChange={(e) => setFormData({...formData, comment: e.target.value})}
                    />
                 </div>

                 <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <Checkbox 
                        id="lc-whatsapp" 
                        checked={formData.whatsappOptIn} 
                        onCheckedChange={(c) => setFormData({...formData, whatsappOptIn: !!c})}
                        className="w-5 h-5 rounded-md"
                      />
                      <Label htmlFor="lc-whatsapp" className="text-[11px] font-bold text-emerald-700 cursor-pointer flex items-center gap-2">
                         <MessageCircle className="w-3.5 h-3.5" /> Get updates on WhatsApp
                      </Label>
                    </div>
                    
                    <div className="flex items-start space-x-3 px-1">
                      <Checkbox 
                        id="lc-consent" 
                        checked={formData.consent} 
                        onCheckedChange={(c) => setFormData({...formData, consent: !!c})}
                        className="mt-1"
                      />
                      <Label htmlFor="lc-consent" className="text-[10px] leading-relaxed text-slate-500 font-medium cursor-pointer">
                         I agree to be contacted by verified experts regarding my property interest. My details are <span className="text-primary font-bold">सुरक्षित (safe)</span>.
                      </Label>
                    </div>
                 </div>
              </form>
            </ScrollArea>

            <div className="p-8 bg-slate-50 border-t shrink-0">
               <Button type="submit" form="lead-form" disabled={isSubmitting} className="w-full h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/30 transition-all hover:scale-[1.01]">
                  {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Creating Connection...</> : <><Sparkles className="w-4 h-4 mr-2 text-accent" /> Continue & Connect</>}
               </Button>

               <div className="flex items-center justify-center gap-4 pt-4">
                  <Badge variant="outline" className="border-none text-[8px] font-black uppercase text-slate-400 tracking-tighter">
                     <ShieldCheck className="w-2.5 h-2.5 mr-1" /> Verified Platform
                  </Badge>
                  <DialogClose className="text-[10px] font-black uppercase text-slate-400 hover:text-slate-600 transition-colors">Continue as Guest</DialogClose>
               </div>
            </div>
          </>
        ) : (
          <div className="p-12 text-center space-y-8 animate-in zoom-in-95 duration-500 py-16">
             <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
             </div>
             <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-900 leading-tight">Request Sent!</h3>
                <p className="text-slate-500 font-medium text-lg leading-relaxed">
                   Our expert will contact you shortly to {actionType === 'visit' ? 'schedule your tour' : 'provide more information'}.
                </p>
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Lead Status</p>
                <div className="flex items-center justify-between">
                   <Badge className="bg-emerald-500 text-white border-none uppercase font-black text-[9px] px-3">Live Connection</Badge>
                   <span className="text-[10px] font-bold text-slate-900">ID: PNX-L-98214</span>
                </div>
             </div>
             <Button className="w-full h-14 rounded-2xl font-black text-lg gap-2" onClick={() => { if(onSuccess) onSuccess(); onOpenChange(false); }}>
                Done <ArrowRight className="w-5 h-5" />
              </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
