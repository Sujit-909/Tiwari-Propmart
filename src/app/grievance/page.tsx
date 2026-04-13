
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquareWarning, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Upload, 
  FileText, 
  ShieldAlert, 
  Search, 
  ChevronRight,
  TrendingUp,
  UserCheck,
  ShieldCheck,
  Zap,
  Loader2,
  Phone
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const SERVICE_TYPES = [
  "Packers & Movers",
  "Home Construction",
  "Cleaning & Maintenance",
  "Interior Design",
  "Property Management",
  "Legal Services",
  "Other"
];

const COMPLAINT_CATEGORIES = [
  "Delay in Service",
  "Poor Quality of Work",
  "Damage / Loss of Property",
  "Overcharging / Hidden Fees",
  "Staff Behavior / رفتار",
  "Fake Listing / Information",
  "Other"
];

interface Ticket {
  id: string;
  status: 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved' | 'Closed';
  category: string;
  date: string;
  service: string;
}

export default function GrievancePage() {
  const [view, setView] = useState<'landing' | 'form' | 'tracking'>('landing');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([
    { id: 'NAV-GR-8429', status: 'In Progress', category: 'Delay in Service', date: '2024-10-20', service: 'Packers & Movers' },
    { id: 'NAV-GR-7150', status: 'Resolved', category: 'Damage / Loss', date: '2024-09-15', service: 'Home Construction' }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    serviceType: '',
    vendorName: '',
    bookingId: '',
    category: '',
    description: '',
    incidentDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Call
    setTimeout(() => {
      const newTicket: Ticket = {
        id: `NAV-GR-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'Submitted',
        category: formData.category,
        service: formData.serviceType,
        date: new Date().toISOString().split('T')[0]
      };
      setTickets([newTicket, ...tickets]);
      setIsSubmitting(false);
      setView('tracking');
      toast({
        title: "Complaint Registered",
        description: `Ticket ${newTicket.id} has been generated. Tracking is live.`,
      });
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Submitted': return 'bg-slate-100 text-slate-700';
      case 'Under Review': return 'bg-blue-100 text-blue-700';
      case 'In Progress': return 'bg-orange-100 text-orange-700';
      case 'Resolved': return 'bg-green-100 text-green-700';
      case 'Closed': return 'bg-slate-200 text-slate-500';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="container py-32 px-4 max-w-6xl mx-auto">
      {view === 'landing' && (
        <div className="animate-in fade-in duration-700 space-y-16">
          <div className="text-center space-y-6">
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-red-50 text-red-600 border-red-100 font-black uppercase tracking-widest text-[10px]">
               Resolution & Accountability Center
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline text-slate-900 tracking-tight">
              Raise a <span className="text-primary">Grievance</span> or Complaint
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Encountered an issue with a service or vendor? We are here to ensure transparency and quick resolution within 48-72 business hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button 
                onClick={() => setView('form')}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Submit Complaint <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => setView('tracking')}
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
              >
                Track Status <Clock className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center space-y-2">
               <div className="text-4xl font-black text-primary">98%</div>
               <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Resolution Rate</p>
            </Card>
            <Card className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center space-y-2">
               <div className="text-4xl font-black text-green-600">40%</div>
               <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Reduced Complaints</p>
            </Card>
            <Card className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center space-y-2">
               <div className="text-4xl font-black text-accent">24/7</div>
               <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Support Availability</p>
            </Card>
          </div>

          {/* Why it works */}
          <div className="py-12">
            <h3 className="text-2xl font-black text-center mb-12 uppercase tracking-widest">Our Resolution Pipeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { title: "Registration", desc: "Ticket generation with booking link.", icon: FileText },
                { title: "Verification", desc: "Expert panel audits the incident.", icon: ShieldCheck },
                { title: "Mediation", desc: "Direct vendor-customer resolution.", icon: Zap },
                { title: "Closure", desc: "Final resolution and feedback loop.", icon: CheckCircle2 }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h4 className="font-black text-lg">{step.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed px-4">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === 'form' && (
        <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => setView('landing')}
          >
            <ChevronRight className="w-4 h-4 rotate-180" /> Back to Dashboard
          </Button>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-red-50 p-10 border-b border-red-100">
              <CardTitle className="flex items-center gap-3 text-2xl font-black">
                <MessageSquareWarning className="w-8 h-8 text-red-600" /> Complaint Submission
              </CardTitle>
              <CardDescription className="text-lg">Please provide accurate details for expedited resolution.</CardDescription>
            </CardHeader>
            <CardContent className="p-10">
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* 1. Basic Details */}
                <div className="space-y-6">
                  <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <UserCheck className="w-4 h-4" /> Personal Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="font-bold">Full Name</Label>
                      <Input placeholder="Enter name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="font-bold">Mobile (OTP Verified)</Label>
                      <Input placeholder="+91 XXXXX XXXXX" required value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="font-bold">Email ID</Label>
                    <Input type="email" placeholder="name@example.com" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-14 rounded-2xl" />
                  </div>
                </div>

                {/* 2. Service Details */}
                <div className="space-y-6 pt-6 border-t">
                  <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Zap className="w-4 h-4" /> Service Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="font-bold">Service Type</Label>
                      <Select onValueChange={(v) => setFormData({...formData, serviceType: v})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select service" /></SelectTrigger>
                        <SelectContent>
                          {SERVICE_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="font-bold">Booking / Reference ID</Label>
                      <Input placeholder="e.g. NAV-12345" required value={formData.bookingId} onChange={(e) => setFormData({...formData, bookingId: e.target.value})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="font-bold">Partner / Vendor Name</Label>
                    <Input placeholder="Enter company or professional name" value={formData.vendorName} onChange={(e) => setFormData({...formData, vendorName: e.target.value})} className="h-14 rounded-2xl" />
                  </div>
                </div>

                {/* 3. Complaint Details */}
                <div className="space-y-6 pt-6 border-t">
                  <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" /> Incident Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="font-bold">Complaint Category</Label>
                      <Select onValueChange={(v) => setFormData({...formData, category: v})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select issue" /></SelectTrigger>
                        <SelectContent>
                          {COMPLAINT_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="font-bold">Date of Incident</Label>
                      <Input type="date" required value={formData.incidentDate} onChange={(e) => setFormData({...formData, incidentDate: e.target.value})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="font-bold">Detailed Description</Label>
                    <Textarea placeholder="Explain the issue in detail..." required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="min-h-[150px] rounded-2xl p-6" />
                  </div>
                </div>

                {/* 4. Evidence Upload */}
                <div className="space-y-6 pt-6 border-t">
                  <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Upload className="w-4 h-4" /> Evidence Upload
                  </h4>
                  <div className="p-12 border-2 border-dashed rounded-[3rem] text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                    <div className="relative cursor-pointer">
                      <input type="file" className="absolute inset-0 opacity-0 z-10 cursor-pointer" multiple />
                      <div className="space-y-4">
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto text-slate-400 group-hover:text-primary transition-colors">
                          <Upload className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="font-black text-lg">Click to Upload Evidence</p>
                          <p className="text-xs text-muted-foreground">Photos, Videos (Max 50MB) or PDFs</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 flex flex-col gap-6">
                  <Button type="submit" disabled={isSubmitting} className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl transition-all hover:scale-[1.02]">
                    {isSubmitting ? <><Loader2 className="w-8 h-8 animate-spin" /> Processing...</> : <><ShieldCheck className="w-8 h-8" /> Register Formal Complaint</>}
                  </Button>
                  <p className="text-center text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-relaxed">
                    * Misleading or false complaints are subject to legal scrutiny under Navneet Group platform terms.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {view === 'tracking' && (
        <div className="max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-500 space-y-12">
          <div className="flex justify-between items-center">
            <Button 
              variant="ghost" 
              className="font-bold gap-2 text-primary" 
              onClick={() => setView('landing')}
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Home
            </Button>
            <Button className="h-12 rounded-xl font-bold gap-2 shadow-lg shadow-primary/10" onClick={() => setView('form')}>
              <MessageSquareWarning className="w-4 h-4" /> New Complaint
            </Button>
          </div>

          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black font-headline">Complaint Tracking System</h2>
            <p className="text-muted-foreground">Real-time status of your registered grievances across the ecosystem.</p>
          </div>

          <div className="space-y-6">
            {tickets.map((ticket) => (
              <Card key={ticket.id} className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden group hover:shadow-2xl transition-all">
                <div className="p-10 flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center shrink-0 border group-hover:border-primary/20 transition-colors">
                    <FileText className="w-10 h-10 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <span className="font-black text-2xl tracking-tighter">{ticket.id}</span>
                      <Badge className={`${getStatusColor(ticket.status)} border-none font-black text-[10px] uppercase tracking-widest`}>
                        {ticket.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> {ticket.service}</span>
                      <span className="flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5" /> {ticket.category}</span>
                    </div>
                  </div>
                  <div className="w-full md:w-64 space-y-3">
                    <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                      <span>Resolution Progress</span>
                      <span>{ticket.status === 'Resolved' ? '100%' : ticket.status === 'In Progress' ? '60%' : '15%'}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${ticket.status === 'Resolved' ? 'bg-green-500' : 'bg-primary'}`} 
                        style={{ width: ticket.status === 'Resolved' ? '100%' : ticket.status === 'In Progress' ? '60%' : '15%' }} 
                      />
                    </div>
                    <p className="text-[10px] text-center md:text-right font-bold text-slate-400">Last updated: {ticket.date}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-primary hover:text-white transition-colors">
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="p-12 bg-slate-900 text-white rounded-[3.5rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
              <TrendingUp className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">Need Urgent Assistance?</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                If your booking is within the next 24 hours and you face critical issues, use our priority hotline.
              </p>
            </div>
            <Button className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0 flex gap-3">
              <Phone className="w-6 h-6" /> 1800-NAV-CARE
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
