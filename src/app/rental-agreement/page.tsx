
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
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Upload, 
  FileText, 
  ShieldCheck, 
  Lock, 
  Clock, 
  Truck, 
  ArrowRight, 
  User, 
  Building2, 
  Banknote, 
  PenTool, 
  X,
  FileSearch,
  CheckCircle2,
  Sparkles,
  Search,
  Smartphone
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';

const STEPS = [
  { id: 1, title: 'Owner Details', icon: User },
  { id: 2, title: 'Tenant Details', icon: Smartphone },
  { id: 3, title: 'Property Details', icon: Building2 },
  { id: 4, title: 'Terms', icon: Clock },
  { id: 5, title: 'Preferences', icon: PenTool },
  { id: 6, title: 'Upload Documents', icon: Upload },
  { id: 7, title: 'Payment', icon: Banknote },
];

export default function RentalAgreementPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    owner: { name: '', mobile: '', email: '', address: '', pan: '' },
    tenant: { name: '', mobile: '', email: '', address: '', occupation: '' },
    property: { type: 'Flat', address: '', city: '', pincode: '', furnishing: 'Semi-furnished', parking: true },
    terms: { rent: '', deposit: '', maintenance: '', startDate: '', duration: '11 months', lockIn: '3 months', notice: '1 month', pets: false, smoking: false, subletting: false },
    preferences: { stampRequired: true, stampType: 'E-stamp', registration: false, physicalCopy: false, deliveryAddress: '' },
    files: [] as { name: string, size: string, type: string }[]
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData(prev => ({
        ...prev,
        files: [...prev.files, { name: file.name, size: (file.size / 1024).toFixed(1) + ' KB', type: file.type }]
      }));
    }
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
          <h1 className="text-4xl font-black font-headline mb-4">Your agreement is being processed</h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
            Our legal experts are reviewing your details. The initial draft will be available in your profile within 60 minutes.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-slate-50 rounded-2xl">
              <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Expected Draft</p>
              <p className="font-black text-primary">Instant (60m)</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Final Approval</p>
              <p className="font-black text-primary">24–48 Hours</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Physical Delivery</p>
              <p className="font-black text-primary">3–5 Days</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="h-14 px-10 rounded-2xl font-bold text-lg gap-2">
              Track Status <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="h-14 px-10 rounded-2xl font-bold text-lg">
              Download Receipt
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
        <h1 className="text-5xl font-black font-headline mb-2 text-slate-900 tracking-tight">Create Your Rental Agreement</h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
          Fast, legally compliant agreements with expert assistance and E-stamp integration.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-between items-center mb-16 max-w-5xl mx-auto relative px-4">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
        {STEPS.map((step) => (
          <div key={step.id} className="flex flex-col items-center gap-3 bg-background px-2">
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
        {/* Left Side: Multi-Step Form */}
        <div className="lg:col-span-8 space-y-10">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
            <CardHeader className="bg-slate-50 border-b p-10">
              <CardTitle className="text-3xl font-black font-headline text-slate-900">
                Step {currentStep}: {STEPS.find(s => s.id === currentStep)?.title}
              </CardTitle>
              <CardDescription className="text-lg">
                Please provide accurate details for a legally valid document.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              {currentStep === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-right-4">
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name (As per PAN)</Label>
                    <Input placeholder="Owner's Name" value={formData.owner.name} onChange={(e) => setFormData({...formData, owner: {...formData.owner, name: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                    <Input placeholder="+91 XXXXX XXXXX" value={formData.owner.mobile} onChange={(e) => setFormData({...formData, owner: {...formData.owner, mobile: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email ID</Label>
                    <Input placeholder="owner@example.com" value={formData.owner.email} onChange={(e) => setFormData({...formData, owner: {...formData.owner, email: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">PAN Card Number</Label>
                    <Input placeholder="ABCDE1234F" value={formData.owner.pan} onChange={(e) => setFormData({...formData, owner: {...formData.owner, pan: e.target.value}})} className="h-14 rounded-2xl uppercase" />
                  </div>
                  <div className="space-y-3 col-span-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Permanent Address</Label>
                    <Textarea placeholder="Owner's current residential address" value={formData.owner.address} onChange={(e) => setFormData({...formData, owner: {...formData.owner, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Tenant Full Name</Label>
                      <Input placeholder="Tenant's Name" value={formData.tenant.name} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, name: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                      <Input placeholder="+91 XXXXX XXXXX" value={formData.tenant.mobile} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, mobile: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Current Residential Address</Label>
                    <Textarea placeholder="Tenant's current address" value={formData.tenant.address} onChange={(e) => setFormData({...formData, tenant: {...formData.tenant, address: e.target.value}})} className="rounded-2xl p-4" />
                  </div>
                  <div className="p-8 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                    <h4 className="font-black text-sm uppercase tracking-widest mb-6 flex items-center gap-2"><FileSearch className="w-4 h-4 text-primary" /> Required Verification Files</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border">
                        <span className="text-sm font-bold">Aadhar/PAN Card</span>
                        <Button variant="ghost" size="sm" className="text-primary font-black uppercase text-[10px]">Upload</Button>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white rounded-xl border">
                        <span className="text-sm font-bold">Electricity Bill (Proof)</span>
                        <Button variant="ghost" size="sm" className="text-primary font-black uppercase text-[10px]">Upload</Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-right-4">
                  <div className="space-y-3 col-span-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Full Address</Label>
                    <Textarea placeholder="Unit No, Building, Street, Area" value={formData.property.address} onChange={(e) => setFormData({...formData, property: {...formData.property, address: e.target.value}})} className="rounded-2xl p-4 min-h-[100px]" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">City</Label>
                    <Input placeholder="e.g. Mumbai" value={formData.property.city} onChange={(e) => setFormData({...formData, property: {...formData.property, city: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Pincode</Label>
                    <Input placeholder="6-digit Pincode" value={formData.property.pincode} onChange={(e) => setFormData({...formData, property: {...formData.property, pincode: e.target.value}})} className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Property Type</Label>
                    <Select defaultValue={formData.property.type} onValueChange={(v) => setFormData({...formData, property: {...formData.property, type: v}})}>
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Flat">Flat / Apartment</SelectItem>
                        <SelectItem value="House">Independent House</SelectItem>
                        <SelectItem value="Commercial">Commercial Shop/Office</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border">
                    <Label className="font-bold">Parking Included?</Label>
                    <Switch checked={formData.property.parking} onCheckedChange={(c) => setFormData({...formData, property: {...formData.property, parking: c}})} />
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Monthly Rent (₹)</Label>
                      <Input type="number" placeholder="e.g. 25000" value={formData.terms.rent} onChange={(e) => setFormData({...formData, terms: {...formData.terms, rent: e.target.value}})} className="h-14 rounded-2xl font-bold" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Deposit (₹)</Label>
                      <Input type="number" placeholder="e.g. 100000" value={formData.terms.deposit} onChange={(e) => setFormData({...formData, terms: {...formData.terms, deposit: e.target.value}})} className="h-14 rounded-2xl font-bold" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Maintenance (₹)</Label>
                      <Input type="number" placeholder="e.g. 3000" value={formData.terms.maintenance} onChange={(e) => setFormData({...formData, terms: {...formData.terms, maintenance: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Agreement Start Date</Label>
                      <Input type="date" value={formData.terms.startDate} onChange={(e) => setFormData({...formData, terms: {...formData.terms, startDate: e.target.value}})} className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Notice Period</Label>
                      <Select defaultValue={formData.terms.notice} onValueChange={(v) => setFormData({...formData, terms: {...formData.terms, notice: v}})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1 month">1 Month</SelectItem>
                          <SelectItem value="2 months">2 Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['pets', 'smoking', 'subletting'].map((clause) => (
                      <div key={clause} className="flex items-center justify-between p-5 border-2 rounded-2xl hover:border-primary transition-all">
                        <Label className="font-bold capitalize">{clause} Allowed?</Label>
                        <Switch checked={(formData.terms as any)[clause]} onCheckedChange={(c) => setFormData({...formData, terms: {...formData.terms, [clause]: c}})} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 border-2 rounded-[2.5rem] bg-slate-50 space-y-6">
                      <h4 className="font-black text-xl">Stamp Paper Logistics</h4>
                      <div className="flex items-center justify-between">
                        <Label className="font-bold">E-stamp / Digital</Label>
                        <Switch checked={formData.preferences.stampType === 'Physical'} onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, stampType: c ? 'Physical' : 'E-stamp'}})} />
                        <Label className="font-bold">Physical Paper</Label>
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase leading-relaxed font-bold">
                        * Physical stamp papers are delivered to your doorstep within 3–5 days.
                      </p>
                    </div>
                    <div className="p-8 border-2 rounded-[2.5rem] bg-slate-50 space-y-6">
                      <h4 className="font-black text-xl">Government Registration</h4>
                      <div className="flex items-center justify-between">
                        <Label className="font-bold text-slate-600">Register Agreement?</Label>
                        <Switch checked={formData.preferences.registration} onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, registration: c}})} />
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase leading-relaxed font-bold">
                        * Optional for 11-month agreements in many states. Highly recommended for legal safety.
                      </p>
                    </div>
                  </div>
                  <div className="p-8 bg-blue-50 border-2 border-blue-100 rounded-[2.5rem] flex items-center justify-between">
                    <div className="space-y-1">
                      <h5 className="font-black text-primary text-lg">Physical Copy Delivery</h5>
                      <p className="text-sm text-blue-700 font-medium">Do you need a professionally printed & bound physical copy?</p>
                    </div>
                    <Switch checked={formData.preferences.physicalCopy} onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, physicalCopy: c}})} />
                  </div>
                  {formData.preferences.physicalCopy && (
                    <div className="space-y-3 animate-in slide-in-from-top-4 duration-300">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Delivery Address</Label>
                      <Textarea placeholder="Full shipping address for physical agreement" value={formData.preferences.deliveryAddress} onChange={(e) => setFormData({...formData, preferences: {...formData.preferences, deliveryAddress: e.target.value}})} className="rounded-2xl p-4" />
                    </div>
                  )}
                </div>
              )}

              {currentStep === 6 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div 
                    className="border-4 border-dashed border-slate-100 rounded-[3rem] p-20 text-center group hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer relative"
                  >
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer z-10" onChange={handleFileChange} />
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <Upload className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-black mb-2">Drag & Drop Documents</h3>
                    <p className="text-muted-foreground text-lg mb-8">Upload Aadhaar, PAN, and Electricity bills for both parties.</p>
                    <Button variant="outline" className="h-12 px-8 rounded-xl font-bold border-2">Choose Files</Button>
                  </div>

                  {formData.files.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-black text-sm uppercase tracking-widest text-slate-900">Uploaded Files ({formData.files.length})</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {formData.files.map((file, i) => (
                          <div key={i} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                <FileText className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-black truncate max-w-[150px]">{file.name}</p>
                                <p className="text-[10px] text-muted-foreground font-bold">{file.size}</p>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><X className="w-4 h-4" /></Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 7 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="p-10 bg-slate-900 text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-[100px]" />
                    <div className="relative z-10">
                      <h3 className="text-3xl font-black font-headline mb-8 flex items-center gap-3">
                        <CreditCardIcon className="w-8 h-8 text-accent" /> Final Cost Breakdown
                      </h3>
                      <div className="space-y-6">
                        <div className="flex justify-between items-center text-lg">
                          <span className="text-slate-400 font-medium">Service & Drafting Fee</span>
                          <span className="font-black">₹ {pricing.service}</span>
                        </div>
                        {formData.preferences.stampRequired && (
                          <div className="flex justify-between items-center text-lg">
                            <span className="text-slate-400 font-medium">Stamp Duty ({formData.preferences.stampType})</span>
                            <span className="font-black">₹ {pricing.stamp}</span>
                          </div>
                        )}
                        {formData.preferences.physicalCopy && (
                          <div className="flex justify-between items-center text-lg">
                            <span className="text-slate-400 font-medium">Physical Delivery Charges</span>
                            <span className="font-black">₹ {pricing.delivery}</span>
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
                          <span>Total Amount</span>
                          <span className="text-primary">₹ {pricing.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-emerald-50 border-2 border-emerald-100 rounded-[2.5rem] flex gap-6 items-center">
                    <ShieldCheck className="w-12 h-12 text-emerald-600 shrink-0" />
                    <div>
                      <h5 className="font-black text-emerald-900 text-xl">Payment Secure & Vetted</h5>
                      <p className="text-emerald-700 font-medium leading-relaxed">Your transaction is protected. Documents will be drafted by our panel of 15+ verified advocates.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-12 border-t flex gap-6">
                <Button 
                  variant="outline" 
                  className="flex-1 h-16 rounded-2xl text-lg font-black gap-2 border-2 hover:bg-slate-50 transition-all" 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="w-5 h-5" /> Back
                </Button>
                {currentStep === STEPS.length ? (
                  <Button 
                    className="flex-[2] h-16 rounded-2xl text-lg font-black gap-2 shadow-2xl shadow-primary/30 transition-all active:scale-95"
                    onClick={handleSubmit}
                  >
                    Generate Final Agreement <Sparkles className="w-6 h-6 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    className="flex-[2] h-16 rounded-2xl text-lg font-black gap-2 shadow-2xl shadow-primary/30 transition-all active:scale-95" 
                    onClick={nextStep}
                  >
                    Continue to Next Step <ChevronRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Sticky Summary Panel */}
        <aside className="lg:col-span-4 space-y-8 sticky top-32">
          <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="bg-primary text-white p-8">
              <CardTitle className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
                <FileText className="w-6 h-6 text-accent" /> Agreement Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Parties Involved</p>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between font-bold text-sm">
                      <span className="text-slate-500">Landlord:</span>
                      <span className="text-primary truncate max-w-[120px]">{formData.owner.name || 'Not provided'}</span>
                    </div>
                    <div className="flex items-center justify-between font-bold text-sm">
                      <span className="text-slate-500">Tenant:</span>
                      <span className="text-primary truncate max-w-[120px]">{formData.tenant.name || 'Not provided'}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Property Hub</p>
                  <p className="font-black text-sm text-slate-900 leading-tight">
                    {formData.property.address ? `${formData.property.type} at ${formData.property.address}, ${formData.property.city}` : 'Details pending...'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="space-y-1">
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">Monthly Rent</p>
                    <p className="font-black text-primary text-lg">₹ {formData.terms.rent || '0'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">Duration</p>
                    <p className="font-black text-slate-900 text-lg">{formData.terms.duration}</p>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Payable</span>
                    <span className="text-2xl font-black text-primary">₹ {pricing.total}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-emerald-50 text-emerald-700 border-none text-[9px] uppercase font-black"><ShieldCheck className="w-2.5 h-2.5 mr-1" /> Legally Verified</Badge>
                    <Badge className="bg-blue-50 text-blue-700 border-none text-[9px] uppercase font-black"><Lock className="w-2.5 h-2.5 mr-1" /> Secure & Confidential</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2rem] p-8 bg-slate-900 text-white group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <div className="relative z-10">
              <h4 className="text-xl font-black mb-4 flex items-center gap-3">
                <Clock className="w-6 h-6 text-accent" /> Timeline Guarantee
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-black">AI-Draft Ready</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Instant Generation</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-black">Advocate Vetting</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">2–3 Business Days</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-black">Doorstep Delivery</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">3–5 Business Days</p>
                  </div>
                </li>
              </ul>
            </div>
          </Card>

          <div className="p-8 bg-primary/5 rounded-[2rem] border-2 border-dashed border-primary/20 text-center">
            <p className="text-sm font-bold text-slate-600 mb-4">Need help with complex clauses?</p>
            <Button variant="outline" className="w-full h-12 rounded-xl font-black text-primary border-primary/20 hover:bg-primary/5">
              Request Expert Callback
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function CreditCardIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  )
}
