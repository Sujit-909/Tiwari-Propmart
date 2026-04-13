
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
  Calendar as CalendarIcon,
  ShieldAlert,
  Headphones,
  Mail,
  Phone,
  Loader2,
  Bot
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';
import { generateRentalClauses } from '@/ai/flows/generate-rental-clauses';

const STEPS = [
  { id: 1, title: 'Owner Details', icon: User },
  { id: 2, title: 'Tenant Details', icon: Smartphone },
  { id: 3, title: 'Property Details', icon: Building2 },
  { id: 4, title: 'Terms & Clauses', icon: PenTool },
  { id: 5, title: 'Preferences', icon: FileText },
  { id: 6, title: 'Upload Documents', icon: Upload },
  { id: 7, title: 'Payment', icon: Banknote },
];

const STANDARD_CLAUSES = [
  "The tenant shall pay the rent on or before the due date specified.",
  "A late fee of ₹500 per week shall apply for delayed rent payments.",
  "The tenant shall not make any structural changes to the property without written consent.",
  "The security deposit shall be refunded within 15 days of vacation after deducting painting charges.",
  "The owner has the right to inspect the property with a 24-hour prior notice.",
  "Tenant is responsible for minor repairs like bulb changes and tap washers.",
  "The premises shall be used for residential purposes only.",
  "Lock-in period applies to both parties as specified in the terms."
];

const RELATIONSHIP_TYPES = ["Husband", "Father", "Son", "Wife", "Mother", "Daughter", "Other"];

export default function RentalAgreementPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isExpertDialogOpen, setIsExpertDialogOpen] = useState(false);
  
  // AI Clause states
  const [aiQuery, setAiQuery] = useState('');
  const [isGeneratingClauses, setIsGeneratingClauses] = useState(false);
  const [suggestedClauses, setSuggestedClauses] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    owner: { name: '', mobile: '', email: '', address: '', pan: '', age: '', relationshipType: '', relationshipName: '', aadhar: '' },
    tenant: { name: '', mobile: '', email: '', address: '', occupation: '', age: '', relationshipType: '', relationshipName: '', aadhar: '' },
    property: { type: 'Flat', address: '', city: '', pincode: '', furnishing: 'Semi-furnished', parking: true },
    terms: { 
      rent: '', 
      deposit: '', 
      maintenance: '', 
      advance: '',
      paymentMode: 'Online',
      rentDueDate: '5th',
      startDate: '', 
      duration: '11 months', 
      lockIn: '3 months', 
      notice: '1 month',
      increaseClause: '10%'
    },
    policies: {
      subletting: false,
      pets: false,
      smoking: false,
      damageLiability: true,
      utilities: 'Tenant is responsible for electricity and water charges as per meter readings.'
    },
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
    if (step === 4) return !!(formData.terms.rent && formData.terms.deposit && formData.terms.startDate);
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

  const handleAiGenerate = async () => {
    if (!aiQuery.trim()) return;
    setIsGeneratingClauses(true);
    try {
      const result = await generateRentalClauses({ query: aiQuery });
      setSuggestedClauses(result.suggestedClauses);
      toast({ title: "Clauses Generated", description: "AI has drafted suggested terms for your review." });
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Generation Failed", description: "Could not generate clauses at this time." });
    } finally {
      setIsGeneratingClauses(false);
    }
  };

  const addAiClause = (clause: string) => {
    setFormData(prev => ({
      ...prev,
      clauses: [...prev.clauses, clause]
    }));
    setSuggestedClauses(prev => prev.filter(c => c !== clause));
    toast({ title: "Clause Added", description: "AI suggestion added to your agreement." });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    toast({
      title: "Agreement Processed",
      description: "Your application has been received and is being legally vetted.",
    });
  };

  const handleExpertConsultSubmit = () => {
    toast({
      title: "Expert Assistance Requested",
      description: "Our legal panel advisor will contact you within the selected time slot.",
    });
    setIsExpertDialogOpen(false);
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
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
        <div className="text-center md:text-left">
          <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
             Navneet Legal Document Ecosystem
          </Badge>
          <h1 className="text-5xl font-black font-headline mb-2 text-slate-900 tracking-tight">Create Your <span className="text-primary">Rental Agreement</span></h1>
          <p className="text-muted-foreground text-xl max-w-2xl font-light">
            Fast, legally compliant agreements with expert assistance and digital signature integration.
          </p>
        </div>
        <Button 
          variant="outline" 
          className="h-14 px-8 rounded-2xl font-black text-primary border-primary/20 bg-primary/5 hover:bg-primary/10 gap-3"
          onClick={() => setIsExpertDialogOpen(true)}
        >
          <Headphones className="w-5 h-5" /> Consult with Expert
        </Button>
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
              <CardDescription className="text-lg">Fill in the details to generate your AI-optimized legal contract.</CardDescription>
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
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Guardian / Spouse Name</Label>
                      <Input placeholder="Father / Husband / Spouse Name" value={formData.owner.relationshipName} onChange={(e) => setFormData({...formData, owner: {...formData.owner, relationshipName: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile (OTP Verified)</Label>
                      <Input placeholder="+91 XXXXX XXXXX" value={formData.owner.mobile} onChange={(e) => setFormData({...formData, owner: {...formData.owner, mobile: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">PAN Number (Optional)</Label>
                      <Input placeholder="ABCDE1234F" value={formData.owner.pan} onChange={(e) => setFormData({...formData, owner: {...formData.owner, pan: e.target.value.toUpperCase()}})} className="h-14 rounded-2xl uppercase" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Permanent Address</Label>
                    <Textarea placeholder="Full residential address of the owner as per legal records" value={formData.owner.address} onChange={(e) => setFormData({...formData, owner: {...formData.owner, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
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
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Guardian / Spouse Name</Label>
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
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Type</Label>
                      <Select defaultValue={formData.property.type} onValueChange={(v) => setFormData({...formData, property: {...formData.property, type: v}})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Flat">Flat / Apartment</SelectItem>
                          <SelectItem value="House">Independent House</SelectItem>
                          <SelectItem value="PG">PG / Co-living</SelectItem>
                          <SelectItem value="Commercial">Commercial Office</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Furnishing Status</Label>
                      <Select defaultValue={formData.property.furnishing} onValueChange={(v) => setFormData({...formData, property: {...formData.property, furnishing: v}})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Unfurnished">Unfurnished</SelectItem>
                          <SelectItem value="Semi-furnished">Semi-furnished</SelectItem>
                          <SelectItem value="Fully-furnished">Fully-furnished</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Leased Property Address</Label>
                    <Textarea placeholder="Full address of the property being rented" value={formData.property.address} onChange={(e) => setFormData({...formData, property: {...formData.property, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">City</Label>
                      <Input placeholder="City" value={formData.property.city} onChange={(e) => setFormData({...formData, property: {...formData.property, city: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Pincode</Label>
                      <Input placeholder="6-digit" value={formData.property.pincode} onChange={(e) => setFormData({...formData, property: {...formData.property, pincode: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-right-4">
                  {/* Rent & Financials */}
                  <div className="space-y-6">
                    <h4 className="text-xl font-black text-slate-900 flex items-center gap-2 border-l-4 border-primary pl-4">
                      <Banknote className="w-6 h-6 text-primary" /> Rent & Financial Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Monthly Rent (₹)</Label>
                        <Input type="number" placeholder="Rent" value={formData.terms.rent} onChange={(e) => setFormData({...formData, terms: {...formData.terms, rent: e.target.value}})} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Security Deposit (₹)</Label>
                        <Input type="number" placeholder="Deposit" value={formData.terms.deposit} onChange={(e) => setFormData({...formData, terms: {...formData.terms, deposit: e.target.value}})} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Advance Amount (₹)</Label>
                        <Input type="number" placeholder="Advance" value={formData.terms.advance} onChange={(e) => setFormData({...formData, terms: {...formData.terms, advance: e.target.value}})} className="h-12 rounded-xl" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Maintenance (₹)</Label>
                        <Input type="number" placeholder="Maintenance" value={formData.terms.maintenance} onChange={(e) => setFormData({...formData, terms: {...formData.terms, maintenance: e.target.value}})} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Payment Mode</Label>
                        <Select defaultValue={formData.terms.paymentMode} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, paymentMode: v}})}>
                          <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Online">Online Transfer</SelectItem>
                            <SelectItem value="Cash">Cash</SelectItem>
                            <SelectItem value="Bank Transfer">Bank Transfer / Cheque</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Rent Due Date</Label>
                        <Select defaultValue={formData.terms.rentDueDate} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, rentDueDate: v}})}>
                          <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1st">1st of month</SelectItem>
                            <SelectItem value="5th">5th of month</SelectItem>
                            <SelectItem value="7th">7th of month</SelectItem>
                            <SelectItem value="10th">10th of month</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Agreement Schedule */}
                  <div className="space-y-6">
                    <h4 className="text-xl font-black text-slate-900 flex items-center gap-2 border-l-4 border-primary pl-4">
                      <CalendarIcon className="w-6 h-6 text-primary" /> Agreement Schedule & Terms
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Start Date</Label>
                        <Input type="date" value={formData.terms.startDate} onChange={(e) => setFormData({...formData, terms: {...formData.terms, startDate: e.target.value}})} className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Agreement Duration</Label>
                        <Select defaultValue={formData.terms.duration} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, duration: v}})}>
                          <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="11 months">11 Months</SelectItem>
                            <SelectItem value="22 months">22 Months</SelectItem>
                            <SelectItem value="33 months">33 Months</SelectItem>
                            <SelectItem value="5 years">5 Years</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Lock-in Period</Label>
                        <Select defaultValue={formData.terms.lockIn} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, lockIn: v}})}>
                          <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="No lock-in">No Lock-in</SelectItem>
                            <SelectItem value="3 months">3 Months</SelectItem>
                            <SelectItem value="6 months">6 Months</SelectItem>
                            <SelectItem value="12 months">12 Months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Notice Period</Label>
                        <Select defaultValue={formData.terms.notice} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, notice: v}})}>
                          <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1 month">1 Month</SelectItem>
                            <SelectItem value="2 months">2 Months</SelectItem>
                            <SelectItem value="3 months">3 Months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase text-muted-foreground">Rent Increase Clause (%)</Label>
                        <Select defaultValue={formData.terms.increaseClause} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, increaseClause: v}})}>
                          <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="No increase">None</SelectItem>
                            <SelectItem value="5%">5% Annual</SelectItem>
                            <SelectItem value="10%">10% Annual</SelectItem>
                            <SelectItem value="15%">15% Annual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Policies & Clauses */}
                  <div className="space-y-6">
                    <h4 className="text-xl font-black text-slate-900 flex items-center gap-2 border-l-4 border-primary pl-4">
                      <ShieldAlert className="w-6 h-6 text-primary" /> Property Policies
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-8 rounded-[2rem] border">
                      <div className="flex items-center justify-between">
                        <Label className="font-bold">Subletting Allowed</Label>
                        <Switch checked={formData.policies.subletting} onCheckedChange={(c) => setFormData({...formData, policies: {...formData.policies, subletting: c}})} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="font-bold">Pets Allowed</Label>
                        <Switch checked={formData.policies.pets} onCheckedChange={(c) => setFormData({...formData, policies: {...formData.policies, pets: c}})} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="font-bold">Smoking Allowed</Label>
                        <Switch checked={formData.policies.smoking} onCheckedChange={(c) => setFormData({...formData, policies: {...formData.policies, smoking: c}})} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="font-bold">Damage Liability Clause</Label>
                        <Switch checked={formData.policies.damageLiability} onCheckedChange={(c) => setFormData({...formData, policies: {...formData.policies, damageLiability: c}})} />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-bold uppercase text-muted-foreground">Utility Payment Terms</Label>
                      <Textarea value={formData.policies.utilities} onChange={(e) => setFormData({...formData, policies: {...formData.policies, utilities: e.target.value}})} className="rounded-xl" />
                    </div>
                  </div>

                  {/* AI Clause Generator */}
                  <div className="space-y-6 p-8 bg-primary/5 rounded-[2.5rem] border-2 border-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                      <Bot className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-primary" />
                        <h4 className="text-xl font-black text-slate-900">AI Clause Generator</h4>
                      </div>
                      <p className="text-sm text-slate-600 font-medium">Describe any specific house rules or conditions, and our AI will draft professional clauses for you.</p>
                      
                      <div className="flex gap-4">
                        <Input 
                          placeholder="e.g. Restrictions on loud music after 10 PM and terrace access..." 
                          value={aiQuery}
                          onChange={(e) => setAiQuery(e.target.value)}
                          className="h-14 rounded-2xl text-base shadow-sm"
                        />
                        <Button 
                          onClick={handleAiGenerate} 
                          disabled={isGeneratingClauses || !aiQuery.trim()}
                          className="h-14 px-8 rounded-2xl font-bold gap-2"
                        >
                          {isGeneratingClauses ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                          Draft Clauses
                        </Button>
                      </div>

                      {suggestedClauses.length > 0 && (
                        <div className="space-y-4 animate-in slide-in-from-top-4 duration-500">
                          <p className="text-[10px] font-black uppercase text-primary tracking-widest">Suggested AI Clauses</p>
                          <div className="space-y-3">
                            {suggestedClauses.map((clause, i) => (
                              <Card key={i} className="p-4 border-none shadow-sm bg-white rounded-2xl flex items-start justify-between gap-4 group">
                                <p className="text-sm text-slate-700 leading-relaxed italic">"{clause}"</p>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  onClick={() => addAiClause(clause)}
                                  className="text-primary font-bold hover:bg-primary/10 rounded-xl"
                                >
                                  Add to Agreement
                                </Button>
                              </Card>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Standard Clauses Selection */}
                  <div className="space-y-10">
                    <div className="space-y-6">
                      <h4 className="text-xl font-black text-slate-900 flex items-center gap-2 border-l-4 border-primary pl-4">
                        <PenTool className="w-6 h-6 text-primary" /> Select Standard Clauses
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {STANDARD_CLAUSES.map((clause, i) => (
                          <div key={i} className="flex items-start space-x-3 p-4 bg-white rounded-2xl border hover:border-primary transition-all cursor-pointer">
                            <Checkbox 
                              id={`clause-${i}`} 
                              checked={formData.clauses.includes(clause)} 
                              onCheckedChange={(checked) => {
                                if (checked) setFormData(prev => ({...prev, clauses: [...prev.clauses, clause]}));
                                else setFormData(prev => ({...prev, clauses: prev.clauses.filter(c => c !== clause)}));
                              }}
                            />
                            <Label htmlFor={`clause-${i}`} className="text-xs leading-relaxed cursor-pointer font-medium">{clause}</Label>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        <Input placeholder="Type custom clause..." value={formData.customClause} onChange={(e) => setFormData({...formData, customClause: e.target.value})} className="h-12 rounded-xl" />
                        <Button onClick={addCustomClause} size="icon" className="h-12 w-12 rounded-xl"><Plus /></Button>
                      </div>
                    </div>

                    {/* Active Clauses List (Dynamic Review) */}
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-dashed space-y-6">
                      <h4 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" /> Active Clauses Review
                      </h4>
                      <div className="space-y-3">
                        {formData.clauses.map((clause, idx) => (
                          <div key={idx} className="flex items-start justify-between p-4 bg-white border rounded-2xl group animate-in fade-in zoom-in-95">
                            <div className="flex gap-3">
                              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center shrink-0 font-bold mt-0.5">{idx + 1}</span>
                              <p className="text-xs text-slate-600 leading-relaxed pr-4 font-medium">{clause}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => removeClause(idx)} className="h-8 w-8 text-slate-300 hover:text-destructive hover:bg-destructive/10 shrink-0">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                        {formData.clauses.length === 0 && (
                          <div className="text-center py-6">
                            <p className="text-sm text-muted-foreground italic">No clauses selected. Add from above to populate agreement.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Stamp Paper Preferences */}
                    <div className="p-10 border-2 rounded-[3rem] bg-slate-50 space-y-8">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-black text-2xl text-slate-900">Stamp Paper</h4>
                          <Switch 
                            checked={formData.preferences.stampRequired} 
                            onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, stampRequired: c}})} 
                          />
                        </div>
                        <p className="text-xs text-muted-foreground font-medium">Required for legal enforceability and registration.</p>
                      </div>

                      {formData.preferences.stampRequired && (
                        <div className="space-y-6 animate-in slide-in-from-top-2 duration-300">
                          <div className="space-y-3">
                            <Label className="text-xs font-black uppercase tracking-widest text-slate-500">Select Stamp Type</Label>
                            <div className="grid grid-cols-2 gap-4">
                              <button 
                                onClick={() => setFormData({...formData, preferences: {...formData.preferences, stampType: 'E-stamp'}})}
                                className={`p-4 rounded-2xl border-2 transition-all text-left ${formData.preferences.stampType === 'E-stamp' ? 'border-primary bg-primary/5' : 'bg-white border-slate-100 opacity-60'}`}
                              >
                                <p className="font-black text-sm">E-stamp</p>
                                <p className="text-[10px] opacity-70">Instant Digital</p>
                              </button>
                              <button 
                                onClick={() => setFormData({...formData, preferences: {...formData.preferences, stampType: 'Physical'}})}
                                className={`p-4 rounded-2xl border-2 transition-all text-left ${formData.preferences.stampType === 'Physical' ? 'border-primary bg-primary/5' : 'bg-white border-slate-100 opacity-60'}`}
                              >
                                <p className="font-black text-sm">Physical</p>
                                <p className="text-[10px] opacity-70">Doorstep Delivery</p>
                              </button>
                            </div>
                          </div>
                          
                          {formData.preferences.stampType === 'Physical' && (
                            <div className="p-4 bg-amber-50 text-amber-700 rounded-2xl border border-amber-100 flex gap-3 items-center">
                              <Clock className="w-5 h-5 shrink-0" />
                              <p className="text-[10px] font-black leading-tight uppercase">Physical delivery in 3–5 business days</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Registration Preferences */}
                    <div className="p-10 border-2 rounded-[3rem] bg-slate-50 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between mb-6">
                          <h4 className="font-black text-2xl text-slate-900">Govt. Registration</h4>
                          <Switch 
                            checked={formData.preferences.registration} 
                            onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, registration: c}})} 
                          />
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed italic font-medium">
                          Registration provides the highest legal security. It is mandatory for residential leases exceeding 11 months in most Indian states.
                        </p>
                      </div>
                      
                      {formData.preferences.registration && (
                        <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-3">
                          <ShieldCheck className="w-5 h-5 text-primary" />
                          <p className="text-[10px] font-black text-primary uppercase">Expert Assistance Included</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 6 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { id: 'aadhar', label: 'Tenant Aadhaar', icon: FileSearch },
                      { id: 'pan', label: 'Tenant PAN', icon: User },
                      { id: 'electricity', label: 'Electricity Bill', icon: Building2 }
                    ].map((slot) => (
                      <div key={slot.id} className="relative group">
                        <div className={`p-10 border-2 border-dashed rounded-[3rem] text-center transition-all ${formData.uploads[slot.id as keyof typeof formData.uploads] ? 'border-emerald-500 bg-emerald-50 shadow-inner' : 'border-slate-200 bg-slate-50 hover:border-primary hover:bg-white'}`}>
                          <input 
                            type="file" 
                            className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                            accept=".pdf,.jpg,.png"
                            onChange={(e) => e.target.files?.[0] && handleFileUpload(slot.id as any, e.target.files[0])}
                          />
                          {formData.uploads[slot.id as keyof typeof formData.uploads] ? (
                            <div className="flex flex-col items-center">
                              <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-3" />
                              <span className="text-[10px] font-black uppercase text-emerald-700 truncate w-full">{(formData.uploads[slot.id as keyof typeof formData.uploads] as File).name}</span>
                            </div>
                          ) : (
                            <>
                              <slot.icon className="w-12 h-12 text-slate-400 mx-auto mb-4 group-hover:text-primary transition-colors" />
                              <span className="text-xs font-black uppercase tracking-widest leading-tight block">{slot.label}</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2rem] flex gap-6 items-center">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                    <div>
                      <h5 className="font-black text-primary text-sm mb-1 uppercase tracking-wider">Secure Verification Vault</h5>
                      <p className="text-xs text-blue-700 font-medium leading-relaxed">Your documents are encrypted and shared only with verified legal panel advocates for agreement vetting.</p>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 7 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="p-12 bg-slate-900 text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full -mr-40 -mt-40 blur-[120px]" />
                    <div className="relative z-10">
                      <h3 className="text-4xl font-black font-headline mb-10 flex items-center gap-4">
                        <CreditCard className="w-10 h-10 text-accent" /> Billing Architecture
                      </h3>
                      <div className="space-y-6">
                        <div className="flex justify-between items-center text-xl">
                          <span className="text-slate-400 font-medium">Drafting & Vetting Fee</span>
                          <span className="font-black">₹ {pricing.service}</span>
                        </div>
                        {formData.preferences.stampRequired && (
                          <div className="flex justify-between items-center text-xl">
                            <span className="text-slate-400 font-medium">Stamp Duty ({formData.preferences.stampType})</span>
                            <span className="font-black">₹ {pricing.stamp}</span>
                          </div>
                        )}
                        {formData.preferences.registration && (
                          <div className="flex justify-between items-center text-xl text-accent">
                            <span className="font-medium">Registration Facilitation</span>
                            <span className="font-black">₹ {pricing.registration}</span>
                          </div>
                        )}
                        <Separator className="bg-white/10 my-8" />
                        <div className="flex justify-between items-center text-5xl font-black">
                          <span>Total Payable</span>
                          <span className="text-primary tracking-tighter">₹ {pricing.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-6">
                    <Button 
                      variant="outline"
                      className="w-full h-16 rounded-2xl border-2 border-primary/20 text-primary font-black gap-3 text-lg"
                      onClick={() => setIsPreviewOpen(true)}
                    >
                      <Eye className="w-6 h-6" /> Review Final Legal Draft (PDF)
                    </Button>
                    <Button 
                      className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl shadow-primary/30 active:scale-95 transition-all" 
                      onClick={() => {
                        setIsPaymentComplete(true);
                        toast({ title: "Payment Verified", description: "You can now finalize your legal agreement." });
                      }}
                      disabled={isPaymentComplete}
                    >
                      {isPaymentComplete ? <><CheckCircle2 className="w-8 h-8" /> Transaction Verified</> : <><Banknote className="w-8 h-8" /> Secure Payment</>}
                    </Button>
                  </div>
                </div>
              )}

              <div className="pt-12 border-t flex gap-6">
                <Button 
                  variant="outline" 
                  className="flex-1 h-16 rounded-2xl text-lg font-black gap-3 border-2" 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="w-5 h-5" /> Back
                </Button>
                {currentStep === STEPS.length ? (
                  <Button 
                    className="flex-[2] h-16 rounded-2xl text-lg font-black gap-3 shadow-2xl shadow-primary/30 transition-all hover:scale-[1.02]"
                    onClick={handleSubmit}
                    disabled={!isPaymentComplete}
                  >
                    Publish Verified Agreement <Sparkles className="w-6 h-6" />
                  </Button>
                ) : (
                  <Button 
                    className="flex-[2] h-16 rounded-2xl text-lg font-black gap-3 shadow-2xl shadow-primary/30 transition-all active:scale-95" 
                    onClick={nextStep}
                    disabled={!isStepComplete(currentStep)}
                  >
                    Proceed to Next Step <ChevronRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <aside className="lg:col-span-4 space-y-8 sticky top-32">
          <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden">
            <CardHeader className="bg-primary text-white p-8">
              <CardTitle className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
                <FileText className="w-6 h-6 text-accent" /> Agreement Live Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Pricing Matrix</span>
                  <span className="text-2xl font-black text-primary">₹ {pricing.total}</span>
                </div>
                
                <div className="space-y-4">
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter mb-4">Vetting Status</p>
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 6].map(s => (
                      <div key={s} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isStepComplete(s) ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-300'}`}>
                          {isStepComplete(s) ? <Check className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${isStepComplete(s) ? 'text-slate-900' : 'text-slate-400'}`}>
                          {STEPS.find(st => st.id === s)?.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t space-y-4">
                  <Button 
                    variant="outline" 
                    className="w-full h-14 rounded-2xl font-black text-primary border-primary/20 hover:bg-primary/5 gap-3"
                    onClick={() => setIsPreviewOpen(true)}
                  >
                    <Eye className="w-5 h-5" /> Preview Draft
                  </Button>
                  <div className="p-4 bg-emerald-50 rounded-2xl flex gap-3 items-center border border-emerald-100">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <span className="text-[10px] font-black uppercase text-emerald-700 tracking-tighter">Legally Standardized Draft</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-primary/5 border-2 border-dashed border-primary/20">
            <div className="flex flex-col items-center text-center space-y-4">
              <Headphones className="w-12 h-12 text-primary" />
              <h4 className="text-xl font-black text-slate-900">Need Expert Help?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consult with our senior legal panel if you have complex requirements or multiple owners.
              </p>
              <Button 
                className="w-full h-12 rounded-xl font-bold bg-slate-900 text-white hover:bg-slate-800"
                onClick={() => setIsExpertDialogOpen(true)}
              >
                Talk to Legal Advisor
              </Button>
            </div>
          </Card>
        </aside>
      </div>

      {/* PDF Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto rounded-[3rem] p-0 border-none shadow-2xl">
          <div className="bg-slate-900 p-10 text-white sticky top-0 z-20 flex justify-between items-center shadow-xl">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-4">
                <FileText className="w-10 h-10 text-accent" /> Legal Drafting Engine
              </DialogTitle>
              <DialogDescription className="text-white/60 text-base">Standard Residential Lease Template - Revision 2024.1</DialogDescription>
            </DialogHeader>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 gap-3 h-12 rounded-xl">
              <Download className="w-5 h-5" /> Export PDF
            </Button>
          </div>
          
          <div className="p-16 bg-slate-100">
            <div className="bg-white p-16 shadow-2xl rounded-sm min-h-[1200px] font-serif text-slate-800 space-y-12 border border-slate-300 mx-auto max-w-[850px]">
              <div className="text-center space-y-3 border-b-8 border-slate-900 pb-12">
                <h2 className="text-4xl font-black uppercase tracking-tighter">Residential Lease Agreement</h2>
                <p className="text-md font-bold uppercase tracking-[0.2em] text-slate-500">Government of India Standard Compliance</p>
              </div>

              <div className="space-y-8 text-md leading-relaxed text-justify">
                <p>
                  This Lease Agreement ("Agreement") is executed on this <span className="font-bold border-b border-slate-400">{formData.terms.startDate ? new Date(formData.terms.startDate).toLocaleDateString() : "[DATE]"}</span>, between:
                </p>
                
                <div className="p-8 bg-slate-50 border-l-8 border-primary rounded-r-2xl italic">
                  <p className="font-black text-slate-900 not-italic mb-2 uppercase tracking-widest text-xs">Owner (Lessor):</p>
                  <p className="text-lg">
                    {formData.owner.name || "[LANDLORD NAME]"}, aged {formData.owner.age || "[AGE]"}, {formData.owner.relationshipType} of {formData.owner.relationshipName || "[RELATION]"}, 
                    residing at <span className="font-bold">{formData.owner.address || "[PERMANENT ADDRESS]"}</span>, 
                    holding Aadhaar No: {formData.owner.aadhar || "[UID]"}.
                  </p>
                </div>

                <p className="text-center font-black uppercase tracking-widest text-slate-400">AND</p>

                <div className="p-8 bg-slate-50 border-l-8 border-primary rounded-r-2xl italic">
                  <p className="font-black text-slate-900 not-italic mb-2 uppercase tracking-widest text-xs">Tenant (Lessee):</p>
                  <p className="text-lg">
                    {formData.tenant.name || "[TENANT NAME]"}, aged {formData.tenant.age || "[AGE]"}, {formData.tenant.relationshipType} of {formData.tenant.relationshipName || "[RELATION]"}, 
                    currently residing at <span className="font-bold">{formData.tenant.address || "[CURRENT ADDRESS]"}</span>, 
                    holding Aadhaar No: {formData.tenant.aadhar || "[UID]"}, Occupation: {formData.tenant.occupation || "[OCCUPATION]"}.
                  </p>
                </div>

                <div className="space-y-6">
                  <h4 className="font-black uppercase border-b-2 border-slate-200 pb-3 text-lg">1. The Premises</h4>
                  <p>The Lessor hereby leases to the Lessee the {formData.property.furnishing} {formData.property.type} property located at <span className="font-bold underline">{formData.property.address || "[PROPERTY ADDRESS]"}</span>, city of {formData.property.city || "[CITY]"}, pincode {formData.property.pincode || "[PIN]"}, with {formData.property.parking ? "included" : "no"} parking facility.</p>
                </div>

                <div className="space-y-6">
                  <h4 className="font-black uppercase border-b-2 border-slate-200 pb-3 text-lg">2. Financial Schedule</h4>
                  <div className="grid grid-cols-2 gap-8 p-6 bg-slate-50 rounded-2xl border">
                    <div>
                      <p className="text-xs font-black uppercase text-slate-400 mb-1">Monthly Rent</p>
                      <p className="text-xl font-black text-primary">₹ {formData.terms.rent || "0"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-slate-400 mb-1">Security Deposit</p>
                      <p className="text-xl font-black text-slate-900">₹ {formData.terms.deposit || "0"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-slate-400 mb-1">Payment Mode</p>
                      <p className="text-lg font-bold">{formData.terms.paymentMode}</p>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-slate-400 mb-1">Rent Due Date</p>
                      <p className="text-lg font-bold">{formData.terms.rentDueDate} of month</p>
                    </div>
                  </div>
                  <p>Maintenance of ₹ {formData.terms.maintenance || "0"} shall be paid {formData.terms.paymentMode === 'Online' ? "electronically" : "via agreed mode"}. Advance amount received: ₹ {formData.terms.advance || "0"}.</p>
                </div>

                <div className="space-y-6">
                  <h4 className="font-black uppercase border-b-2 border-slate-200 pb-3 text-lg">3. Terms of Occupation</h4>
                  <ul className="list-disc pl-6 space-y-3">
                    <li>The lease shall be for a duration of <span className="font-bold">{formData.terms.duration}</span>.</li>
                    <li>The lock-in period for this agreement is <span className="font-bold">{formData.terms.lockIn}</span>.</li>
                    <li>Notice period for termination shall be <span className="font-bold">{formData.terms.notice}</span> by either party.</li>
                    <li>Rent shall increase by <span className="font-bold">{formData.terms.increaseClause}</span> upon renewal or as per schedule.</li>
                  </ul>
                </div>

                <div className="space-y-6">
                  <h4 className="font-black uppercase border-b-2 border-slate-200 pb-3 text-lg">4. Statutory Clauses & Policies</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border rounded-xl flex justify-between items-center">
                      <span className="text-sm font-bold">Subletting</span>
                      <span className="text-xs font-black uppercase">{formData.policies.subletting ? "Allowed" : "Prohibited"}</span>
                    </div>
                    <div className="p-4 border rounded-xl flex justify-between items-center">
                      <span className="text-sm font-bold">Pets</span>
                      <span className="text-xs font-black uppercase">{formData.policies.pets ? "Allowed" : "Not Allowed"}</span>
                    </div>
                    <div className="p-4 border rounded-xl flex justify-between items-center">
                      <span className="text-sm font-bold">Smoking</span>
                      <span className="text-xs font-black uppercase">{formData.policies.smoking ? "Allowed" : "Prohibited"}</span>
                    </div>
                    <div className="p-4 border rounded-xl flex justify-between items-center">
                      <span className="text-sm font-bold">Damage Liability</span>
                      <span className="text-xs font-black uppercase">{formData.policies.damageLiability ? "Applicable" : "Standard"}</span>
                    </div>
                  </div>
                  <p className="text-sm italic"><strong>Utilities:</strong> {formData.policies.utilities}</p>
                  <p className="text-sm font-bold mt-4">Agreement Preferences:</p>
                  <div className="flex gap-4 text-xs font-medium">
                    <span>Stamp Duty: {formData.preferences.stampRequired ? `Yes (${formData.preferences.stampType})` : 'No'}</span>
                    <span>Registration: {formData.preferences.registration ? 'Yes' : 'No'}</span>
                  </div>
                  <ul className="list-decimal pl-6 space-y-3 mt-6">
                    {formData.clauses.map((clause, idx) => (
                      <li key={idx} className="pl-2">{clause}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-24 grid grid-cols-2 gap-24">
                  <div className="border-t-4 border-slate-900 pt-6 text-center">
                    <p className="font-black text-lg">(Signature of Lessor)</p>
                    <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mt-1">Landlord / Owner</p>
                  </div>
                  <div className="border-t-4 border-slate-900 pt-6 text-center">
                    <p className="font-black text-lg">(Signature of Lessee)</p>
                    <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mt-1">Tenant / Resident</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter className="p-10 bg-slate-100 border-t sticky bottom-0 z-20 shadow-2xl">
            <Button className="w-full h-16 rounded-2xl font-black text-xl shadow-xl" onClick={() => setIsPreviewOpen(false)}>
              Back to Drafting Console
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Expert Consultation Dialog */}
      <Dialog open={isExpertDialogOpen} onOpenChange={setIsExpertDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Legal Advisor
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a Navneet Group panel advocate for expert rental agreement assistance.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Rental Agreement Portal</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</Label>
                <Input placeholder="Enter your name" className="rounded-xl h-12" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-xl h-12" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-xl h-12 pl-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Callback Slot</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Specific Requirement</Label>
              <Textarea placeholder="Describe any custom clauses or specific property issues you need help with..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="rental-expert-consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="rental-expert-consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an advisor regarding Rental Agreement legal services.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20" onClick={handleExpertConsultSubmit}>
                Request Expert Callback
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
