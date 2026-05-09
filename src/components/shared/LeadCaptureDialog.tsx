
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
  Calendar as CalendarIcon,
  Building2,
  MapPin,
  Check,
  CalendarDays
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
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
    const basicValid = !!(formData.name && formData.mobile && formData.mandatoryConsent);
    if (actionType !== 'visit') return basicValid;
    return basicValid && !!formData.tourType && !!formData.timeSlot && !!formData.date;
  }, [formData, actionType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (actionType === 'visit') {
        setShowSuccess(true);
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

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setShowSuccess(false); }}>
      <DialogContent className="max-w-md w-full p-0 overflow-hidden border-none shadow-3xl h-full sm:h-auto sm:max-h-[85vh] flex flex-col bg-white rounded-none sm:rounded-[2rem]">
        
        {/* 🔝 FIXED HEADER */}
        <div className="bg-slate-900 px-5 py-4 text-white relative shrink-0 z-10">
           <DialogClose className="absolute right-4 top-4 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
              <X className="w-3.5 h-3.5" />
           </DialogClose>
           
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg relative overflow-hidden shrink-0 border border-white/10 shadow-xl">
                 <Image src={`https://picsum.photos/seed/${propertyId || 'prop'}/200/200`} fill alt="Property" className="object-cover" />
              </div>
              <div className="min-w-0">
                 <h3 className="text-sm font-black tracking-tight text-white truncate leading-tight uppercase">{propertyName || 'Luxury Residence'}</h3>
                 <p className="text-[8px] text-slate-400 font-bold flex items-center gap-1 uppercase tracking-[0.2em]"><MapPin className="w-2 h-2 text-primary" /> Borivali East, Mumbai</p>
              </div>
           </div>
        </div>

        {/* 📊 SCROLLABLE CONTENT */}
        <ScrollArea className="flex-1 bg-slate-50/50">
          <div className="p-5 space-y-4">
            {showSuccess ? (
              <div className="py-12 text-center space-y-6 animate-in zoom-in-95 duration-700 max-w-[300px] mx-auto">
                 <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-black text-slate-900 leading-tight uppercase">Visit Scheduled!</h3>
                    <p className="text-slate-500 font-medium text-xs leading-relaxed italic">
                       "Your request has been successfully logged. Our assigned expert will contact you shortly to confirm the appointment."
                    </p>
                 </div>
                 <Button className="w-full h-12 rounded-xl font-black text-sm uppercase tracking-widest" onClick={() => onOpenChange(false)}>
                    Close Console
                 </Button>
              </div>
            ) : (
              <div className="space-y-5">
                {/* 1. TOUR TYPE */}
                <div className="space-y-2">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">SELECT TOUR TYPE</p>
                  <div className="flex gap-2">
                    {[
                      { id: 'In-Person Visit', icon: MapPin, label: 'Physical' },
                      { id: 'Virtual Tour', icon: Video, label: 'Remote' },
                      { id: 'Site Visit', icon: Building2, label: 'Sales Office' }
                    ].map(type => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({...formData, tourType: type.id})}
                        className={cn(
                          "flex-1 flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl border-2 transition-all",
                          formData.tourType === type.id ? "bg-primary/5 border-primary text-primary shadow-sm" : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                        )}
                      >
                        <type.icon className="w-4 h-4" />
                        <span className="text-[9px] font-black uppercase">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. SCHEDULE ROW */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">PREFERRED DATE</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full h-10 rounded-xl border-slate-200 bg-white justify-start gap-3 px-4 text-xs font-bold shadow-sm">
                           <CalendarDays className="w-4 h-4 text-primary" />
                           {formData.date ? format(formData.date, "PPP") : "Select Date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 rounded-[2rem] border-none shadow-3xl z-[60]" align="start">
                         <Calendar mode="single" selected={formData.date} onSelect={(d) => d && setFormData({...formData, date: d})} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">TIME SLOT</Label>
                    <Select value={formData.timeSlot} onValueChange={(v) => setFormData({...formData, timeSlot: v})}>
                       <SelectTrigger className="h-10 rounded-xl border-slate-200 bg-white text-xs font-bold shadow-sm">
                          <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /><SelectValue placeholder="Select Window" /></div>
                       </SelectTrigger>
                       <SelectContent className="rounded-xl border-none shadow-2xl">
                          <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                          <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                          <SelectItem value="Evening">Evening (4 PM - 7 PM)</SelectItem>
                       </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* 3. USER IDENTITY GRID */}
                <div className="space-y-4 pt-2">
                   <p className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">IDENTITY VERIFICATION</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">FULL NAME</Label>
                        <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-9 text-[11px] font-bold rounded-xl border-slate-100 shadow-sm" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">MOBILE NUMBER</Label>
                        <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-9 text-[11px] font-bold rounded-xl border-slate-100 shadow-sm" />
                      </div>
                      <div className="sm:col-span-2 space-y-1.5">
                        <Label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">EMAIL ADDRESS</Label>
                        <Input value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-9 text-[11px] font-bold rounded-xl border-slate-100 shadow-sm" />
                      </div>
                   </div>
                </div>

                {/* 4. MESSAGE */}
                <div className="space-y-2">
                  <Label className="text-[8px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1">VISIT NOTES (OPTIONAL)</Label>
                  <Textarea placeholder="e.g. Interested in seeing the top-floor view..." value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})} className="h-20 text-[11px] rounded-2xl border-slate-100 p-4 resize-none shadow-sm" />
                </div>

                {/* 5. CONSENT & SAFETY */}
                <div className="space-y-3 pt-2">
                  <div className="p-3 bg-primary/5 rounded-2xl border border-primary/10 flex items-center justify-between shadow-sm">
                    <Label htmlFor="direct-contact" className="text-[10px] font-bold text-slate-700">Allow owner direct contact</Label>
                    <Switch id="direct-contact" checked={formData.allowDirectContact} onCheckedChange={(c) => setFormData({...formData, allowDirectContact: c})} className="scale-75" />
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3 shadow-sm">
                    <Checkbox id="consent" checked={formData.mandatoryConsent} onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})} className="mt-0.5 border-emerald-300 data-[state=checked]:bg-emerald-600" />
                    <Label htmlFor="consent" className="text-[9px] font-bold leading-relaxed text-emerald-900 cursor-pointer">
                      I agree to share my contact details with the property owner/agent and to be contacted by an expert regarding the requested services.
                    </Label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 FIXED FOOTER */}
        {!showSuccess && (
          <div className="px-6 py-4 bg-white border-t sticky bottom-0 z-50 shrink-0 flex items-center justify-between gap-6 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
             <div className="hidden sm:flex flex-col">
                <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Immediate Help</span>
                <div className="flex gap-3">
                   <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-tighter">Call</button>
                   <button className="text-[10px] font-black text-emerald-600 hover:underline uppercase tracking-tighter">WhatsApp</button>
                </div>
             </div>
             
             <div className="flex gap-3 w-full sm:w-auto">
                <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-10 px-6 rounded-xl font-black uppercase text-[10px] text-slate-400">Cancel</Button>
                </DialogClose>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isFormValid} 
                  className="flex-[2] h-10 rounded-xl font-black uppercase text-[10px] tracking-[0.1em] shadow-xl shadow-primary/30 transition-all bg-primary text-white px-10 min-w-max"
                >
                    {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Confirm Booking"}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

