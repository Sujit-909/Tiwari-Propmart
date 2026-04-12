"use client";

import { useState, useMemo } from 'react';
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
  Landmark, 
  Calculator, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Loader2, 
  CheckCircle2,
  PieChart as PieChartIcon,
  Table as TableIcon,
  UserPlus,
  ArrowRight,
  MapPin,
  UserCircle,
  Phone,
  Mail
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function LoanEligibilityPage() {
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

  // Financial Stats Derived from Inputs and AI Suggested Rate
  const financialStats = useMemo(() => {
    const p = formData.requestedAmount;
    const rate = result?.suggestedInterestRate || 8.5;
    const r = rate / (12 * 100);
    const n = formData.tenureYears * 12;
    
    if (r === 0) return { emi: p / n, totalAmount: p, totalInterest: 0, principal: p };
    
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmount = emi * n;
    const totalInterest = totalAmount - p;
    
    return {
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
      principal: p
    };
  }, [formData.requestedAmount, formData.tenureYears, result]);

  // Amortization Schedule Generation
  const amortizationData = useMemo(() => {
    const p = formData.requestedAmount;
    const rate = result?.suggestedInterestRate || 8.5;
    const r = rate / (12 * 100);
    const n = formData.tenureYears * 12;
    const emi = financialStats.emi;
    
    const data = [];
    let remainingBalance = p;
    let totalPrincipalPaid = 0;
    const currentYear = new Date().getFullYear();

    for (let year = 1; year <= formData.tenureYears; year++) {
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;

      for (let month = 1; month <= 12; month++) {
        const interestForMonth = remainingBalance * r;
        const principalForMonth = emi - interestForMonth;
        yearlyPrincipal += principalForMonth;
        yearlyInterest += interestForMonth;
        remainingBalance -= principalForMonth;
      }

      totalPrincipalPaid += yearlyPrincipal;
      data.push({
        year: currentYear + year,
        principal: Math.round(yearlyPrincipal),
        interest: Math.round(yearlyInterest),
        balance: Math.max(0, Math.round(remainingBalance)),
        paidPercent: Math.min(100, Math.round((totalPrincipalPaid / p) * 100))
      });
    }
    return data;
  }, [formData.requestedAmount, formData.tenureYears, financialStats, result]);

  const chartData = [
    { name: 'Principal Amount', value: financialStats.principal, color: 'hsl(var(--primary))' },
    { name: 'Interest Amount', value: financialStats.totalInterest, color: 'hsl(var(--accent))' },
  ];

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
           Financial Solutions by Navneet Group
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Home Loan <span className="text-primary">Eligibility AI</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Experience a smarter way to finance. Get deep insights and pre-approval markers through our legacy expert system.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-8">
          {/* Property & Loan Details */}
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Landmark className="w-6 h-6 text-primary" /> Loan & Property Details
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
                      {[10, 20, 30, 40, 50, 75, 100, 150, 200, 300, 500].map(v => (
                        <SelectItem key={v} value={v.toString()}>{v} Lacs</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Loan Needed (₹)</Label>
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
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Country</Label>
                  <Input value={formData.location.country} readOnly className="h-12 rounded-xl bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">District</Label>
                  <Input 
                    placeholder="District"
                    value={formData.location.district}
                    onChange={(e) => setFormData({...formData, location: {...formData.location, district: e.target.value}})}
                    className="h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">City</Label>
                  <Input 
                    placeholder="City"
                    value={formData.location.city}
                    onChange={(e) => setFormData({...formData, location: {...formData.location, city: e.target.value}})}
                    className="h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

          {/* Personal Information */}
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <UserCircle className="w-6 h-6 text-primary" /> Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Full Name</Label>
                <Input 
                  placeholder="As per PAN"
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
                <div className="flex flex-col justify-center space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Citizenship Status</Label>
                  <div className="flex items-center space-x-2 h-12">
                    <Switch 
                      checked={formData.personal.isNRI} 
                      onCheckedChange={(c) => setFormData({...formData, personal: {...formData.personal, isNRI: c}})}
                    />
                    <span className="text-sm font-medium">{formData.personal.isNRI ? 'NRI' : 'Resident Indian'}</span>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-1.5 h-12">
                   <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase">
                      <Phone className="w-3 h-3" /> Mobile Verified
                   </div>
                   <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase">
                      <Mail className="w-3 h-3" /> Email Verified
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Details */}
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <TrendingUp className="w-6 h-6 text-primary" /> Professional Details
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

              <div className="space-y-2 pt-4">
                 <Label className="text-xs font-bold uppercase text-muted-foreground">Desired Loan Tenure (Years)</Label>
                 <Input 
                   type="number"
                   value={formData.tenureYears}
                   onChange={(e) => setFormData({...formData, tenureYears: Number(e.target.value)})}
                   className="h-12 rounded-xl"
                 />
              </div>

              <Button 
                className="w-full h-14 rounded-2xl text-lg font-black gap-3 shadow-2xl shadow-primary/30 mt-4" 
                onClick={handleCheck}
                disabled={isLoading}
              >
                {isLoading ? <><Loader2 className="w-6 h-6 animate-spin" /> Analyzing Report...</> : <><Sparkles className="w-6 h-6" /> Check Eligibility</>}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results & Visuals */}
        <div className="lg:col-span-7 space-y-8">
          {result ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                <div className={`p-10 text-white ${result.status === 'Eligible' ? 'bg-green-600' : result.status === 'Potentially Eligible' ? 'bg-primary' : 'bg-red-600'}`}>
                   <div className="flex justify-between items-start mb-6">
                      <div>
                         <Badge className="bg-white/20 text-white border-none mb-3 font-bold uppercase tracking-wider text-[10px]">Legacy AI Assessment</Badge>
                         <h2 className="text-5xl font-black font-headline tracking-tight">{result.status}</h2>
                      </div>
                      <div className="text-right">
                         <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Max Loan Capacity</p>
                         <p className="text-3xl font-black">{formatCurrency(result.maxEligibleAmount)}</p>
                      </div>
                   </div>
                   <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-lg leading-relaxed italic font-light">
                      "{result.justification}"
                   </div>
                </div>
                <CardContent className="p-10 bg-white">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                      <div>
                         <h4 className="font-bold flex items-center gap-2 text-primary mb-6">
                            <CheckCircle2 className="w-5 h-5" /> Bank Partners
                         </h4>
                         <div className="space-y-3">
                            {result.eligibleBanks.map((bank, i) => (
                              <div key={i} className="p-4 border rounded-2xl flex items-center justify-between hover:border-primary transition-colors cursor-pointer group">
                                 <div>
                                    <div className="font-bold text-sm">{bank.name}</div>
                                    <div className="text-[10px] text-muted-foreground uppercase font-bold">{bank.processingFee} Proc. Fee</div>
                                 </div>
                                 <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-transform" />
                              </div>
                            ))}
                         </div>
                      </div>
                      <div>
                         <h4 className="font-bold flex items-center gap-2 text-accent mb-6">
                            <TrendingUp className="w-5 h-5" /> Path to Approval
                         </h4>
                         <ul className="space-y-3">
                            {result.tipsForImprovement.map((tip, i) => (
                              <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                                 <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                                 {tip}
                              </li>
                            ))}
                         </ul>
                      </div>
                   </div>
                   <Button className="w-full h-14 rounded-2xl font-black text-xl shadow-2xl shadow-primary/20">
                      Connect with Navneet Expert <UserPlus className="w-5 h-5 ml-2" />
                   </Button>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <Card className="border-none shadow-xl rounded-[2.5rem] p-8">
                    <CardHeader className="p-0 mb-6">
                       <CardTitle className="text-lg flex items-center gap-2 font-bold">
                          <Calculator className="w-5 h-5 text-primary" /> Loan Breakdown
                       </CardTitle>
                    </CardHeader>
                    <div className="space-y-4">
                       <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                          <p className="text-[10px] text-muted-foreground uppercase font-black mb-1">Estimated Monthly EMI</p>
                          <p className="text-4xl font-black text-primary">{formatCurrency(financialStats.emi)}</p>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-slate-50 rounded-2xl border">
                             <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Principal</p>
                             <p className="font-bold text-sm">{formatCurrency(financialStats.principal)}</p>
                          </div>
                          <div className="p-4 bg-slate-50 rounded-2xl border">
                             <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Total Interest</p>
                             <p className="font-bold text-sm text-accent">{formatCurrency(financialStats.totalInterest)}</p>
                          </div>
                       </div>
                       <div className="pt-2">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Total Payable Amount</p>
                          <p className="text-xl font-bold">{formatCurrency(financialStats.totalAmount)}</p>
                       </div>
                    </div>
                 </Card>

                 <Card className="border-none shadow-xl rounded-[2.5rem] p-8 flex flex-col">
                    <CardHeader className="p-0 mb-6">
                       <CardTitle className="text-lg flex items-center gap-2 font-bold">
                          <PieChartIcon className="w-5 h-5 text-accent" /> Cost Distribution
                       </CardTitle>
                    </CardHeader>
                    <div className="flex-1 min-h-[220px]">
                       <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                             <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                             >
                                {chartData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                             </Pie>
                             <RechartsTooltip formatter={(v: number) => formatCurrency(v)} />
                             <Legend verticalAlign="bottom" height={36} iconType="circle" />
                          </PieChart>
                       </ResponsiveContainer>
                    </div>
                 </Card>
              </div>

              {/* Amortization Table Section */}
              <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-8 bg-slate-50 border-b">
                   <CardTitle className="text-xl flex items-center gap-3 font-bold">
                      <TableIcon className="w-6 h-6 text-primary" /> Home Loan Amortization Table
                   </CardTitle>
                   <CardDescription>Yearly breakdown of your loan repayment journey.</CardDescription>
                </CardHeader>
                <div className="overflow-x-auto">
                   <Table>
                      <TableHeader className="bg-slate-50/50">
                         <TableRow>
                            <TableHead className="font-black text-[10px] uppercase tracking-widest py-4">Year (yyyy)</TableHead>
                            <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Principal (₹)</TableHead>
                            <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Interest (₹)</TableHead>
                            <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Balance (₹)</TableHead>
                            <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Paid (%)</TableHead>
                         </TableRow>
                      </TableHeader>
                      <TableBody>
                         {amortizationData.map((row) => (
                           <TableRow key={row.year} className="hover:bg-slate-50/50 transition-colors">
                              <TableCell className="font-bold py-4">{row.year}</TableCell>
                              <TableCell className="text-right py-4">{formatCurrency(row.principal)}</TableCell>
                              <TableCell className="text-right text-accent py-4">{formatCurrency(row.interest)}</TableCell>
                              <TableCell className="text-right font-medium py-4">{formatCurrency(row.balance)}</TableCell>
                              <TableCell className="text-right py-4">
                                 <div className="flex items-center justify-end gap-3">
                                    <span className="text-xs font-bold">{row.paidPercent}%</span>
                                    <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden hidden sm:block">
                                       <div className="bg-primary h-full transition-all" style={{ width: `${row.paidPercent}%` }} />
                                    </div>
                                 </div>
                              </TableCell>
                           </TableRow>
                         ))}
                      </TableBody>
                   </Table>
                </div>
              </Card>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-20 bg-white/50 border-4 border-dashed rounded-[3rem]">
               <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-8">
                  <Landmark className="w-12 h-12 text-muted-foreground" />
               </div>
               <h3 className="text-3xl font-black mb-4">Calculate Your Power</h3>
               <p className="text-muted-foreground text-lg max-w-sm mb-10 leading-relaxed font-light">
                  Fill in your property and financial details to see our legacy AI assessment and deep-dive repayment breakdown.
               </p>
               <div className="flex gap-4">
                  {[1,2,3].map(i => <div key={i} className="w-12 h-1.5 bg-muted rounded-full animate-pulse" />)}
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
