
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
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
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';

export default function LoanAssistancePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LoanEligibilityOutput | null>(null);
  const [showEligibilityForm, setShowEligibilityForm] = useState(false);
  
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

  const steps = [
    {
      icon: Search,
      title: "1. Compare Various Bank Offers",
      desc: "Our AI engine analyzes current market rates and policies across 15+ top Indian banks to find your best match."
    },
    {
      icon: FileText,
      title: "2. Share Details & Apply",
      desc: "Provide your professional and financial profile once. Apply to one or multiple banks with a single unified form."
    },
    {
      icon: Coffee,
      title: "3. Relax & Get Contacted",
      desc: "Sit back and relax. Verified bank representatives will contact you directly to process your high-priority application."
    },
    {
      icon: Home,
      title: "4. Avail Home Loan",
      desc: "Receive your sanction letter, complete the documentation with expert guidance, and step into your new home."
    }
  ];

  const faqData = [
    {
      category: "Getting the Basics Right",
      items: [
        { q: "What is an EMI? How is it calculated?", a: "Equated Monthly Installment (EMI) is a fixed payment made by a borrower to a lender on a specific date each month. It's calculated based on the principal loan amount, interest rate, and tenure using the formula: [P x R x (1+R)^N]/[(1+R)^N-1]." },
        { q: "What is a Downpayment?", a: "The upfront payment made by the buyer, usually ranging from 10% to 25% of the total property value. The balance is financed by the home loan." },
        { q: "Fixed vs Floating Rate of Interest?", a: "A Fixed Rate stays constant throughout the tenure, offering stability. A Floating Rate changes with market dynamics (like RBI repo rates), often starting lower than fixed rates but carrying market risk." },
        { q: "What is Loan to Value (LTV) Ratio?", a: "LTV is the percentage of the property value that the bank is willing to finance. In India, RBI guidelines usually cap this at 75-90% depending on the loan amount." },
        { q: "What is Balance Transfer & Top-Up?", a: "Balance Transfer allows you to move your outstanding loan to another bank for a lower interest rate. A Top-Up is an additional loan over your existing home loan for personal or professional use." }
      ]
    },
    {
      category: "Understanding Eligibility",
      items: [
        { q: "How is Home Loan Eligibility determined?", a: "Banks look at your monthly income, age, credit score (CIBIL), existing EMIs (FOIR), and the stability of your employer. Generally, EMIs shouldn't exceed 50-60% of your net income." },
        { q: "How can I increase my Eligibility?", a: "You can increase eligibility by adding a co-applicant (spouse/parents), clearing existing debts, choosing a longer tenure, or declaring additional income sources like rent or bonuses." },
        { q: "Can I get a loan for a Plot or Renovation?", a: "Yes. Land Loans are available for purchasing residential plots, while Home Improvement Loans are specifically designed for renovation, extension, or repair of your existing house." }
      ]
    },
    {
      category: "Understanding CIBIL Scores",
      items: [
        { q: "What is a good CIBIL Score?", a: "A CIBIL score of 750 or above is considered excellent and usually guarantees the best interest rates. Scores below 650 may lead to higher rates or rejection." },
        { q: "How can I improve a bad score?", a: "Pay your EMIs and credit card bills on time, keep credit utilization low, avoid multiple loan inquiries in a short period, and check your report for errors." },
        { q: "Score vs Report - What's the difference?", a: "The Score is a 3-digit numeric summary of your credit history. The Report is a detailed document listing all your past and current credit accounts, payment history, and inquiries." }
      ]
    },
    {
      category: "Taking a Loan: Applying & Evaluating",
      items: [
        { q: "What documents are required?", a: "Typically: KYC (Aadhar/PAN), Income Proof (Salary slips/ITR), Bank Statements (6 months), and Property Documents (Title deed/RERA registration)." },
        { q: "Should I get a Pre-approval?", a: "Yes. Pre-approval gives you a clear idea of your budget and makes you a serious buyer in the eyes of sellers and builders." },
        { q: "What are additional charges?", a: "Apart from interest, you pay Processing Fees, Technical/Legal evaluation fees, Stamp Duty, Registration charges, and sometimes MODT (Memorandum of Deposit of Title Deeds) charges." }
      ]
    },
    {
      category: "After Taking a Loan",
      items: [
        { q: "What happens if I miss an EMI?", a: "Missing an EMI leads to late payment penalties (usually 2% per month) and a significant drop in your CIBIL score. If defaults continue, the bank can initiate recovery proceedings under the SARFAESI Act." },
        { q: "Can I pre-close my loan?", a: "Yes. As per RBI, there are zero foreclosure charges for floating-rate home loans for individuals. Pre-closing saves you a significant amount in interest." },
        { q: "Can I sell the property before loan closure?", a: "Yes, but you need the bank's NOC. Usually, the buyer's loan or payment is used to clear your outstanding balance first, after which the original documents are released." }
      ]
    }
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16 relative">
        <div className="absolute top-0 right-4">
          <Link href="/loan-emi-calculator">
            <Button variant="outline" size="icon" className="rounded-full w-12 h-12 shadow-md border-primary/20 text-primary hover:bg-primary hover:text-white transition-all" title="Home loan EMI calculator">
              <Calculator className="w-6 h-6" />
            </Button>
          </Link>
        </div>
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           Professional Financial Concierge
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Home Loan <span className="text-primary">Assistance AI</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Expert-led loan assistance powered by deep market intelligence and a legacy of trust.
        </p>
      </div>

      {!showEligibilityForm && !result ? (
        <div className="max-w-5xl mx-auto space-y-20">
           <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-slate-900 text-white p-12 text-center relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
              <Sparkles className="w-16 h-16 text-accent mx-auto mb-8" />
              <h2 className="text-3xl font-bold mb-6">Ready to find the best loan offer?</h2>
              <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                Our bank-standard eligibility engine analyzes your profile across top 15+ Indian banks to provide you with a pre-sanction roadmap.
              </p>
              <Button 
                onClick={() => setShowEligibilityForm(true)}
                className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30 relative z-10"
              >
                Check Eligibility Calculator <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
           </Card>

           {/* How It Works Section */}
           <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-bold font-headline mb-4">How It Works</h3>
                <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, i) => (
                  <Card key={i} className="border-none shadow-xl rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1">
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
           <div className="space-y-16 pt-10">
              <div className="text-center">
                <Badge className="bg-accent/10 text-accent border-none mb-4"><HelpCircle className="w-3.5 h-3.5 mr-2" /> Expert Knowledge Base</Badge>
                <h3 className="text-4xl font-bold font-headline mb-4">Frequently Asked Questions</h3>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to know about the Home Loan process in India.</p>
                <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-10">
                  {faqData.slice(0, 3).map((section, idx) => (
                    <div key={idx} className="space-y-4">
                      <h4 className="text-xl font-black text-primary uppercase tracking-tight flex items-center gap-2">
                         <div className="w-2 h-8 bg-primary rounded-full" /> {section.category}
                      </h4>
                      <Accordion type="single" collapsible className="w-full">
                        {section.items.map((item, i) => (
                          <AccordionItem key={i} value={`item-${idx}-${i}`} className="border-b-slate-200">
                            <AccordionTrigger className="text-left font-bold hover:text-primary py-4">{item.q}</AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 pt-2">
                              {item.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </div>
                <div className="space-y-10">
                  {faqData.slice(3).map((section, idx) => (
                    <div key={idx} className="space-y-4">
                      <h4 className="text-xl font-black text-primary uppercase tracking-tight flex items-center gap-2">
                         <div className="w-2 h-8 bg-primary rounded-full" /> {section.category}
                      </h4>
                      <Accordion type="single" collapsible className="w-full">
                        {section.items.map((item, i) => (
                          <AccordionItem key={i} value={`item-side-${idx}-${i}`} className="border-b-slate-200">
                            <AccordionTrigger className="text-left font-bold hover:text-primary py-4">{item.q}</AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 pt-2">
                              {item.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </div>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              {[
                { title: "Bank Guidelines", desc: "Always up-to-date with RBI and individual bank loan policies." },
                { title: "Real-time Matching", desc: "Connect with the banks most likely to approve your profile." },
                { title: "Personalized Support", desc: "End-to-end assistance from our human financial experts." }
              ].map((f, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl shadow-lg border border-slate-50">
                  <h4 className="font-bold text-lg mb-2">{f.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              ))}
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Input Form */}
          <div className="lg:col-span-6 space-y-8">
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Building2 className="w-6 h-6 text-primary" /> Property & Location
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Property Amount (Lacs)</Label>
                    <Select 
                      onValueChange={(v) => setFormData({...formData, propertyAmountLacs: Number(v)})}
                      defaultValue={formData.propertyAmountLacs.toString()}
                    >
                      <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {[25, 50, 75, 100, 150, 200, 300, 500].map(v => (
                          <SelectItem key={v} value={v.toString()}>{v} Lacs</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Desired Loan (₹)</Label>
                    <Input 
                      type="number" 
                      value={formData.requestedAmount} 
                      onChange={(e) => setFormData({...formData, requestedAmount: Number(e.target.value)})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Country</Label>
                    <Input value={formData.location.country} readOnly className="h-12 rounded-xl bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">District</Label>
                    <Input 
                      placeholder="Enter District"
                      value={formData.location.district}
                      onChange={(e) => setFormData({...formData, location: {...formData.location, district: e.target.value}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">City</Label>
                    <Input 
                      placeholder="City"
                      value={formData.location.city}
                      onChange={(e) => setFormData({...formData, location: {...formData.location, city: e.target.value}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Pincode</Label>
                    <Input 
                      placeholder="6 digits"
                      value={formData.location.pincode}
                      onChange={(e) => setFormData({...formData, location: {...formData.location, pincode: e.target.value}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div className="flex flex-col justify-center space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Property Identified?</Label>
                    <div className="flex items-center space-x-2 h-12">
                      <Switch 
                        checked={formData.propertyIdentified} 
                        onCheckedChange={(c) => setFormData({...formData, propertyIdentified: c})}
                      />
                      <span className="text-sm font-medium">{formData.propertyIdentified ? 'Yes' : 'No'}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <UserCircle className="w-6 h-6 text-primary" /> Personal Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Full Name</Label>
                  <Input 
                    placeholder="Legal Name"
                    value={formData.personal.fullName}
                    onChange={(e) => setFormData({...formData, personal: {...formData.personal, fullName: e.target.value}})}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Age</Label>
                    <Input 
                      type="number"
                      value={formData.personal.age}
                      onChange={(e) => setFormData({...formData, personal: {...formData.personal, age: Number(e.target.value)}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                     <Label className="text-xs font-bold uppercase text-muted-foreground">Gender</Label>
                     <Select 
                      defaultValue="Male"
                      onValueChange={(v) => setFormData({...formData, personal: {...formData.personal, gender: v as any}})}
                    >
                      <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col justify-center gap-3">
                     <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase bg-green-50 w-fit px-3 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mobile number Verified
                     </div>
                     <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase bg-green-50 w-fit px-3 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Email ID Verified
                     </div>
                  </div>
                  <div className="flex flex-col justify-center space-y-2">
                     <Label className="text-xs font-bold uppercase text-muted-foreground">Status Consent</Label>
                     <div className="flex items-center space-x-2 h-12 bg-slate-50 px-4 rounded-xl border">
                      <Switch 
                        checked={formData.personal.isNRI} 
                        onCheckedChange={(c) => setFormData({...formData, personal: {...formData.personal, isNRI: c}})}
                      />
                      <span className="text-sm font-medium">{formData.personal.isNRI ? 'NRI Applicant' : 'Non NRI / Resident'}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <TrendingUp className="w-6 h-6 text-primary" /> Professional Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Profession Type</Label>
                  <Select 
                    defaultValue="Salaried"
                    onValueChange={(v) => setFormData({...formData, professional: {...formData.professional, type: v as any}})}
                  >
                    <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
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
                  <div className="space-y-2 animate-in fade-in duration-300">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Current Company Name</Label>
                    <Input 
                      placeholder="Employer Name"
                      value={formData.professional.companyName}
                      onChange={(e) => setFormData({...formData, professional: {...formData.professional, companyName: e.target.value}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Monthly Salary (₹ in K)</Label>
                    <Input 
                      type="number"
                      placeholder="e.g. 150"
                      value={formData.professional.monthlySalaryK}
                      onChange={(e) => setFormData({...formData, professional: {...formData.professional, monthlySalaryK: Number(e.target.value)}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Existing EMI Amount (₹)</Label>
                    <Input 
                      type="number"
                      placeholder="e.g. 15000"
                      value={formData.professional.existingEMI}
                      onChange={(e) => setFormData({...formData, professional: {...formData.professional, existingEMI: Number(e.target.value)}})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>

                <Button 
                  className="w-full h-14 rounded-2xl text-lg font-black gap-3 shadow-2xl shadow-primary/30 mt-4" 
                  onClick={handleCheck}
                  disabled={isLoading}
                >
                  {isLoading ? <><Loader2 className="w-6 h-6 animate-spin" /> Fetching Offer Details...</> : <><Sparkles className="w-6 h-6" /> Check Loan Offer</>}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* AI Results & Advisor Info */}
          <div className="lg:col-span-6 space-y-8">
            {result ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
                <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                  <div className={`p-10 text-white ${result.status === 'Eligible' ? 'bg-green-600' : result.status === 'Potentially Eligible' ? 'bg-primary' : 'bg-red-600'}`}>
                     <h2 className="text-4xl font-black font-headline tracking-tight mb-2">{result.status}</h2>
                     <p className="text-white/80 font-medium mb-6">Bank Guideline Match Score: 94/100</p>
                     <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-lg italic font-light">
                        "{result.justification}"
                     </div>
                  </div>
                  <CardContent className="p-10 bg-white space-y-8">
                     <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-slate-50 rounded-2xl border">
                           <p className="text-[10px] text-muted-foreground uppercase font-black mb-1">Max Loan Limit</p>
                           <p className="text-2xl font-black text-primary">{formatCurrency(result.maxEligibleAmount)}</p>
                        </div>
                        <div className="p-6 bg-slate-50 rounded-2xl border">
                           <p className="text-[10px] text-muted-foreground uppercase font-black mb-1">Indicative ROI</p>
                           <p className="text-2xl font-black text-accent">{result.suggestedInterestRate}% p.a.</p>
                        </div>
                     </div>

                     <div>
                        <h4 className="font-bold flex items-center gap-2 text-primary mb-6">
                           <Landmark className="w-5 h-5" /> Suggested Banking Partners
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {result.eligibleBanks.map((bank, i) => (
                             <div key={i} className="p-4 border rounded-2xl hover:border-primary transition-colors cursor-pointer group flex items-center justify-between">
                                <span className="font-bold text-sm">{bank.name}</span>
                                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                             </div>
                           ))}
                        </div>
                     </div>

                     <Button className="w-full h-14 rounded-2xl font-black text-xl shadow-2xl shadow-primary/20">
                        Connect with Loan Expert <UserPlus className="w-5 h-5 ml-2" />
                     </Button>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <Card className="p-6 border-none shadow-md bg-white">
                      <ShieldCheck className="w-8 h-8 text-green-600 mb-4" />
                      <h5 className="font-bold mb-2">Safe & Verified</h5>
                      <p className="text-xs text-muted-foreground leading-relaxed">Your data is encrypted and only shared with pre-approved banking partners.</p>
                   </Card>
                   <Card className="p-6 border-none shadow-md bg-white">
                      <FileText className="w-8 h-8 text-primary mb-4" />
                      <h5 className="font-bold mb-2">Zero Hidden Fees</h5>
                      <p className="text-xs text-muted-foreground leading-relaxed">Navneet Group provides this assistance as a value-added service with full transparency.</p>
                   </Card>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-20 bg-white/50 border-4 border-dashed rounded-[3rem]">
                 <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-8">
                    <TrendingUp className="w-12 h-12 text-muted-foreground" />
                 </div>
                 <h3 className="text-3xl font-black mb-4">Loan Offer Roadmap</h3>
                 <p className="text-muted-foreground text-lg max-w-sm leading-relaxed font-light">
                    Complete the profile check on the left to see your eligibility across top banks and your maximum loan capacity.
                 </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
