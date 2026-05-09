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
import { Card } from '@/components/ui/card';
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
  UserCircle,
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
    allowDirectContact: false,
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
      <DialogContent className="max-w-md w-full p-0 overflow-hidden border-none shadow-3xl h-full sm:h-auto sm:max-h-[95vh] flex flex-col bg-white rounded-none sm:rounded-[2.5rem]">
        
        {/* 🔝 FIXED HEADER: PROPERTY CONTEXT */}
        <div className="bg-slate-900 px-4 py-4 text-white relative shrink-0 z-50 border-b border-white/5">
           <DialogClose className="absolute right-4 top-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
              <X className="w-4 h-4" />
           </DialogClose>
           
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl relative overflow-hidden shrink-0 border border-white/10 shadow-xl">
                 <Image src={`https://picsum.photos/seed/${propertyId || 'prop'}/200/200`} fill alt="Property" className="object-cover" />
              </div>
              <div className="min-w-0 pr-10">
                 <h3 className="text-sm font-black tracking-tight text-white truncate leading-tight uppercase">{propertyName || 'Luxury Residence'}</h3>
                 <p className="text-[9px] text-slate-400 font-bold flex items-center gap-1 uppercase tracking-widest mt-0.5"><MapPin className="w-2.5 h-2.5 text-primary" /> Borivali East, Mumbai</p>
              </div>
           </div>
        </div>

        {/* 📊 SCROLLABLE CONTENT BODY */}
        <div className="flex-1 overflow-y-auto custom-modal-scrollbar bg-slate-50/50 overscroll-contain pr-1" style={{ WebkitOverflowScrolling: 'touch' }}>
          <div className="p-4 space-y-5 pb-10">
            {showSuccess ? (
              <div className="py-20 text-center space-y-6 animate-in zoom-in-95 duration-700 max-w-[320px] mx-auto">
                 <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-2xl border-4 border-white">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-black text-slate-900 leading-tight uppercase tracking-tight">Visit Scheduled!</h3>
                    <p className="text-slate-500 font-medium text-xs leading-relaxed italic">
                       "Your tour has been successfully scheduled. Our expert will contact you shortly to confirm."
                    </p>
                 </div>
                 <Button className="w-full h-14 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl" onClick={() => onOpenChange(false)}>
                    Close Console
                 </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. SELECT TOUR TYPE */}
                <div className="space-y-3">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">SELECT TOUR TYPE</p>
                  <div className="flex gap-2">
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
                          "flex-1 flex flex-col items-center justify-center gap-2 py-3 rounded-2xl border-2 transition-all",
                          formData.tourType === type.id ? "bg-primary/5 border-primary text-primary shadow-lg" : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                        )}
                      >
                        <type.icon className="w-4 h-4" />
                        <span className="text-[9px] font-black uppercase tracking-tighter">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. PREFERRED SLOT GRID */}
                <div className="space-y-3">
                   <p className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">PREFERRED SLOT</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">DATE</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full h-10 rounded-xl border-slate-200 bg-white justify-start gap-3 px-4 text-[11px] font-bold shadow-sm">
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
                        <Label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">TIME SLOT</Label>
                        <Select value={formData.timeSlot} onValueChange={(v) => setFormData({...formData, timeSlot: v})}>
                           <SelectTrigger className="h-10 rounded-xl border-slate-200 bg-white text-[11px] font-bold shadow-sm px-4">
                              <div className="flex items-center gap-3"><Clock className="w-4 h-4 text-primary" /><SelectValue placeholder="Select Window" /></div>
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

                {/* 3. USER IDENTITY GRID */}
                <div className="space-y-3 pt-2">
                   <p className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">USER IDENTITY</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">FULL NAME</Label>
                        <div className="relative group">
                           <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                           <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-10 text-[11px] font-bold rounded-xl border-slate-200 pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">MOBILE NUMBER</Label>
                        <div className="relative group">
                           <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                           <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-10 text-[11px] font-bold rounded-xl border-slate-200 pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">EMAIL ADDRESS</Label>
                        <div className="relative group">
                           <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                           <Input value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-10 text-[11px] font-bold rounded-xl border-slate-200 pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">VISITORS COUNT</Label>
                        <Select value={formData.visitors} onValueChange={(v) => setFormData({...formData, visitors: v})}>
                           <SelectTrigger className="h-10 rounded-xl border-slate-200 bg-white text-[11px] font-bold shadow-sm px-4">
                              <div className="flex items-center gap-3"><Users className="w-4 h-4 text-primary" /><SelectValue /></div>
                           </SelectTrigger>
                           <SelectContent className="rounded-xl border-none shadow-2xl">
                              {[1,2,3,4,5,6,7,8,9,10].map(n => <SelectItem key={n} value={n.toString()}>{n} Visitor{n>1?'s':''}</SelectItem>)}
                           </SelectContent>
                        </Select>
                      </div>
                   </div>
                </div>

                {/* 4. MESSAGE */}
                <div className="space-y-3">
                  <Label className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">ADDITIONAL REQUIREMENT</Label>
                  <Textarea 
                    placeholder="E.g. want to check parking space, school proximity details..." 
                    value={formData.comment} 
                    onChange={(e) => setFormData({...formData, comment: e.target.value})} 
                    className="h-20 text-[11px] font-medium rounded-2xl border-slate-200 p-4 resize-none shadow-sm focus-visible:ring-primary/20" 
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
                    <Label htmlFor="tour-consent" className="text-[9px] font-bold leading-relaxed text-emerald-900 cursor-pointer">
                      I agree to be contacted by a PropNavX expert regarding the requested services and platform updates.
                    </Label>
                  </div>
                  
                  <button 
                    type="button" 
                    onClick={handleReset}
                    className="flex items-center gap-2 text-[9px] font-black uppercase text-slate-400 hover:text-primary mx-auto tracking-widest transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" /> Clear form details
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* 🔻 FIXED FOOTER: ACTIONS & QUICK ASSIST */}
        {!showSuccess && (
          <div className="px-4 py-4 bg-white border-t sticky bottom-0 z-50 shrink-0 flex flex-col gap-4 shadow-[0_-15px_40px_rgba(0,0,0,0.03)]">
             <div className="flex items-center justify-between px-1">
                <div className="flex flex-col">
                   <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest mb-0.5 leading-none">Need immediate help?</span>
                   <div className="flex gap-4">
                      <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-tighter flex items-center gap-1">
                         <Phone className="w-3 h-3" /> Call
                      </button>
                      <button className="text-[10px] font-black text-emerald-600 hover:underline uppercase tracking-tighter flex items-center gap-1">
                         <MessageCircle className="w-3 h-3" /> WhatsApp
                      </button>
                      <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-tighter flex items-center gap-1">
                         <MessageSquare className="w-3 h-3" /> Live Chat
                      </button>
                   </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-slate-300">
                   <ShieldCheck className="w-4 h-4" />
                   <span className="text-[8px] font-black uppercase">Verified Flow</span>
                </div>
             </div>
             
             <div className="flex gap-3">
                <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-12 rounded-2xl font-black uppercase text-[10px] text-slate-400 hover:text-slate-600 bg-slate-50">Cancel</Button>
                </DialogClose>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isFormValid} 
                  className="flex-[2.5] h-12 rounded-2xl font-black uppercase text-xs tracking-[0.15em] shadow-xl shadow-primary/30 transition-all active:scale-[0.98] bg-primary text-white"
                >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Booking"}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
