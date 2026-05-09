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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  ShieldCheck, 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  Loader2,
  X,
  Video,
  Building2,
  MapPin,
  Check,
  CalendarDays,
  Users,
  MessageSquare,
  RotateCcw
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import Image from 'next/image';
import { format } from "date-fns";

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
  const [showSuccess, setShowSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: 'Rahul Sharma',
    mobile: '98214 77214',
    email: 'rahul.s@example.com',
    tourType: 'In-Person Visit',
    date: new Date(),
    timeSlot: '',
    visitors: '1',
    comment: '',
    mandatoryConsent: false,
  });

  const isFormValid = useMemo(() => {
    return !!(
      formData.name && 
      formData.mobile && 
      formData.email &&
      formData.tourType && 
      formData.timeSlot && 
      formData.date &&
      formData.mandatoryConsent
    );
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      onSuccess?.();
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      ...formData,
      tourType: 'In-Person Visit',
      timeSlot: '',
      visitors: '1',
      comment: '',
      mandatoryConsent: false
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setShowSuccess(false); }}>
      <DialogContent className="max-w-xl w-full p-0 overflow-hidden border-none shadow-3xl h-full sm:h-auto sm:max-h-[90vh] flex flex-col bg-white rounded-none sm:rounded-[3rem]">
        
        {/* 🔝 FIXED HEADER: PROPERTY CONTEXT (Target Height ~108px) */}
        <div className="bg-slate-900 px-8 py-6 text-white relative shrink-0 z-50 border-b border-white/5">
           <DialogClose className="absolute right-6 top-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
              <X className="w-5 h-5" />
           </DialogClose>
           
           <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl relative overflow-hidden shrink-0 border border-white/10 shadow-xl">
                 <Image src={`https://picsum.photos/seed/${propertyId || 'prop'}/200/200`} fill alt="Property" className="object-cover" />
              </div>
              <div className="min-w-0 pr-12">
                 <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-lg font-black tracking-tight text-white truncate uppercase">{propertyName || 'Luxury Residence'}</h3>
                    <Badge className="bg-primary/20 text-primary border-none text-[8px] font-black uppercase px-2">Verified</Badge>
                 </div>
                 <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1 uppercase tracking-widest"><MapPin className="w-3 h-3 text-primary" /> Borivali East, Mumbai • {propertyId || 'PV-102'}</p>
              </div>
           </div>
        </div>

        {/* 📊 SCROLLABLE CONTENT BODY (Padding 20px, Gap 20px) */}
        <div 
          className="flex-1 overflow-y-auto custom-modal-scrollbar bg-white overscroll-contain" 
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="p-5 sm:p-6 space-y-5 pb-28">
            {showSuccess ? (
              <div className="py-20 text-center space-y-6 animate-in zoom-in-95 duration-700 max-w-sm mx-auto">
                 <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-2xl border-4 border-white">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-3xl font-black text-slate-900 leading-tight uppercase tracking-tight">Visit Scheduled!</h3>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed italic">
                       "Your tour has been successfully scheduled. Our expert will contact you shortly."
                    </p>
                 </div>
                 <Button className="w-full h-14 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl" onClick={() => onOpenChange(false)}>
                    Close Console
                 </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 pr-4">
                {/* 1. SELECT TOUR TYPE (Card Height 88-96px) */}
                <div className="space-y-2">
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">SELECT TOUR TYPE</p>
                  <div className="flex gap-3">
                    {[
                      { id: 'In-Person Visit', icon: MapPin, label: 'In-Person' },
                      { id: 'Virtual Tour', icon: Video, label: 'Virtual' },
                      { id: 'Site Visit', icon: Building2, label: 'Site Visit' }
                    ].map(type => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({...formData, tourType: type.id})}
                        className={cn(
                          "flex-1 flex flex-col items-center justify-center gap-2 h-24 rounded-3xl border-2 transition-all",
                          formData.tourType === type.id ? "bg-primary/5 border-primary text-primary shadow-lg" : "bg-slate-50/50 border-slate-100 text-slate-400 hover:bg-slate-50"
                        )}
                      >
                        <type.icon className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. PREFERRED SLOT (2-Column Desktop) */}
                <div className="space-y-2">
                   <p className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">PREFERRED SLOT</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2 block">SELECT DATE</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full h-14 rounded-2xl border-slate-200 bg-white justify-start gap-3 px-4 text-xs font-bold shadow-sm">
                               <CalendarDays className="w-4 h-4 text-primary" />
                               {formData.date ? format(formData.date, "PPP") : "Select Date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 rounded-[2rem] border-none shadow-3xl z-[100]" align="start">
                             <Calendar mode="single" selected={formData.date} onSelect={(d) => d && setFormData({...formData, date: d})} initialFocus />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2 block">TIME WINDOW</Label>
                        <Select value={formData.timeSlot} onValueChange={(v) => setFormData({...formData, timeSlot: v})}>
                           <SelectTrigger className="h-14 rounded-2xl border-slate-200 bg-white text-xs font-bold shadow-sm px-4">
                              <div className="flex items-center gap-3"><Clock className="w-4 h-4 text-primary" /><SelectValue placeholder="Select Slot" /></div>
                           </SelectTrigger>
                           <SelectContent className="rounded-xl border-none shadow-2xl">
                              <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                              <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                              <SelectItem value="Evening">Evening (4 PM - 7 PM)</SelectItem>
                           </SelectContent>
                        </Select>
                      </div>
                   </div>
                </div>

                {/* 3. USER IDENTITY (2-Column Desktop) */}
                <div className="space-y-2 pt-2">
                   <p className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">USER IDENTITY</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2 block">FULL NAME</Label>
                        <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-14 text-xs font-bold rounded-2xl border-slate-200" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2 block">MOBILE NUMBER</Label>
                        <div className="relative">
                           <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                           <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-14 text-xs font-bold rounded-2xl border-slate-200 pl-11" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2 block">EMAIL ID</Label>
                        <Input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-14 text-xs font-bold rounded-2xl border-slate-200" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2 block">VISITORS COUNT</Label>
                        <Select value={formData.visitors} onValueChange={(v) => setFormData({...formData, visitors: v})}>
                           <SelectTrigger className="h-14 rounded-2xl border-slate-200 bg-white text-xs font-bold shadow-sm px-4">
                              <div className="flex items-center gap-3"><Users className="w-4 h-4 text-primary" /><SelectValue /></div>
                           </SelectTrigger>
                           <SelectContent className="rounded-xl border-none shadow-2xl">
                              {[1,2,3,4,5].map(n => <SelectItem key={n} value={n.toString()}>{n} Person{n>1?'s':''}</SelectItem>)}
                           </SelectContent>
                        </Select>
                      </div>
                   </div>
                </div>

                {/* 4. MESSAGE */}
                <div className="space-y-2">
                  <Label className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1 mb-2 block">ADDITIONAL REQUIREMENT</Label>
                  <Textarea 
                    placeholder="Specific questions for the RM..." 
                    value={formData.comment} 
                    onChange={(e) => setFormData({...formData, comment: e.target.value})} 
                    className="h-24 text-xs font-medium rounded-[1.5rem] border-slate-200 p-4 resize-none shadow-sm focus-visible:ring-primary/20" 
                  />
                </div>

                {/* 5. CONSENT & RESET */}
                <div className="pt-2 space-y-4">
                  <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-start gap-4 shadow-sm">
                    <Checkbox 
                      id="tour-consent" 
                      checked={formData.mandatoryConsent} 
                      onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} 
                      className="mt-0.5 border-emerald-300 data-[state=checked]:bg-emerald-600" 
                    />
                    <Label htmlFor="tour-consent" className="text-[10px] font-bold leading-relaxed text-emerald-900 cursor-pointer">
                      I agree to be contacted by an expert regarding the requested services.
                    </Label>
                  </div>
                  
                  <button 
                    type="button" 
                    onClick={handleReset}
                    className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 hover:text-primary mx-auto tracking-widest transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Details
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* 🔻 STICKY FOOTER: ACTIONS (Padding 16px) */}
        {!showSuccess && (
          <div className="px-6 py-4 bg-white border-t sticky bottom-0 z-50 shrink-0 flex flex-col gap-4 shadow-[0_-15px_40px_rgba(0,0,0,0.03)]">
             <div className="flex items-center justify-between px-1">
                <div className="flex flex-col">
                   <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Immediate Assistance</span>
                   <div className="flex gap-4">
                      <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-tighter flex items-center gap-1.5">
                         <Phone className="w-3.5 h-3.5" /> Call
                      </button>
                      <button className="text-[10px] font-black text-emerald-600 hover:underline uppercase tracking-tighter flex items-center gap-1.5">
                         <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </button>
                      <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-tighter flex items-center gap-1.5">
                         <MessageSquare className="w-3.5 h-3.5" /> Chat
                      </button>
                   </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-slate-300">
                   <ShieldCheck className="w-4 h-4" />
                   <span className="text-[9px] font-black uppercase">Secure Flow</span>
                </div>
             </div>
             
             <div className="flex gap-3">
                <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase text-[11px] text-slate-400 hover:text-slate-600 bg-slate-50">Cancel</Button>
                </DialogClose>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isFormValid} 
                  className="flex-[3] h-14 rounded-2xl font-black uppercase text-xs tracking-[0.15em] shadow-xl shadow-primary/30 transition-all active:scale-[0.98] bg-primary text-white"
                >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                    Confirm Booking
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
