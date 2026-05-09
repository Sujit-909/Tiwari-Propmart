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
  Check,
  Calendar
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Calendar as CalendarPicker } from '@/components/ui/calendar';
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

  const WHATSAPP_URL = "https://wa.me/9101204456969";

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setShowSuccess(false); }}>
      <DialogContent className="max-w-[1000px] w-full p-0 overflow-hidden border-none shadow-3xl h-full sm:h-[90vh] flex flex-col bg-white rounded-none sm:rounded-[3rem]">
        
        {/* 🔝 FIXED HEADER */}
        <div className="bg-slate-900 px-8 py-6 text-white relative shrink-0 border-b border-white/5">
           <DialogClose className="absolute right-6 top-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
              <X className="w-5 h-5" />
           </DialogClose>
           
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl relative overflow-hidden shrink-0 border border-white/10 shadow-2xl">
                 <Image 
                   src={`https://picsum.photos/seed/${propertyId || 'prop'}/200/200`} 
                   fill 
                   alt="Property" 
                   className="object-cover"
                 />
              </div>
              <div className="min-w-0">
                 <div className="flex items-center gap-2 mb-1">
                    <Badge className="bg-primary/20 text-primary border-none font-black text-[9px] uppercase px-3 py-0.5">PV ID: {propertyId || '98214'}</Badge>
                    <Badge variant="outline" className="text-emerald-400 border-emerald-400/20 text-[8px] font-black uppercase px-2">Verified Listing</Badge>
                 </div>
                 <h3 className="text-2xl font-black tracking-tight text-white truncate leading-tight">{propertyName || 'Luxury Residential Hub'}</h3>
                 <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5 uppercase tracking-widest"><MapPin className="w-3.5 h-3.5 text-primary" /> Borivali East, Mumbai</p>
              </div>
           </div>
        </div>

        {/* 📊 SCROLLABLE CONTENT AREA */}
        <ScrollArea className="flex-1 bg-slate-50/50">
          <div className="p-6 sm:p-10 space-y-8 pb-20">
            {showSuccess ? (
              <div className="py-20 text-center space-y-10 animate-in zoom-in-95 duration-700 max-w-lg mx-auto">
                 <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-3xl border-4 border-white">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600" />
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-4xl font-black text-slate-900 leading-tight tracking-tighter uppercase">Visit Scheduled Successfully!</h3>
                    <p className="text-slate-500 font-medium text-lg max-w-sm mx-auto italic">
                       "Your tour has been successfully scheduled. Our expert will contact you shortly."
                    </p>
                 </div>
                 <Button className="w-full h-16 rounded-[2rem] font-black text-xl gap-3 shadow-3xl shadow-primary/30" onClick={() => onOpenChange(false)}>
                    Return to Dashboard <ArrowRight className="w-6 h-6" />
                 </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8">
                {/* 1. TOUR TYPE SELECTION */}
                {actionType === 'visit' && (
                  <Card className="border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-4">Tour Type</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { id: 'In-Person Visit', icon: MapPin, desc: 'Physical site walk-through', color: 'text-blue-600 bg-blue-50' },
                        { id: 'Virtual Tour', icon: Video, desc: 'Remote HD 3D walkthrough', color: 'text-purple-600 bg-purple-50' },
                        { id: 'Site Visit', icon: Building2, desc: 'Full project masterplan', color: 'text-emerald-600 bg-emerald-50' }
                      ].map(type => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData({...formData, tourType: type.id})}
                          className={cn(
                            "flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all text-center",
                            formData.tourType === type.id ? "bg-primary/5 border-primary shadow-md" : "bg-white border-slate-100 hover:border-slate-200"
                          )}
                        >
                          <type.icon className={cn("w-6 h-6", type.color.split(' ')[0])} />
                          <div>
                            <p className="text-sm font-black text-slate-900">{type.id}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{type.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </Card>
                )}

                {/* 2. PREFERRED SLOT */}
                {actionType === 'visit' && (
                  <Card className="border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-4">Preferred Slot</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                      <div className="bg-slate-50 rounded-[2rem] p-4 flex justify-center border shadow-inner">
                        <CalendarPicker
                          mode="single"
                          selected={formData.date}
                          onSelect={(d) => d && setFormData({...formData, date: d})}
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Select Time</Label>
                        <div className="grid grid-cols-1 gap-2">
                          {['Morning (9AM-12PM)', 'Afternoon (12PM-4PM)', 'Evening (4PM-7PM)'].map(slot => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setFormData({...formData, timeSlot: slot})}
                              className={cn(
                                "flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left",
                                formData.timeSlot === slot ? "bg-primary text-white border-primary" : "bg-white border-slate-100 hover:bg-slate-50"
                              )}
                            >
                              <span className="text-xs font-bold uppercase">{slot.split(' ')[0]}</span>
                              <span className="text-[10px] opacity-60">{slot.split('(')[1].replace(')', '')}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                )}

                {/* 3. USER DETAILS */}
                <Card className="border-none shadow-sm rounded-[2.5rem] bg-white ring-1 ring-slate-100 p-8 space-y-8">
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-4">User Identity</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Full Name</Label>
                      <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none shadow-inner font-bold" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Mobile Number</Label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-300">+91</span>
                        <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none shadow-inner pl-12 font-bold" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Email ID</Label>
                      <Input value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none shadow-inner font-bold" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Selected Slot (Auto)</Label>
                      <div className="h-12 rounded-xl bg-slate-100 flex items-center px-4 gap-2 text-slate-500 font-bold text-xs">
                        <CalendarIcon className="w-4 h-4" />
                        {formData.date.toLocaleDateString()} {formData.timeSlot ? `• ${formData.timeSlot.split(' ')[0]}` : ''}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-400 ml-2">Message / Requirement (Optional)</Label>
                    <Textarea placeholder="e.g. Visiting with family, need parking info..." value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})} className="rounded-2xl min-h-[100px] bg-slate-50 border-none shadow-inner p-4" />
                  </div>
                </Card>

                {/* 4. CONSENT & SMART ADD-ON */}
                <div className="space-y-6">
                  <div className="p-6 bg-primary/5 rounded-[2rem] border-2 border-dashed border-primary/20 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm"><ShieldCheck className="w-5 h-5" /></div>
                      <Label htmlFor="direct-contact" className="font-bold text-sm cursor-pointer">Allow owner to call me directly</Label>
                    </div>
                    <Switch 
                      id="direct-contact" 
                      checked={formData.allowDirectContact} 
                      onCheckedChange={(c) => setFormData({...formData, allowDirectContact: c})} 
                    />
                  </div>

                  <div className="p-6 bg-emerald-50 rounded-[2rem] border-2 border-emerald-100 flex items-start gap-4">
                    <Checkbox 
                      id="mandatory-consent" 
                      checked={formData.mandatoryConsent} 
                      onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})}
                      className="mt-1"
                    />
                    <Label htmlFor="mandatory-consent" className="text-sm font-bold leading-relaxed text-emerald-900 cursor-pointer">
                      I agree to be contacted by an expert regarding the requested real estate services and share my verified details for scheduling purposes.
                    </Label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 FIXED STICKY FOOTER */}
        {!showSuccess && (
          <div className="px-10 py-6 bg-white border-t sticky bottom-0 z-50 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
             <div className="hidden sm:block space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Immediate Assistance</p>
                <div className="flex gap-4">
                   <button className="text-[11px] font-black text-primary hover:underline flex items-center gap-1.5 uppercase"><Phone className="w-3.5 h-3.5" /> Call Now</button>
                   <button className="text-[11px] font-black text-emerald-600 hover:underline flex items-center gap-1.5 uppercase"><MessageCircle className="w-3.5 h-3.5" /> Chat Now</button>
                </div>
             </div>
             
             <div className="flex gap-4 w-full sm:w-auto">
                <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest text-slate-400">Cancel</Button>
                </DialogClose>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isFormValid} 
                  className="flex-[2] h-14 rounded-2xl font-black uppercase text-xs tracking-[0.15em] shadow-3xl shadow-primary/30 transition-all bg-primary text-white hover:bg-primary/95 px-10"
                >
                    {isSubmitting ? (
                      <><Loader2 className="w-5 h-5 animate-spin mr-3" /> Verifying...</>
                    ) : (
                      <>Confirm Booking <ArrowRight className="w-4 h-4 ml-3" /></>
                    )}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
