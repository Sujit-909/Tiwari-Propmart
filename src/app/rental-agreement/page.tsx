
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from "@/components/ui/accordion";
import { 
  Scale, 
  Sparkles, 
  FileText, 
  Search, 
  ArrowRight,
  User,
  Home,
  MapPin,
  Banknote,
  Clock,
  ShieldCheck,
  Zap,
  ArrowLeft,
  Check,
  PenTool,
  Info,
  Building2,
  Phone,
  Mail,
  Smartphone,
  UserCircle,
  Upload,
  Truck,
  FileSearch
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function RentalAgreementPage() {
  const [showAgreementForm, setShowAgreementForm] = useState(false);
  const [isOwnerVerified, setIsOwnerVerified] = useState(false);
  const [isTenantVerified, setIsTenantVerified] = useState(false);

  const [formData, setFormData] = useState({
    property: {
      type: 'Flat',
      furnishing: 'Semi-furnished',
      parking: true,
    },
    owner: {
      fullName: '',
      fatherHusbandName: '',
      age: '',
      aadhar: '',
      mobile: '',
      email: '',
      address: '',
      pan: '',
    },
    tenant: {
      fullName: '',
      fatherHusbandName: '',
      age: '',
      aadhar: '',
      mobile: '',
      email: '',
      currentAddress: '',
      idProof: 'Aadhar',
      occupation: '',
    },
    location: {
      fullAddress: '',
      city: '',
      state: '',
      pincode: '',
    },
    financials: {
      rent: '',
      deposit: '',
      maintenance: '',
      paymentMode: 'Online',
      dueDate: '5th',
    },
    terms: {
      startDate: '',
      duration: '11 months',
      lockIn: '3 months',
      noticePeriod: '1 month',
      rentIncrease: '5%',
    },
    clauses: {
      subletting: false,
      pets: false,
      smoking: false,
      damageLiability: true,
      utilities: ['Electricity', 'Water', 'Internet'],
    },
    preferences: {
      stampPaper: true,
      stampType: 'E-Stamp',
      registration: false,
    }
  });

  const steps = [
    {
      icon: Search,
      title: "1. Select Format",
      desc: "Choose from state-vetted templates verified by Navneet legal experts."
    },
    {
      icon: FileText,
      title: "2. Input Details",
      desc: "Fill in Landlord, Tenant, and Property specifics using our secure engine."
    },
    {
      icon: PenTool,
      title: "3. AI Drafting",
      desc: "Our AI generates your customized agreement with all necessary clauses."
    },
    {
      icon: Smartphone,
      title: "4. E-Sign & Delivery",
      desc: "Complete digital signatures and get your E-stamped copy in minutes."
    }
  ];

  const faqs = [
    {
      q: "Is an 11-month agreement mandatory in India?",
      a: "It is common practice because agreements up to 11 months do not strictly require mandatory registration in many states, saving on stamp duty and registration fees. However, registration is always legally safer."
    },
    {
      q: "What is the difference between Leave & License and Lease?",
      a: "A 'Leave & License' does not transfer any interest in the property to the licensee, whereas a 'Lease' creates an interest. Residential rentals are usually License agreements."
    },
    {
      q: "Who usually pays for the stamp duty and registration?",
      a: "Traditionally, the cost is shared equally between the landlord and tenant, but it can be negotiated and specified in the agreement."
    },
    {
      q: "Are digital signatures (E-sign) valid for rental agreements?",
      a: "Yes, under the IT Act, 2000, Aadhaar-based E-signs are legally valid. However, for registered agreements, physical presence at the SRO might still be required depending on state rules."
    }
  ];

  const handleGenerateSubmit = () => {
    toast({
      title: "Drafting complete!",
      description: "Agreement preview sent to your email. Please complete E-sign to generate the final copy.",
    });
    setShowAgreementForm(false);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {!showAgreementForm ? (
        <div className="animate-in fade-in duration-700">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Legal Document Ecosystem
            </Badge>
            <h1 className="text-5xl font-bold font-headline mb-4">Rental Agreement <span className="text-primary">Generator</span></h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Create legally vetted, state-compliant residential and commercial rental agreements in minutes.
            </p>
            <div className="mt-10">
              <Button 
                onClick={() => setShowAgreementForm(true)}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Create Digital Agreement <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          <div className="space-y-24">
            {/* Steps Section */}
            <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-bold font-headline mb-4 text-slate-900">The Expert Process</h3>
                <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, i) => (
                  <Card key={i} className="border-none shadow-xl rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-300 group">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      <step.icon className="w-7 h-7" />
                    </div>
                    <h4 className="font-bold text-lg mb-4 leading-tight">{step.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto space-y-12 pb-20">
              <div className="text-center">
                <h3 className="text-3xl font-bold font-headline mb-4 text-slate-900">Legal Intelligence</h3>
                <p className="text-muted-foreground">Expert answers to common rental law queries.</p>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border-slate-200">
                    <AccordionTrigger className="text-left font-bold py-6 hover:no-underline hover:text-primary transition-colors">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-slate-600 leading-relaxed pb-8 text-base">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => setShowAgreementForm(false)}
          >
            <ArrowLeft className="w-4 h-4" /> Return to Overview
          </Button>

          <div className="text-center mb-12">
            <h2 className="text-4xl font-black font-headline text-slate-900">Agreement Drafting Engine</h2>
            <p className="text-muted-foreground text-lg mt-2">Enter the legal details to generate your customized agreement draft.</p>
          </div>

          <div className="space-y-10">
            {/* A. Owner Details */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <User className="w-6 h-6 text-primary" /> A. Owner (Landlord) Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name (As per Aadhar)</Label>
                    <Input placeholder="Owner's Legal Name" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Father's / Husband's Name</Label>
                    <Input placeholder="C/O Name" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Age</Label>
                    <Input type="number" placeholder="e.g. 45" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3 col-span-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Aadhar Number</Label>
                    <Input placeholder="XXXX XXXX XXXX" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                      {isOwnerVerified ? (
                        <Badge className="bg-green-50 text-green-700 border-none text-[9px] font-black uppercase"><Check className="w-2 h-2 mr-1" /> Verified</Badge>
                      ) : (
                        <button onClick={() => setIsOwnerVerified(true)} className="text-[10px] font-black text-primary uppercase hover:underline">Verify OTP</button>
                      )}
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email ID</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="email" placeholder="name@example.com" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">PAN Number (Optional)</Label>
                    <Input placeholder="ABCDE1234F" className="h-14 rounded-2xl uppercase" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Permanent Address</Label>
                    <Input placeholder="Full Residential Address of Owner" className="h-14 rounded-2xl" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* B. Tenant Details */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <UserCircle className="w-6 h-6 text-primary" /> B. Tenant Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name (As per Aadhar)</Label>
                    <Input placeholder="Tenant's Legal Name" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Father's / Husband's Name</Label>
                    <Input placeholder="C/O Name" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Age</Label>
                    <Input type="number" placeholder="e.g. 28" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3 col-span-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Aadhar Number</Label>
                    <Input placeholder="XXXX XXXX XXXX" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                      {isTenantVerified ? (
                        <Badge className="bg-green-50 text-green-700 border-none text-[9px] font-black uppercase"><Check className="w-2 h-2 mr-1" /> Verified</Badge>
                      ) : (
                        <button onClick={() => setIsTenantVerified(true)} className="text-[10px] font-black text-primary uppercase hover:underline">Verify OTP</button>
                      )}
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email ID</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="email" placeholder="name@example.com" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                </div>
                
                {/* Verification Documents Section */}
                <div className="space-y-6 pt-4">
                  <Label className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                    <FileSearch className="w-5 h-5 text-primary" /> Tenant Verification Attachments
                  </Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { id: 'aadhar_file', label: 'Aadhar Card', desc: 'Front & Back side' },
                      { id: 'pan_file', label: 'PAN Card', desc: 'Copy of PAN' },
                      { id: 'ebill_file', label: 'Electricity Bill', desc: 'Permanent Address Proof' }
                    ].map((doc) => (
                      <div key={doc.id} className="p-6 border-2 border-dashed border-slate-200 rounded-3xl hover:border-primary/50 transition-colors group relative bg-slate-50/50">
                        <input type="file" id={doc.id} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                        <div className="flex flex-col items-center text-center">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                            <Upload className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                          </div>
                          <div className="font-bold text-sm mb-1">{doc.label}</div>
                          <div className="text-[10px] text-muted-foreground uppercase tracking-tight">{doc.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">ID Proof Type</Label>
                    <Select defaultValue="Aadhar">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Aadhar">Aadhar Card</SelectItem>
                        <SelectItem value="PAN">PAN Card</SelectItem>
                        <SelectItem value="Passport">Passport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3 col-span-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Occupation</Label>
                    <Input placeholder="e.g. Software Engineer at Tech Corp" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Current Address</Label>
                  <Textarea placeholder="Tenant's current residential address" className="rounded-2xl p-4 min-h-[100px]" />
                </div>
              </CardContent>
            </Card>

            {/* C. Property Details */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Home className="w-6 h-6 text-primary" /> C. Property Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Property Type</Label>
                    <Select defaultValue="Flat">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Flat">Flat / Apartment</SelectItem>
                        <SelectItem value="House">Independent House</SelectItem>
                        <SelectItem value="PG">PG / Shared Space</SelectItem>
                        <SelectItem value="Commercial">Commercial Office</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Furnishing Status</Label>
                    <Select defaultValue="Semi-furnished">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Unfurnished">Unfurnished</SelectItem>
                        <SelectItem value="Semi-furnished">Semi-furnished</SelectItem>
                        <SelectItem value="Fully-furnished">Fully-furnished</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border">
                    <Label className="font-bold">Parking Included?</Label>
                    <Switch defaultChecked />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Address of Property to be Rented</Label>
                  <Textarea placeholder="Unit No, Building, Street, Area" className="rounded-2xl p-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">City / State</Label>
                    <Input placeholder="Mumbai, Maharashtra" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Pincode</Label>
                    <Input placeholder="6-digit Pincode" className="h-14 rounded-2xl" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* D. Rent & Financials */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Banknote className="w-6 h-6 text-primary" /> D. Rent & Financial Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Monthly Rent (₹)</Label>
                    <Input type="number" placeholder="e.g. 25000" className="h-14 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Security Deposit (₹)</Label>
                    <Input type="number" placeholder="e.g. 100000" className="h-14 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Maintenance (₹/mo)</Label>
                    <Input type="number" placeholder="e.g. 3000" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Payment Mode</Label>
                    <Select defaultValue="Online">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Online">Online Transfer (NEFT/UPI)</SelectItem>
                        <SelectItem value="Cheque">Cheque</SelectItem>
                        <SelectItem value="Cash">Cash</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Rent Due Date</Label>
                    <Select defaultValue="5th">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1st">1st of the month</SelectItem>
                        <SelectItem value="5th">5th of the month</SelectItem>
                        <SelectItem value="10th">10th of the month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* E. Agreement Terms */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Clock className="w-6 h-6 text-primary" /> E. Agreement Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Agreement Start Date</Label>
                    <Input type="date" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Duration (Months)</Label>
                    <Select defaultValue="11">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="11">11 Months</SelectItem>
                        <SelectItem value="22">22 Months</SelectItem>
                        <SelectItem value="33">33 Months</SelectItem>
                        <SelectItem value="60">60 Months (Long Lease)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Lock-in Period</Label>
                    <Select defaultValue="3">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">None</SelectItem>
                        <SelectItem value="3">3 Months</SelectItem>
                        <SelectItem value="6">6 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Notice Period</Label>
                    <Select defaultValue="1">
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Month</SelectItem>
                        <SelectItem value="2">2 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Rent Increase Clause (%)</Label>
                    <Input placeholder="e.g. 5%" className="h-14 rounded-2xl" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* F. Legal Clauses */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Scale className="w-6 h-6 text-primary" /> F. Legal Clauses (Selectable)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { id: 'sublet', label: 'Subletting Allowed' },
                    { id: 'pets', label: 'Pets Allowed' },
                    { id: 'smoking', label: 'Smoking Allowed' }
                  ].map(clause => (
                    <div key={clause.id} className="flex items-center justify-between p-6 border rounded-2xl hover:bg-slate-50 transition-colors">
                      <Label htmlFor={clause.id} className="font-bold cursor-pointer">{clause.label}</Label>
                      <Switch id={clause.id} />
                    </div>
                  ))}
                </div>
                <div className="space-y-6">
                  <Label className="text-sm font-black uppercase tracking-widest text-slate-900">Utility Payment Responsibilities (Who pays?)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Electricity', 'Water', 'Internet', 'Society Gas', 'Pest Control'].map(util => (
                      <div key={util} className="flex items-center gap-3 p-4 border rounded-xl hover:bg-slate-50">
                        <Checkbox id={util} defaultChecked />
                        <Label htmlFor={util} className="text-sm font-medium cursor-pointer">{util}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* G. Document Preferences */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-slate-900 text-white">
              <CardHeader className="p-8 border-b border-white/10">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Zap className="w-6 h-6 text-accent" /> G. Document Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <Label className="text-white/60 font-bold uppercase text-[10px] tracking-widest">Stamp Paper Required?</Label>
                    <div className="flex items-center gap-3">
                      <Switch 
                        checked={formData.preferences.stampPaper}
                        onCheckedChange={(c) => setFormData({...formData, preferences: {...formData.preferences, stampPaper: c}})}
                      />
                      <span className="font-bold">Yes (Legally Essential)</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-white/60 font-bold uppercase text-[10px] tracking-widest">Stamp Type</Label>
                    <Select 
                      defaultValue={formData.preferences.stampType}
                      onValueChange={(v) => setFormData({...formData, preferences: {...formData.preferences, stampType: v}})}
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white h-12 rounded-xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="E-Stamp">E-Stamp (Instant Digital)</SelectItem>
                        <SelectItem value="Physical">Physical Stamp Paper (Doorstep Delivery)</SelectItem>
                      </SelectContent>
                    </Select>
                    {formData.preferences.stampType === 'Physical' && (
                      <div className="flex items-start gap-2 p-3 bg-accent/10 border border-accent/20 rounded-xl animate-in fade-in duration-300">
                        <Truck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <p className="text-[10px] font-bold text-accent uppercase leading-relaxed">
                          Delivery Timeline: 3-5 Business Days across major cities.
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <Label className="text-white/60 font-bold uppercase text-[10px] tracking-widest">Government Registration?</Label>
                    <div className="flex items-center gap-3">
                      <Switch />
                      <span className="text-white/60 text-sm">Optional for 11mo</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="pt-8">
              <Button 
                onClick={handleGenerateSubmit}
                className="w-full h-20 rounded-[2rem] text-2xl font-black gap-3 shadow-2xl shadow-primary/30"
              >
                Generate & E-Sign Agreement <Sparkles className="w-8 h-8" />
              </Button>
              <p className="mt-6 text-center text-muted-foreground text-xs leading-relaxed max-w-2xl mx-auto italic">
                * By clicking generate, you agree to our legal drafting terms. Our AI uses standard Indian Leave & License templates which are reviewed monthly by panel advocates.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
