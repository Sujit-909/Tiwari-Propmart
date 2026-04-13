
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Upload, 
  FileText, 
  ShieldCheck, 
  Lock, 
  Clock, 
  ArrowRight, 
  User, 
  Building2, 
  Banknote, 
  PenTool, 
  X,
  FileSearch,
  Sparkles,
  Smartphone,
  Plus,
  Trash2,
  Download,
  Eye,
  CreditCard,
  CheckCircle2,
  Calendar as CalendarIcon
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';

const STEPS = [
  { id: 1, title: 'Owner Details', icon: User },
  { id: 2, title: 'Tenant Details', icon: Smartphone },
  { id: 3, title: 'Property Details', icon: Building2 },
  { id: 4, title: 'Terms & Clauses', icon: FileText },
  { id: 5, title: 'Preferences', icon: PenTool },
  { id: 6, title: 'Upload Documents', icon: Upload },
  { id: 7, title: 'Payment', icon: Banknote },
];

const STANDARD_CLAUSES = [
  "The tenant shall pay the rent on or before the 5th of every month.",
  "A late fee of ₹500 per week shall apply for delayed rent payments.",
  "The tenant shall not make any structural changes to the property without written consent.",
  "The security deposit shall be refunded within 15 days of vacation after deducting painting charges.",
  "The owner has the right to inspect the property with a 24-hour prior notice.",
  "Tenant is responsible for minor repairs like bulb changes and tap washers.",
  "The premises shall be used for residential purposes only.",
  "Lock-in period of 6 months applies to both parties."
];

const RELATIONSHIP_TYPES = ["Husband", "Father", "Son", "Wife", "Mother", "Daughter", "Other"];

export default function RentalAgreementPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    owner: { name: '', mobile: '', email: '', address: '', pan: '', age: '', relationshipType: '', relationshipName: '', aadhar: '' },
    tenant: { name: '', mobile: '', email: '', address: '', occupation: '', age: '', relationshipType: '', relationshipName: '', aadhar: '' },
    property: { type: 'Flat', address: '', city: '', pincode: '', furnishing: 'Semi-furnished', parking: true },
    terms: { rent: '', deposit: '', maintenance: '', startDate: '', duration: '11 months', lockIn: '3 months', notice: '1 month' },
    clauses: [...STANDARD_CLAUSES.slice(0, 4)],
    customClause: '',
    preferences: { stampRequired: true, stampType: 'E-stamp', registration: false, physicalCopy: false, deliveryAddress: '' },
    uploads: {
      pan: null as File | null,
      aadhar: null as File | null,
      electricity: null as File | null,
    }
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const pricing = useMemo(() => {
    const base = 499;
    const stamp = formData.preferences.stampRequired ? 500 : 0;
    const delivery = formData.preferences.physicalCopy ? 150 : 0;
    const registration = formData.preferences.registration ? 1500 : 0;
    return {
      service: base,
      stamp,
      delivery,
      registration,
      total: base + stamp + delivery + registration
    };
  }, [formData.preferences]);

  const isStepComplete = (step: number) => {
    if (step === 1) return !!(formData.owner.name && formData.owner.aadhar && formData.owner.relationshipName && formData.owner.address);
    if (step === 2) return !!(formData.tenant.name && formData.tenant.aadhar && formData.tenant.relationshipName && formData.tenant.address);
    if (step === 3) return !!(formData.property.address && formData.property.pincode);
    if (step === 4) return formData.clauses.length > 0 && !!formData.terms.startDate;
    if (step === 6) return !!(formData.uploads.aadhar && formData.uploads.pan);
    return true;
  };

  const handleFileUpload = (type: 'pan' | 'aadhar' | 'electricity', file: File) => {
    setFormData(prev => ({
      ...prev,
      uploads: { ...prev.uploads, [type]: file }
    }));
    toast({ title: "File Uploaded", description: `${type.toUpperCase()} attached successfully.` });
  };

  const addCustomClause = () => {
    if (!formData.customClause.trim()) return;
    setFormData(prev => ({
      ...prev,
      clauses: [...prev.clauses, prev.customClause],
      customClause: ''
    }));
  };

  const removeClause = (index: number) => {
    setFormData(prev => ({
      ...prev,
      clauses: prev.clauses.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    toast({
      title: "Agreement Processed",
      description: "Your application has been received and is being legally vetted.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="container py-40 px-4 max-w-4xl text-center">
        <div className="bg-white rounded-[3rem] p-16 shadow-2xl border-2 border-emerald-50">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="w-12 h-12 text-emerald-600" />
          </div>
          <h1 className="text-4xl font-black font-headline mb-4">Agreement Successfully Submitted</h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
            Our legal team has received your application. A digitally signed draft will be shared within 60 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="h-14 px-10 rounded-2xl font-bold text-lg gap-2">
              Track Status <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="h-14 px-10 rounded-2xl font-bold text-lg">
              Download Invoice
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           Navneet Legal Document Ecosystem
        </Badge>
        <h1 className="text-5xl font-black font-headline mb-2 text-slate-900 tracking-tight">Rental Agreement <span className="text-primary">Drafting Engine</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
          Legally compliant, state-specific agreements with E-stamp and digital signature integration.
        </p>
      </div>

      <div className="flex justify-between items-center mb-16 max-w-5xl mx-auto relative px-4 overflow-x-auto pb-4 sm:pb-0">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
        {STEPS.map((step) => (
          <div key={step.id} className="flex flex-col items-center gap-3 bg-background px-2 shrink-0">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
              currentStep >= step.id ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20' : 'bg-white border-slate-100 text-slate-300'
            }`}>
              {currentStep > step.id ? <Check className="w-6 h-6" /> : <step.icon className="w-5 h-5" />}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${currentStep >= step.id ? 'text-primary' : 'text-slate-400'}`}>
              {step.title}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-10">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
            <CardHeader className="bg-slate-50 border-b p-10">
              <CardTitle className="text-3xl font-black font-headline text-slate-900">
                Step {currentStep}: {STEPS.find(s => s.id === currentStep)?.title}
              </CardTitle>
              <CardDescription className="text-lg">Enter accurate data for a legally binding contract.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              {currentStep === 1 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Owner Full Name</Label>
                      <Input placeholder="Legal Name" value={formData.owner.name} onChange={(e) => setFormData({...formData, owner: {...formData.owner, name: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Aadhaar Number</Label>
                      <Input placeholder="12-digit UID" value={formData.owner.aadhar} onChange={(e) => setFormData({...formData, owner: {...formData.owner, aadhar: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Relationship Type</Label>
                      <Select onValueChange={(v) => setFormData({...formData, owner: {...formData.owner, relationshipType: v}})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          {RELATIONSHIP_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Relative's Name</Label>
                      <Input placeholder="Father / Husband / Spouse Name" value={formData.owner.relationshipName} onChange={(e) => setFormData({...formData, owner: {...formData.owner, relationshipName: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile (OTP Verified)</Label>
                      <Input placeholder="+91 XXXXX XXXXX" value={formData.owner.mobile} onChange={(e) => setFormData({...formData, owner: {...formData.owner, mobile: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Age</Label>
                      <Input type="number" placeholder="Years" value={formData.owner.age} onChange={(e) => setFormData({...formData, owner: {...formData.owner, age: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Permanent Address</Label>
                    <Textarea placeholder="Full residential address of the owner" value={formData.owner.address} onChange={(e) => setFormData({...formData, owner: {...formData.owner, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Tenant Full Name</Label>
                      <Input placeholder="Legal Name" value={formData.tenant.name} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, name: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Aadhaar Number</Label>
                      <Input placeholder="12-digit UID" value={formData.tenant.aadhar} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, aadhar: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Relationship Type</Label>
                      <Select onValueChange={(v) => setFormData({...formData, tenant: {...formData.tenant, relationshipType: v}})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          {RELATIONSHIP_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Relative's Name</Label>
                      <Input placeholder="Father / Husband / Spouse Name" value={formData.tenant.relationshipName} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, relationshipName: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile (OTP Verified)</Label>
                      <Input placeholder="+91 XXXXX XXXXX" value={formData.tenant.mobile} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, mobile: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Occupation</Label>
                      <Input placeholder="e.g. Software Engineer" value={formData.tenant.occupation} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, occupation: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Current Residential Address</Label>
                    <Textarea placeholder="Address where the tenant is currently residing" value={formData.tenant.address} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-right-4">
                  <div className="space-y-3 col-span-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Leased Property Full Address</Label>
                    <Textarea placeholder="Unit No, Building, Street, Area" value={formData.property.address} onChange={(e) => setFormData({...formData, property: {...formData.property, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">City</Label>
                    <Input placeholder="City" value={formData.property.city} onChange={(e) => setFormData({...formData, property: {...formData.property, city: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Pincode</Label>
                    <Input placeholder="6-digit" value={formData.property.pincode} onChange={(e) => setFormData({...formData, property: {...formData.property, pincode: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Agreement Start Date</Label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                        <Input type="date" value={formData.terms.startDate} onChange={(e) => setFormData({...formData, terms: {...formData.terms, startDate: e.target.value}})} className="h-14 rounded-2xl pl-12" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Monthly Rent (₹)</Label>
                      <Input type="number" placeholder="Rent Amount" value={formData.terms.rent} onChange={(e) => setFormData({...formData, terms: {...formData.terms, rent: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                  </div>

                  <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10">
                    <h4 className="font-black text-xl mb-6 flex items-center gap-2"><Sparkles className="w-6 h-6 text-primary" /> Select Standard Clauses</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {STANDARD_CLAUSES.map((clause, i) => (
                        <div key={i} className="flex items-start space-x-3 p-4 bg-white rounded-2xl border hover:border-primary transition-all cursor-pointer">
                          <Checkbox 
                            id={`clause-${i}`} 
                            checked={formData.clauses.includes(clause)} 
                            onCheckedChange={(checked) => {
                              if (checked) setFormData(p => ({...p, clauses: [...p.clauses, clause]}));
                              else setFormData(p => ({...p, clauses: p.clauses.filter(c => c !== clause)}));
                            }}
                          />
                          <Label htmlFor={`clause-${i}`} className="text-xs leading-relaxed cursor-pointer font-medium">{clause}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Add Custom Clause</Label>
                    <div className="flex gap-4">
                      <Textarea 
                        placeholder="Type your own terms here..." 
                        value={formData.customClause} 
                        onChange={(e) => setFormData({...formData, customClause: e.target.value})}
                        className="rounded-2xl"
                      />
                      <Button onClick={addCustomClause} className="h-auto px-6 rounded-2xl shrink-0"><Plus className="w-6 h-6" /></Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Agreement Clause Set ({formData.clauses.length})</Label>
                    <div className="space-y-3">
                      {formData.clauses.map((c, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 group">
                          <p className="text-sm font-medium pr-4">{i + 1}. {c}</p>
                          <Button variant="ghost" size="icon" onClick={() => removeClause(i)} className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 border-2 rounded-[2.5rem] bg-slate-50 space-y-6">
                      <h4 className="font-black text-xl">Stamp Paper Preference</h4>
                      <div className="flex items-center justify-between">
                        <Label className="font-bold">Digital E-stamp</Label>
                        <Switch checked={formData.preferences.stampType === 'Physical'} onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, stampType: c ? 'Physical' : 'E-stamp'}})} />
                        <Label className="font-bold">Physical Paper</Label>
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase leading-relaxed font-bold">
                        * Physical stamps are delivered to your doorstep in 3–5 business days.
                      </p>
                    </div>
                    <div className="p-8 border-2 rounded-[2.5rem] bg-slate-50 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-black text-xl text-slate-600">Govt. Registration</h4>
                        <Switch checked={formData.preferences.registration} onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, registration: c}})} />
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase leading-relaxed font-bold">
                        * Optional for 11-month agreements. Highly recommended for legal admissibility.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 6 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { id: 'aadhar', label: 'Tenant Aadhaar Card', icon: FileSearch },
                      { id: 'pan', label: 'Tenant PAN Card', icon: User },
                      { id: 'electricity', label: 'Electricity Bill', icon: Building2 }
                    ].map((slot) => (
                      <div key={slot.id} className="relative">
                        <div className={`p-8 border-2 border-dashed rounded-[2rem] text-center transition-all ${formData.uploads[slot.id as keyof typeof formData.uploads] ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-slate-50 hover:border-primary'}`}>
                          <input 
                            type="file" 
                            className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                            accept=".pdf,.jpg,.png"
                            onChange={(e) => e.target.files?.[0] && handleFileUpload(slot.id as any, e.target.files[0])}
                          />
                          {formData.uploads[slot.id as keyof typeof formData.uploads] ? (
                            <div className="flex flex-col items-center">
                              <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-2" />
                              <span className="text-[10px] font-black uppercase text-emerald-700 truncate w-full">{(formData.uploads[slot.id as keyof typeof formData.uploads] as File).name}</span>
                            </div>
                          ) : (
                            <>
                              <slot.icon className="w-10 h-10 text-slate-400 mx-auto mb-4" />
                              <span className="text-xs font-black uppercase tracking-widest leading-tight block">{slot.label}</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4 items-center">
                    <ShieldCheck className="w-8 h-8 text-primary" />
                    <p className="text-xs text-blue-700 font-medium">All uploaded documents are encrypted and shared only with our panel of legal vetting advocates.</p>
                  </div>
                </div>
              )}

              {currentStep === 7 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="p-10 bg-slate-900 text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-[100px]" />
                    <div className="relative z-10">
                      <h3 className="text-3xl font-black font-headline mb-8 flex items-center gap-3">
                        <CreditCard className="w-8 h-8 text-accent" /> Cost Architecture
                      </h3>
                      <div className="space-y-6">
                        <div className="flex justify-between items-center text-lg">
                          <span className="text-slate-400 font-medium">Professional Drafting Fee</span>
                          <span className="font-black">₹ {pricing.service}</span>
                        </div>
                        {formData.preferences.stampRequired && (
                          <div className="flex justify-between items-center text-lg">
                            <span className="text-slate-400 font-medium">Stamp Duty Cost</span>
                            <span className="font-black">₹ {pricing.stamp}</span>
                          </div>
                        )}
                        {formData.preferences.registration && (
                          <div className="flex justify-between items-center text-lg text-accent">
                            <span className="font-medium">Govt. Registration Service</span>
                            <span className="font-black">₹ {pricing.registration}</span>
                          </div>
                        )}
                        <Separator className="bg-white/10 my-6" />
                        <div className="flex justify-between items-center text-4xl font-black">
                          <span>Final Amount</span>
                          <span className="text-primary">₹ {pricing.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <Button 
                      variant="outline"
                      className="w-full h-14 rounded-xl border-2 border-primary/20 text-primary font-black gap-2"
                      onClick={() => setIsPreviewOpen(true)}
                    >
                      <Eye className="w-5 h-5" /> Review Draft Agreement (PDF)
                    </Button>
                    <Button 
                      className="w-full h-20 rounded-[2rem] text-2xl font-black gap-3 shadow-2xl shadow-primary/30" 
                      onClick={() => {
                        setIsPaymentComplete(true);
                        toast({ title: "Payment Successful", description: "You can now submit your final agreement." });
                      }}
                      disabled={isPaymentComplete}
                    >
                      {isPaymentComplete ? <><Check className="w-8 h-8" /> Payment Verified</> : <><Banknote className="w-8 h-8" /> Proceed to Payment</>}
                    </Button>
                    <p className="text-center text-[10px] text-muted-foreground uppercase font-black tracking-widest">* Secure payment via Navneet FinTech gateway</p>
                  </div>
                </div>
              )}

              <div className="pt-12 border-t flex gap-6">
                <Button 
                  variant="outline" 
                  className="flex-1 h-16 rounded-2xl text-lg font-black gap-2 border-2" 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="w-5 h-5" /> Back
                </Button>
                {currentStep === STEPS.length ? (
                  <Button 
                    className="flex-[2] h-16 rounded-2xl text-lg font-black gap-2 shadow-2xl shadow-primary/30 transition-all"
                    onClick={handleSubmit}
                    disabled={!isPaymentComplete}
                  >
                    Generate Final Agreement <Sparkles className="w-6 h-6 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    className="flex-[2] h-16 rounded-2xl text-lg font-black gap-2 shadow-2xl shadow-primary/30 transition-all active:scale-95" 
                    onClick={nextStep}
                    disabled={!isStepComplete(currentStep)}
                  >
                    Continue to Next Step <ChevronRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <aside className="lg:col-span-4 space-y-8 sticky top-32">
          <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="bg-primary text-white p-8">
              <CardTitle className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
                <FileText className="w-6 h-6 text-accent" /> Drafting Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Cost</span>
                  <span className="text-2xl font-black text-primary">₹ {pricing.total}</span>
                </div>
                
                <div className="space-y-4">
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Draft Verification Progress</p>
                  <div className="space-y-2">
                    {[1, 2, 3, 4, 6].map(s => (
                      <div key={s} className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${isStepComplete(s) ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-300'}`}>
                          {isStepComplete(s) && <Check className="w-2.5 h-2.5" />}
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${isStepComplete(s) ? 'text-slate-900' : 'text-slate-400'}`}>
                          {STEPS.find(st => st.id === s)?.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <Button 
                    variant="outline" 
                    className="w-full h-12 rounded-xl font-black text-primary border-primary/20 hover:bg-primary/5 gap-2"
                    onClick={() => setIsPreviewOpen(true)}
                  >
                    <Eye className="w-4 h-4" /> Preview Agreement (PDF)
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2rem] p-8 bg-slate-900 text-white group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <div className="relative z-10">
              <h4 className="text-xl font-black mb-4 flex items-center gap-3">
                <Clock className="w-6 h-6 text-accent" /> Delivery Guarantee
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-black">AI Vetting</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Instant Generation</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-black">Doorstep Delivery</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">3–5 Business Days</p>
                  </div>
                </li>
              </ul>
            </div>
          </Card>
        </aside>
      </div>

      {/* PDF Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] p-0 border-none shadow-2xl">
          <div className="bg-slate-900 p-8 text-white sticky top-0 z-20 flex justify-between items-center">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black flex items-center gap-3">
                <FileText className="w-8 h-8 text-accent" /> Document Preview Engine
              </DialogTitle>
              <DialogDescription className="text-white/60">Professional legal draft based on current Indian rental laws.</DialogDescription>
            </DialogHeader>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 gap-2">
              <Download className="w-4 h-4" /> Download PDF
            </Button>
          </div>
          
          <div className="p-12 bg-slate-50">
            <div className="bg-white p-12 shadow-2xl rounded-sm min-h-[1000px] font-serif text-slate-800 space-y-10 border border-slate-200 mx-auto max-w-[800px]">
              <div className="text-center space-y-2 border-b-4 border-slate-900 pb-10">
                <h2 className="text-3xl font-black uppercase tracking-tighter">Residential Lease Agreement</h2>
                <p className="text-sm font-bold uppercase tracking-widest">State of Indian Jurisdiction - 2024</p>
              </div>

              <div className="space-y-6 text-sm leading-relaxed text-justify">
                <p>
                  This Lease Agreement is made on this <span className="font-bold">{formData.terms.startDate ? new Date(formData.terms.startDate).toLocaleDateString() : new Date().toLocaleDateString()}</span>, by and between:
                </p>
                
                <div className="p-6 bg-slate-50 border-l-4 border-primary italic">
                  <p><strong>OWNER / LESSOR:</strong></p>
                  <p>
                    {formData.owner.name || "[NAME]"}, {formData.owner.relationshipType} of {formData.owner.relationshipName || "[RELATION]"}, 
                    residing at <span className="font-bold">{formData.owner.address || "[OWNER PERMANENT ADDRESS]"}</span>, 
                    Aadhaar: {formData.owner.aadhar || "[UID]"}.
                  </p>
                </div>

                <p className="text-center font-bold">AND</p>

                <div className="p-6 bg-slate-50 border-l-4 border-primary italic">
                  <p><strong>TENANT / LESSEE:</strong></p>
                  <p>
                    {formData.tenant.name || "[NAME]"}, {formData.tenant.relationshipType} of {formData.tenant.relationshipName || "[RELATION]"}, 
                    currently residing at <span className="font-bold">{formData.tenant.address || "[TENANT CURRENT ADDRESS]"}</span>, 
                    Aadhaar: {formData.tenant.aadhar || "[UID]"}, Occupation: {formData.tenant.occupation || "[OCCUPATION]"}.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold uppercase border-b pb-2">1. The Premises</h4>
                  <p>The Lessor hereby leases to the Lessee the residential property located at <span className="font-bold">{formData.property.address || "[PROPERTY ADDRESS]"}</span>, city of {formData.property.city || "[CITY]"}, pincode {formData.property.pincode || "[PIN]"}.</p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold uppercase border-b pb-2">2. Term and Rent</h4>
                  <p>The lease term shall be for <span className="font-bold">{formData.terms.duration}</span> starting from <span className="font-bold">{formData.terms.startDate || "[DATE]"}</span>. The Lessee shall pay a monthly rent of <span className="font-bold">₹ {formData.terms.rent || "[RENT]"}</span> and a security deposit of ₹ {formData.terms.deposit || "[DEPOSIT]"}.</p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold uppercase border-b pb-2">3. Legal Clauses & Conditions</h4>
                  <ul className="list-decimal pl-5 space-y-3">
                    {formData.clauses.map((clause, idx) => (
                      <li key={idx} className="pl-2">{clause}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-20 grid grid-cols-2 gap-20">
                  <div className="border-t border-slate-900 pt-4 text-center">
                    <p className="font-bold">(Signature of Lessor)</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Landlord</p>
                  </div>
                  <div className="border-t border-slate-900 pt-4 text-center">
                    <p className="font-bold">(Signature of Lessee)</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Tenant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter className="p-8 bg-slate-100 border-t sticky bottom-0 z-20">
            <Button className="w-full h-14 rounded-2xl font-black text-lg" onClick={() => setIsPreviewOpen(false)}>
              Back to Drafting Console
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
