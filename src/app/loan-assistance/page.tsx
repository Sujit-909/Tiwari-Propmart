
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { checkLoanEligibility, LoanEligibilityInput, LoanEligibilityOutput } from '@/ai/flows/loan-eligibility-check';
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
  Phone,
  Mail,
  Building2,
  FileText
} from 'lucide-react';

export default function LoanAssistancePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LoanEligibilityOutput | null>(null);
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

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           Professional Financial Concierge
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Home Loan <span className="text-primary">Assistance AI</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Expert-led loan assistance powered by deep market intelligence and a legacy of trust.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Input Form */}
        <div className="lg:col-span-6 space-y-8">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Building2 className="w-6 h-6 text-primary" /> Property & Loan Goal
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
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Identified?</Label>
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
                <UserCircle className="w-6 h-6 text-primary" /> Profile Assessment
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

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Age</Label>
                  <Input 
                    type="number"
                    value={formData.personal.age}
                    onChange={(e) => setFormData({...formData, personal: {...formData.personal, age: Number(e.target.value)}})}
                    className="h-12 rounded-xl"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                   <Label className="text-xs font-bold uppercase text-muted-foreground">Status</Label>
                   <div className="flex items-center space-x-2 h-12 bg-slate-50 px-4 rounded-xl border">
                    <Switch 
                      checked={formData.personal.isNRI} 
                      onCheckedChange={(c) => setFormData({...formData, personal: {...formData.personal, isNRI: c}})}
                    />
                    <span className="text-sm font-medium">{formData.personal.isNRI ? 'NRI Applicant' : 'Resident Indian'}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Monthly Salary (₹ K)</Label>
                  <Input 
                    type="number"
                    value={formData.professional.monthlySalaryK}
                    onChange={(e) => setFormData({...formData, professional: {...formData.professional, monthlySalaryK: Number(e.target.value)}})}
                    className="h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Existing EMI (₹)</Label>
                  <Input 
                    type="number"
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
                {isLoading ? <><Loader2 className="w-6 h-6 animate-spin" /> AI Processing...</> : <><Sparkles className="w-6 h-6" /> Check Assistance Eligibility</>}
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
                   <p className="text-white/80 font-medium mb-6">Navneet AI Score: 94/100</p>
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
               <h3 className="text-3xl font-black mb-4">AI Loan Roadmap</h3>
               <p className="text-muted-foreground text-lg max-w-sm leading-relaxed font-light">
                  Fill in your details to see your eligibility across top banks, max loan limits, and connect with our expert advisory team.
               </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
