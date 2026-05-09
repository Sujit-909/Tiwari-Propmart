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
  Check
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

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { onOpenChange(o); if(!o) setShowSuccess(false); }}>
      <DialogContent className="max-w-xl w-full p-0 overflow-hidden border-none shadow-3xl h-full sm:h-[88vh] flex flex-col bg-white rounded-none sm:rounded-[2rem]">
        
        {/* 🔝 FIXED HEADER (ULTRA COMPACT) */}
        <div className="bg-slate-900 px-6 py-3 text-white relative shrink-0 border-b border-white/5">
           <DialogClose className="absolute right-4 top-3.5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/10 z-50">
              <X className="w-4 h-4" />
           </DialogClose>
           
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg relative overflow-hidden shrink-0 border border-white/10 shadow-2xl">
                 <Image 
                   src={`https://picsum.photos/seed/${propertyId || 'prop'}/200/200`} 
                   fill 
                   alt="Property" 
                   className="object-cover"
                 />
              </div>
              <div className="min-w-0">
                 <div className="flex items-center gap-2 mb-0.5">
                    <Badge className="bg-primary/20 text-primary border-none font-black text-[7px] uppercase px-1.5 py-0.5">PV ID: {propertyId || '98214'}</Badge>
                    <Badge variant="outline" className="text-emerald-400 border-emerald-400/20 text-[6px] font-black uppercase px-1">Verified</Badge>
                 </div>
                 <h3 className="text-base font-black tracking-tight text-white truncate leading-tight">{propertyName || 'Luxury Residential Hub'}</h3>
                 <p className="text-[9px] text-slate-400 font-medium flex items-center gap-1 uppercase tracking-widest"><MapPin className="w-2.5 h-2.5 text-primary" /> Borivali East, Mumbai</p>
              </div>
           </div>
        </div>

        {/* 📊 SCROLLABLE CONTENT AREA (SPACE OPTIMIZED) */}
        <ScrollArea className="flex-1 bg-slate-50/50">
          <div className="p-4 sm:p-6 space-y-3 pb-20">
            {showSuccess ? (
              <div className="py-20 text-center space-y-8 animate-in zoom-in-95 duration-700 max-w-sm mx-auto">
                 <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-2xl border-4 border-white">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tighter uppercase">Scheduled Successfully!</h3>
                    <p className="text-slate-500 font-medium text-xs max-w-xs mx-auto italic leading-relaxed">
                       "Your tour has been successfully scheduled. Our expert will contact you shortly."
                    </p>
                 </div>
                 <Button className="w-full h-12 rounded-xl font-black text-sm gap-3 shadow-xl shadow-primary/30" onClick={() => onOpenChange(false)}>
                    Back to Dashboard <ArrowRight className="w-4 h-4" />
                 </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* 1. TOUR TYPE SELECTION */}
                <Card className="border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 p-4 space-y-3">
                  <h4 className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-1.5">Tour Type</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'In-Person Visit', icon: MapPin, desc: 'Physical', color: 'text-blue-600 bg-blue-50' },
                      { id: 'Virtual Tour', icon: Video, desc: 'Remote HD', color: 'text-purple-600 bg-purple-50' },
                      { id: 'Site Visit', icon: Building2, desc: 'Office', color: 'text-emerald-600 bg-emerald-50' }
                    ].map(type => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({...formData, tourType: type.id})}
                        className={cn(
                          "flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 transition-all text-center",
                          formData.tourType === type.id ? "border-primary bg-primary/5 shadow-sm" : "bg-white border-slate-50 hover:border-slate-200"
                        )}
                      >
                        <type.icon className={cn("w-4 h-4", type.color.split(' ')[0])} />
                        <div>
                          <p className="text-[10px] font-black text-slate-900 leading-tight">{type.id.split(' ')[0]}</p>
                          <p className="text-[7px] text-slate-500 font-bold uppercase tracking-tighter">{type.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>

                {/* 2. PREFERRED SLOT (COMPACT) */}
                <Card className="border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 p-4 space-y-3">
                  <h4 className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-1.5">Preferred Slot</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div className="bg-slate-50 rounded-xl p-1 border shadow-inner flex justify-center">
                      <div className="scale-75 origin-top -mb-16">
                        <CalendarPicker
                          mode="single"
                          selected={formData.date}
                          onSelect={(d) => d && setFormData({...formData, date: d})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2 pt-2 md:pt-0">
                      <Label className="text-[7px] font-black uppercase text-slate-400 tracking-widest">Select Window</Label>
                      <div className="grid grid-cols-1 gap-1.5">
                        {['Morning', 'Afternoon', 'Evening'].map(slot => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setFormData({...formData, timeSlot: slot})}
                            className={cn(
                              "flex items-center justify-between h-9 px-3 rounded-lg border-2 transition-all text-left",
                              formData.timeSlot === slot ? "bg-primary text-white border-primary" : "bg-white text-slate-500 border-slate-100 hover:bg-slate-50"
                            )}
                          >
                            <span className="text-[9px] font-bold uppercase">{slot}</span>
                            {formData.timeSlot === slot && <Check className="w-3 h-3" />}
                          </button>
                        ))}
                      </div>
                      <div className="p-2 bg-primary/5 rounded-lg border border-primary/10 mt-2">
                        <p className="text-[8px] font-black text-primary uppercase">Current Match:</p>
                        <p className="text-[9px] font-bold text-slate-700">{formData.date.toLocaleDateString()} {formData.timeSlot ? `• ${formData.timeSlot}` : ''}</p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* 3. USER DETAILS (HIGH DENSITY GRID) */}
                <Card className="border-none shadow-sm rounded-2xl bg-white ring-1 ring-slate-100 p-4 space-y-4">
                  <h4 className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 border-b pb-1.5">Identity & Verification</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3">
                    <div className="space-y-1">
                      <Label className="text-[7px] font-black uppercase text-slate-400 ml-1">Full Name</Label>
                      <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-8 text-[11px] rounded-lg bg-slate-50 border-none shadow-inner font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[7px] font-black uppercase text-slate-400 ml-1">Mobile Number</Label>
                      <div className="relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-300">+91</span>
                        <Input value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-8 text-[11px] rounded-lg bg-slate-50 border-none shadow-inner pl-9 font-bold" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[7px] font-black uppercase text-slate-400 ml-1">Email ID</Label>
                      <Input value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-8 text-[11px] rounded-lg bg-slate-50 border-none shadow-inner font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[7px] font-black uppercase text-slate-400 ml-1">Visitors</Label>
                      <Select defaultValue={formData.visitors} onValueChange={(v) => setFormData({...formData, visitors: v})}>
                         <SelectTrigger className="h-8 text-[11px] bg-slate-50 border-none shadow-inner font-bold rounded-lg"><SelectValue /></SelectTrigger>
                         <SelectContent className="rounded-xl">
                            {['1','2','3','4','5+'].map(v => <SelectItem key={v} value={v}>{v} People</SelectItem>)}
                         </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[7px] font-black uppercase text-slate-400 ml-1">Requirement Brief (Optional)</Label>
                    <Textarea placeholder="e.g. Visiting with family..." value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})} className="rounded-lg min-h-[60px] bg-slate-50 border-none shadow-inner p-2.5 text-[11px] resize-none" />
                  </div>
                </Card>

                {/* 4. CONSENT (TIGHT) */}
                <div className="space-y-2">
                  <div className="p-3 bg-primary/5 rounded-xl border-2 border-dashed border-primary/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm"><ShieldCheck className="w-3.5 h-3.5" /></div>
                      <Label htmlFor="direct-contact" className="font-bold text-[10px] cursor-pointer">Allow owner direct contact</Label>
                    </div>
                    <Switch 
                      id="direct-contact" 
                      checked={formData.allowDirectContact} 
                      onCheckedChange={(c) => setFormData({...formData, allowDirectContact: c})} 
                      className="scale-75"
                    />
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-xl border-2 border-emerald-100 flex items-start gap-2.5">
                    <Checkbox 
                      id="mandatory-consent" 
                      checked={formData.mandatoryConsent} 
                      onCheckedChange={(c) => setFormData({...formData, mandatoryConsent: !!c})}
                      className="mt-0.5 w-3.5 h-3.5"
                    />
                    <Label htmlFor="mandatory-consent" className="text-[10px] font-bold leading-tight text-emerald-900 cursor-pointer">
                      I agree to be contacted by an expert regarding the requested services.
                    </Label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* 🔻 FIXED STICKY FOOTER (SPACE OPTIMIZED) */}
        {!showSuccess && (
          <div className="px-6 py-3 bg-white border-t sticky bottom-0 z-50 shrink-0 flex items-center justify-between gap-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
             <div className="hidden sm:block space-y-0.5">
                <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Help</p>
                <div className="flex gap-3">
                   <button className="text-[9px] font-black text-primary hover:underline uppercase flex items-center gap-1"><Phone className="w-2.5 h-2.5" /> Call</button>
                   <button className="text-[9px] font-black text-emerald-600 hover:underline uppercase flex items-center gap-1"><MessageCircle className="w-2.5 h-2.5" /> Chat</button>
                </div>
             </div>
             
             <div className="flex gap-2 w-full sm:w-auto">
                <DialogClose asChild>
                   <Button variant="ghost" className="flex-1 h-10 px-4 rounded-xl font-black uppercase text-[9px] tracking-widest text-slate-400">Cancel</Button>
                </DialogClose>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !isFormValid} 
                  className="flex-[2] h-10 rounded-xl font-black uppercase text-[9px] tracking-[0.1em] shadow-xl shadow-primary/30 transition-all bg-primary text-white hover:bg-primary/95 px-8"
                >
                    {isSubmitting ? (
                      <><Loader2 className="w-3 h-3 animate-spin mr-2" /> Vetting...</>
                    ) : (
                      <>Confirm Booking <ArrowRight className="w-3.5 h-3.5 ml-2" /></>
                    )}
                </Button>
             </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
