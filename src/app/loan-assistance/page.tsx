
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { checkLoanEligibility, LoanEligibilityInput, LoanEligibilityOutput } from '@/ai/flows/loan-eligibility-check';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Landmark, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Loader2, 
  CheckCircle2,
  UserPlus,
  ArrowRight,
  UserCircle,
  Building2,
  FileText,
  Calculator,
  Search,
  Coffee,
  Home,
  HelpCircle,
  ArrowLeft,
  Banknote,
  Clock,
  ChevronRight,
  Phone,
  Info,
  Scale
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function LoanAssistancePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LoanEligibilityOutput | null>(null);
  const [showEligibilityForm, setShowEligibilityForm] = useState(false);
  const [scanDate, setScanDate] = useState('');

  useEffect(() => {
    setScanDate(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);
  
  const [formData, setFormData] = useState<LoanEligibilityInput>({
    propertyAmountLacs: 50,
    requestedAmount: 4000000,
    tenureYears: 20,
    propertyIdentified: true,
    location: {
      country: 'India',
      district: '',
      city: '',
      pincode: '',
    },
    personal: {
      fullName: '',
      age: 30,
      gender: 'Male',
      isNRI: false,
    },
    professional: {
      type: 'Salaried',
      companyName: '',
      monthlySalaryK: 100,
      existingEMI: 0,
    },
  });

  const handleCheck = async () => {
    if (!formData.personal.fullName || !formData.location.city) return;
    setIsLoading(true);
    try {
      const res = await checkLoanEligibility(formData);
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const rbiGuidelines = [
    { category: "LTV Ratio (Loan to Value)", norm: "Up to 90% for loans <= ₹30L; 80% for >₹30L to ₹75L; 75% for >₹75L" },
    { category: "Foreclosure Charges", norm: "0% Penalty on Floating Rate Home Loans for Individual borrowers" },
    { category: "Interest Benchmarking", norm: "Must be linked to External Benchmark (EBLR), typically RBI Repo Rate" },
    { category: "Pre-payment", norm: "No charges for part-prepayment on floating rate loans" },
    { category: "Standard Assets Prov.", norm: "Banks must maintain 0.40% provisioning on standard housing loans" }
  ];

  const steps = [
    {
      icon: Search,
      title: "1. Compare Various Bank Offers",
      desc: "AI-driven comparison across 15+ top Indian banks based on real-time EBLR spreads."
    },
    {
      icon: FileText,
      title: "2. Profile Assessment",
      desc: "Provide your professional profile once. Apply to multiple partners with a single unified ID."
    },
    {
      icon: Coffee,
      title: "3. Priority Processing",
      desc: "Verified Navneet users receive high-priority status and dedicated banking concierges."
    },
    {
      icon: Home,
      title: "4. Digital Sanction",
      desc: "Receive your pre-sanction letter digitally, speeding up your property acquisition."
    }
  ];

  const faqData = [
    {
      category: "Getting the Basics Right",
      items: [
        { q: "What is an EMI? How is it calculated?", a: "EMI is the fixed amount paid monthly. Calculated as: [P x R x (1+R)^N]/[(1+R)^N-1]." },
        { q: "What is a Floating Rate of Interest?", a: "Rates linked to an external benchmark (EBLR) like the RBI Repo Rate, which fluctuate with market changes." }
      ]
    },
    {
      category: "CIBIL & Credit",
      items: [
        { q: "Why is CIBIL score important?", a: "A score of 750+ ensures faster processing and lower interest rate spreads from top lenders." }
      ]
    }
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16 relative">
        <div className="absolute top-0 right-4 flex gap-4">
          <Link href="/loan-emi-calculator">
            <Button variant="outline" size="icon" className="rounded-full w-12 h-12 shadow-md border-primary/20 text-primary hover:bg-primary hover:text-white transition-all">
              <Calculator className="w-6 h-6" />
            </Button>
          </Link>
        </div>
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           Professional Financial Concierge
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Home Loan <span className="text-primary">Assistance AI</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Legacy-backed mortgage advisory powered by real-time banking data and RBI regulatory intelligence.
        </p>
      </div>

      {!showEligibilityForm && !result ? (
        <div className="max-w-5xl mx-auto space-y-20 animate-in fade-in duration-700">
           <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-slate-900 text-white p-12 text-center relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <Sparkles className="w-16 h-16 text-accent mx-auto mb-8" />
                <h2 className="text-4xl font-bold mb-6">Unlock Your Borrowing Power</h2>
                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                  Analyze your eligibility against current banking spreads and RBI-mandated LTV ratios to find your optimal home loan roadmap.
                </p>
                <Button 
                  onClick={() => setShowEligibilityForm(true)}
                  className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
                >
                  Start Eligibility Assessment <ArrowRight className="w-6 h-6 ml-2" />
                </Button>
              </div>
           </Card>

           <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-bold font-headline mb-4">Our Streamlined Process</h3>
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

           <div className="space-y-12">
              <div className="text-center">
                <Badge className="bg-slate-100 text-slate-600 border-none mb-4"><Scale className="w-3.5 h-3.5 mr-2" /> Regulatory Compliance</Badge>
                <h3 className="text-3xl font-bold font-headline mb-4">RBI Master Directions & Guidelines</h3>
                <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6" />
              </div>
              <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="font-bold py-6 pl-8">Category</TableHead>
                      <TableHead className="font-bold py-6 pr-8">Standard RBI Norm</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rbiGuidelines.map((item, i) => (
                      <TableRow key={i} className="hover:bg-slate-50 transition-colors">
                        <TableCell className="py-6 pl-8 font-bold text-primary">{item.category}</TableCell>
                        <TableCell className="py-6 pr-8 text-slate-600">{item.norm}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
           </div>

           <div className="space-y-16">
              <div className="text-center">
                <h3 className="text-4xl font-bold font-headline mb-4">Expert Knowledge Base</h3>
                <p className="text-muted-foreground">Detailed answers to complex mortgage queries.</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
                {faqData.map((section, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-xl font-black text-primary uppercase tracking-tight">{section.category}</h4>
                    <Accordion type="single" collapsible className="w-full">
                      {section.items.map((item, i) => (
                        <AccordionItem key={i} value={`item-${idx}-${i}`} className="border-slate-200">
                          <AccordionTrigger className="text-left font-bold py-4 hover:no-underline">{item.q}</AccordionTrigger>
                          <AccordionContent className="text-slate-600 leading-relaxed pb-6">{item.a}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))}
              </div>
           </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => {setShowEligibilityForm(false); setResult(null);}}
          >
            <ArrowLeft className="w-4 h-4" /> Return to Overview
          </Button>

          {!result ? (
            <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-black font-headline">Eligibility Calculator</h2>
                  <p className="text-muted-foreground text-lg">Input your profile to generate a real-time banking offer roadmap.</p>
                </div>

                <div className="grid grid-cols-1 gap-10">
                  <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="bg-slate-50 p-8 border-b">
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <Building2 className="w-6 h-6 text-primary" /> 1. Property & Location
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-10 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Property Value (Lacs)</Label>
                          <Select 
                            onValueChange={(v) => setFormData({...formData, propertyAmountLacs: Number(v)})}
                            defaultValue={formData.propertyAmountLacs.toString()}
                          >
                            <SelectTrigger className="h-14 rounded-2xl text-lg font-medium"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {[10, 20, 30, 40, 50, 75, 100, 150, 200, 300, 500].map(v => (
                                <SelectItem key={v} value={v.toString()}>{v} Lacs</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Country</Label>
                          <Input value={formData.location.country} readOnly className="h-14 rounded-2xl bg-slate-50 font-bold" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">District</Label>
                          <Input 
                            placeholder="District"
                            value={formData.location.district}
                            onChange={(e) => setFormData({...formData, location: {...formData.location, district: e.target.value}})}
                            className="h-14 rounded-2xl"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">City</Label>
                          <Input 
                            placeholder="City"
                            value={formData.location.city}
                            onChange={(e) => setFormData({...formData, location: {...formData.location, city: e.target.value}})}
                            className="h-14 rounded-2xl"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Pin code</Label>
                          <Input 
                            placeholder="6 digits"
                            value={formData.location.pincode}
                            onChange={(e) => setFormData({...formData, location: {...formData.location, pincode: e.target.value}})}
                            className="h-14 rounded-2xl"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <Label className="text-lg font-bold">Property Identified?</Label>
                        <Switch 
                          checked={formData.propertyIdentified} 
                          onCheckedChange={(c) => setFormData({...formData, propertyIdentified: c})}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="bg-slate-50 p-8 border-b">
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <UserCircle className="w-6 h-6 text-primary" /> 2. Personal Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-10 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Full Name (As per PAN)</Label>
                          <Input 
                            placeholder="Full Name"
                            value={formData.personal.fullName}
                            onChange={(e) => setFormData({...formData, personal: {...formData.personal, fullName: e.target.value}})}
                            className="h-14 rounded-2xl"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Age</Label>
                            <Input 
                              type="number"
                              value={formData.personal.age}
                              onChange={(e) => setFormData({...formData, personal: {...formData.personal, age: Number(e.target.value)}})}
                              className="h-14 rounded-2xl"
                            />
                          </div>
                          <div className="space-y-3">
                            <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Gender</Label>
                            <Select 
                              defaultValue="Male"
                              onValueChange={(v) => setFormData({...formData, personal: {...formData.personal, gender: v as any}})}
                            >
                              <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col justify-center gap-4 p-6 bg-green-50/50 rounded-2xl border border-green-100">
                          <div className="flex items-center gap-3 text-xs font-black text-green-700 uppercase">
                            <CheckCircle2 className="w-4 h-4" /> Mobile number Verified
                          </div>
                          <div className="flex items-center gap-3 text-xs font-black text-green-700 uppercase">
                            <CheckCircle2 className="w-4 h-4" /> Email ID Verified
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                          <Label className="text-lg font-bold">NRI Status Consent</Label>
                          <Switch 
                            checked={formData.personal.isNRI} 
                            onCheckedChange={(c) => setFormData({...formData, personal: {...formData.personal, isNRI: c}})}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="bg-slate-50 p-8 border-b">
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <TrendingUp className="w-6 h-6 text-primary" /> 3. Professional Profile
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-10 space-y-8">
                      <div className="space-y-3">
                        <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Profession Type</Label>
                        <Select 
                          defaultValue="Salaried"
                          onValueChange={(v) => setFormData({...formData, professional: {...formData.professional, type: v as any}})}
                        >
                          <SelectTrigger className="h-14 rounded-2xl text-lg"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Salaried">Salaried</SelectItem>
                            <SelectItem value="Self-Employed">Self Employed</SelectItem>
                            <SelectItem value="Retired">Retired</SelectItem>
                            <SelectItem value="Home Maker">Home Maker</SelectItem>
                            <SelectItem value="Business Owner">Business Owner</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {formData.professional.type === 'Salaried' && (
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Current Company Name</Label>
                          <Input 
                            placeholder="Employer Name"
                            value={formData.professional.companyName}
                            onChange={(e) => setFormData({...formData, professional: {...formData.professional, companyName: e.target.value}})}
                            className="h-14 rounded-2xl"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Monthly Salary (₹ K)</Label>
                          <Input 
                            type="number"
                            value={formData.professional.monthlySalaryK}
                            onChange={(e) => setFormData({...formData, professional: {...formData.professional, monthlySalaryK: Number(e.target.value)}})}
                            className="h-14 rounded-2xl text-lg font-bold"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Existing EMI obligations (₹)</Label>
                          <Input 
                            type="number"
                            value={formData.professional.existingEMI}
                            onChange={(e) => setFormData({...formData, professional: {...formData.professional, existingEMI: Number(e.target.value)}})}
                            className="h-14 rounded-2xl text-lg"
                          />
                        </div>
                      </div>

                      <Button 
                        className="w-full h-16 rounded-2xl text-xl font-black gap-3 shadow-2xl shadow-primary/30 mt-6" 
                        onClick={handleCheck}
                        disabled={isLoading}
                      >
                        {isLoading ? <><Loader2 className="w-6 h-6 animate-spin" /> Analyzing Spreads...</> : <><Sparkles className="w-6 h-6" /> Submit for Offer & Eligibility</>}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto w-full space-y-12 animate-in slide-in-from-right-10 duration-700">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <div className={`p-12 text-white ${result.status === 'Eligible' ? 'bg-emerald-600' : result.status === 'Potentially Eligible' ? 'bg-primary' : 'bg-red-600'}`}>
                  <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                    <div className="flex-1">
                      <Badge className="bg-white/20 text-white border-none mb-4 font-black uppercase tracking-widest text-[10px] py-1 px-4">AI Roadmap Analysis</Badge>
                      <h2 className="text-6xl font-black font-headline tracking-tighter mb-4">{result.status}</h2>
                      <div className="flex items-center gap-4 text-white/80 text-sm font-bold">
                         <ShieldCheck className="w-5 h-5" /> Verified as of {scanDate}
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-[2.5rem] p-10 border border-white/20 flex-1 w-full md:max-w-md">
                      <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">Total Borrowing Capacity</p>
                      <p className="text-5xl font-black">{formatCurrency(result.maxEligibleAmount)}</p>
                      <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                         <div className="flex justify-between text-sm">
                            <span className="text-white/60">Suggested Benchmark</span>
                            <span className="font-bold">{result.suggestedInterestRate}% EBLR</span>
                         </div>
                         <div className="flex justify-between text-sm">
                            <span className="text-white/60">Estimated EMI</span>
                            <span className="font-bold">{formatCurrency(result.estimatedEmi)}</span>
                         </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-10 p-8 bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 text-lg font-light leading-relaxed italic">
                    "{result.justification}"
                  </div>
                </div>

                <CardContent className="p-12 bg-white">
                   <div className="mb-12">
                      <div className="flex items-center justify-between mb-10">
                        <h3 className="text-3xl font-black flex items-center gap-3">
                           <Landmark className="w-8 h-8 text-primary" /> Personalized Offers
                        </h3>
                        <Badge variant="outline" className="border-primary/20 text-primary uppercase font-black text-[10px] tracking-widest px-4 py-1.5 bg-primary/5">
                           Best Rates as per RBIRepo Rate
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {result.eligibleBanks.map((bank, i) => (
                          <Card key={i} className="border-2 rounded-[2rem] overflow-hidden hover:border-primary transition-all group hover:shadow-2xl">
                             <div className="p-8 space-y-6">
                                <div className="flex justify-between items-start">
                                   <div className="flex items-center gap-4">
                                      <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center relative overflow-hidden p-2">
                                         <Image 
                                           src={`https://picsum.photos/seed/banklogo-${i}/100/100`} 
                                           fill 
                                           alt={bank.name} 
                                           className="object-contain" 
                                         />
                                      </div>
                                      <div>
                                         <h4 className="font-black text-xl">{bank.name}</h4>
                                         <Badge className="bg-emerald-50 text-emerald-700 border-none text-[10px] uppercase font-black">Fast-Tracked</Badge>
                                      </div>
                                   </div>
                                   <div className="text-right">
                                      <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Effective Rate</div>
                                      <div className="text-2xl font-black text-primary">{bank.interestRate}</div>
                                   </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 py-6 border-t border-b border-slate-100">
                                   <div className="space-y-1">
                                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-black uppercase tracking-tighter">
                                         <Clock className="w-3 h-3" /> Max Tenure
                                      </div>
                                      <div className="font-bold">{bank.maxTenure}</div>
                                   </div>
                                   <div className="space-y-1">
                                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-black uppercase tracking-tighter">
                                         <Banknote className="w-3 h-3" /> Proc. Fee
                                      </div>
                                      <div className="font-bold">{bank.processingFee}</div>
                                   </div>
                                </div>

                                <div className="space-y-3">
                                   {bank.highlights.map((h, idx) => (
                                     <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {h}
                                     </div>
                                   ))}
                                </div>

                                <Button className="w-full h-14 rounded-2xl font-black text-lg gap-2 shadow-xl shadow-primary/20 transition-transform hover:scale-[1.02]">
                                   Proceed with Application <ChevronRight className="w-5 h-5" />
                                </Button>
                             </div>
                          </Card>
                        ))}
                      </div>
                   </div>

                   <div className="p-10 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                      <h4 className="text-2xl font-black mb-8 flex items-center gap-3">
                         <TrendingUp className="w-7 h-7 text-primary" /> Optimization Roadmap
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {result.tipsForImprovement.map((tip, i) => (
                          <div key={i} className="flex gap-5 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 items-start">
                             <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black shrink-0">
                                {i + 1}
                             </div>
                             <p className="text-slate-700 font-medium leading-relaxed">{tip}</p>
                          </div>
                        ))}
                      </div>
                   </div>

                   <div className="pt-12 flex flex-col sm:flex-row gap-6">
                      <Button className="flex-1 h-16 rounded-2xl font-black text-xl bg-slate-900 hover:bg-slate-800 text-white shadow-2xl">
                         Schedule Callback <Phone className="w-6 h-6 ml-2" />
                      </Button>
                      <Button variant="outline" className="flex-1 h-16 rounded-2xl font-black text-xl border-2 hover:bg-slate-50" onClick={() => setResult(null)}>
                         Recalculate Roadmap
                      </Button>
                   </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
                 <Card className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center">
                    <ShieldCheck className="w-12 h-12 text-emerald-600 mb-4 mx-auto" />
                    <h5 className="font-black text-lg mb-2">Safe Data Flow</h5>
                    <p className="text-xs text-muted-foreground">Encryption as per Indian banking norms.</p>
                 </Card>
                 <Card className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center">
                    <Info className="w-12 h-12 text-primary mb-4 mx-auto" />
                    <h5 className="font-black text-lg mb-2">RBI Aligned</h5>
                    <p className="text-xs text-muted-foreground">Roadmaps based on latest Repo spreads.</p>
                 </Card>
                 <Card className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center">
                    <UserPlus className="w-12 h-12 text-accent mb-4 mx-auto" />
                    <h5 className="font-black text-lg mb-2">Priority Status</h5>
                    <p className="text-xs text-muted-foreground">Navneet Group users get high-tier service.</p>
                 </Card>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

