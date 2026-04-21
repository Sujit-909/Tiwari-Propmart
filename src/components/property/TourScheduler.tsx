"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle2, 
  Loader2, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import LeadCaptureDialog from '@/components/shared/LeadCaptureDialog';

interface TourSchedulerProps {
  propertyId: string;
  propertyName: string;
}

export default function TourScheduler({ propertyId, propertyName }: TourSchedulerProps) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [slot, setSlot] = useState('');
  const [mode, setMode] = useState('Call');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Gated logic for Lead Capture
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [isLeadCaptured, setIsLeadCaptured] = useState(false);

  const SLOTS = [
    { id: 'morning', label: 'Morning', time: '9 AM - 12 PM' },
    { id: 'afternoon', label: 'Afternoon', time: '12 PM - 4 PM' },
    { id: 'evening', label: 'Evening', time: '4 PM - 7 PM' }
  ];

  const MODES = [
    { id: 'Call', icon: Phone },
    { id: 'WhatsApp', icon: MessageSquare },
    { id: 'Email', icon: Mail }
  ];

  const handleInitialAction = () => {
    if (!isLeadCaptured) {
      setIsLeadCaptureOpen(true);
    } else {
      setStep(2);
    }
  };

  const handleLeadSuccess = () => {
    setIsLeadCaptured(true);
    setStep(2);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulation of tour lifecycle initiation
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
      toast({
        title: "Visit Request Logged",
        description: `Your tour request for ${propertyName} has been registered as 'Requested'.`,
      });
    }, 1500);
  };

  return (
    <>
      <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden ring-1 ring-slate-100">
        <CardHeader className="bg-slate-900 text-white p-8">
          <div className="flex items-center gap-3 mb-2">
            <CalendarIcon className="w-6 h-6 text-primary" />
            <CardTitle className="text-xl font-black uppercase tracking-tight">Smart Site Tour</CardTitle>
          </div>
          <CardDescription className="text-slate-400 text-sm font-medium">Coordinate your verified visit for {propertyId}</CardDescription>
        </CardHeader>

        <CardContent className="p-8">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Step 1: Select Date</Label>
              <div className="p-4 border rounded-3xl bg-slate-50 flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md"
                />
              </div>
              <Button className="w-full h-12 rounded-xl font-bold gap-2 shadow-lg" onClick={handleInitialAction}>
                Continue to Slots <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Step 2: Time Window</Label>
                <div className="grid grid-cols-1 gap-3">
                  {SLOTS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSlot(s.id)}
                      className={cn(
                        "flex items-center justify-between p-5 rounded-2xl border-2 transition-all",
                        slot === s.id ? "bg-primary/5 border-primary text-primary shadow-lg" : "bg-white border-slate-100 text-slate-500 hover:bg-slate-50"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <Clock className="w-5 h-5" />
                        <div className="text-left">
                          <p className="font-black text-sm uppercase">{s.label}</p>
                          <p className="text-[10px] font-bold opacity-70">{s.time}</p>
                        </div>
                      </div>
                      {slot === s.id && <CheckCircle2 className="w-5 h-5" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Step 3: Preferred Connect Mode</Label>
                <div className="grid grid-cols-3 gap-3">
                  {MODES.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMode(m.id)}
                      className={cn(
                        "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all",
                        mode === m.id ? "bg-primary/5 border-primary text-primary shadow-md" : "bg-white border-slate-100 text-slate-400"
                      )}
                    >
                      <m.icon className="w-5 h-5" />
                      <span className="text-[8px] font-black uppercase">{m.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="ghost" className="flex-1 rounded-xl font-bold" onClick={() => setStep(1)}>Back</Button>
                <Button className="flex-[2] h-12 rounded-xl font-bold gap-2" disabled={!slot} onClick={() => setStep(3)}>
                  Add Details <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Step 4: Audit Notes</Label>
                <Textarea 
                  placeholder="Mention budget specific questions or requirements for the CRM ledger..." 
                  className="min-h-[120px] rounded-2xl p-6 border-slate-200"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-4 items-center">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                <p className="text-[10px] font-bold text-emerald-700 leading-relaxed uppercase">
                  Privacy Guaranteed: This request is logged in the secure CRM audit trail.
                </p>
              </div>
              <Button 
                className="w-full h-14 rounded-2xl font-black text-lg gap-2 shadow-2xl shadow-primary/20" 
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Initiate Site Visit"}
              </Button>
              <Button variant="ghost" className="w-full rounded-xl font-bold text-slate-400" onClick={() => setStep(2)}>Back</Button>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-8 animate-in zoom-in-95 duration-500 py-10">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <div>
                <h4 className="text-3xl font-black text-slate-900 leading-tight mb-2">Lifecycle Initialized</h4>
                <p className="text-slate-500 font-medium text-lg">Current Status: <span className="text-primary font-black uppercase">Requested</span></p>
              </div>
              <div className="p-6 bg-slate-50 rounded-[2rem] border space-y-3 text-left">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-bold uppercase">Target Date</span>
                  <span className="font-black text-slate-900">{date?.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-bold uppercase">Target Slot</span>
                  <span className="font-black text-slate-900 capitalize">{slot}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-bold uppercase">Audit Ledger Mode</span>
                  <span className="font-black text-slate-900">{mode}</span>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed italic px-6">
                Track status transitions and communication logs in your <Link href="/dashboard" className="text-primary underline font-bold">Command Center</Link>.
              </p>
              <Button variant="outline" className="w-full h-12 rounded-xl border-2 font-black uppercase tracking-widest text-[10px]" onClick={() => setStep(1)}>
                Schedule Another Lead
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <LeadCaptureDialog 
        isOpen={isLeadCaptureOpen} 
        onOpenChange={setIsLeadCaptureOpen} 
        actionType="visit" 
        propertyId={propertyId}
        propertyName={propertyName}
        onSuccess={handleLeadSuccess}
      />
    </>
  );
}
