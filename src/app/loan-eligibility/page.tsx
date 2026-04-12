
"use client";

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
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
  ArrowRight
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function LoanEligibilityPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LoanEligibilityOutput | null>(null);
  const [formData, setFormData] = useState<LoanEligibilityInput>({
    monthlyIncome: 100000,
    age: 30,
    monthlyObligations: 0,
    requestedAmount: 5000000,
    tenureYears: 20,
    employmentType: 'Salaried',
  });

  // EMI Calculator State
  const [calcAmount, setCalcAmount] = useState(5000000);
  const [calcRate, setCalcRate] = useState(8.5);
  const [calcTenure, setCalcTenure] = useState(20);

  const financialStats = useMemo(() => {
    const p = calcAmount;
    const r = calcRate / (12 * 100);
    const n = calcTenure * 12;
    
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
  }, [calcAmount, calcRate, calcTenure]);

  const amortizationData = useMemo(() => {
    const p = calcAmount;
    const annualRate = calcRate;
    const r = annualRate / (12 * 100);
    const n = calcTenure * 12;
    
    if (r === 0) return [];

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const data = [];
    let remainingBalance = p;
    let totalPrincipalPaid = 0;
    const currentYear = new Date().getFullYear();

    for (let year = 1; year <= calcTenure; year++) {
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
  }, [calcAmount, calcRate, calcTenure]);

  const chartData = [
    { name: 'Principal Amount', value: financialStats.principal, color: 'hsl(var(--primary))' },
    { name: 'Interest Amount', value: financialStats.totalInterest, color: 'hsl(var(--accent))' },
  ];

  const handleCheck = async () => {
    setIsLoading(true);
    try {
      const res = await checkLoanEligibility(formData);
      setResult(res);
      setCalcRate(res.suggestedInterestRate);
      setCalcAmount(formData.requestedAmount);
      setCalcTenure(formData.tenureYears);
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
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
          Get instant, AI-verified loan eligibility reports and deep financial insights tailored to your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Section */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-6 border-b">
              <CardTitle className="flex items-center gap-3 text-lg">
                <Landmark className="w-5 h-5 text-primary" /> Eligibility Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-5">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Monthly Income (₹)</Label>
                    <Input 
                      type="number" 
                      value={formData.monthlyIncome} 
                      onChange={(e) => setFormData({...formData, monthlyIncome: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Applicant Age</Label>
                    <Input 
                      type="number" 
                      value={formData.age} 
                      onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Current Monthly EMIs (₹)</Label>
                  <Input 
                    type="number" 
                    value={formData.monthlyObligations} 
                    onChange={(e) => setFormData({...formData, monthlyObligations: Number(e.target.value)})}
                    placeholder="Existing loans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Loan Needed (₹)</Label>
                    <Input 
                      type="number" 
                      value={formData.requestedAmount} 
                      onChange={(e) => setFormData({...formData, requestedAmount: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-muted-foreground">Tenure (Yrs)</Label>
                    <Input 
                      type="number" 
                      value={formData.tenureYears} 
                      onChange={(e) => setFormData({...formData, tenureYears: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Employment Type</Label>
                  <Select 
                    defaultValue="Salaried" 
                    onValueChange={(v) => setFormData({...formData, employmentType: v as any})}
                  >
                    <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Salaried">Salaried Professional</SelectItem>
                      <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                      <SelectItem value="Business Owner">Business Owner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                className="w-full h-12 rounded-xl text-md font-bold gap-2 shadow-xl shadow-primary/20" 
                onClick={handleCheck}
                disabled={isLoading}
              >
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : <><Sparkles className="w-4 h-4" /> Check Eligibility</>}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg rounded-[2rem] bg-slate-900 text-white p-8 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform" />
            <h4 className="text-xl font-bold mb-3 relative z-10">Need Expert Advice?</h4>
            <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">Our loan experts can help you navigate bank documentations and get the best interest rates.</p>
            <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl font-bold relative z-10 h-11">
              <UserPlus className="w-4 h-4 mr-2" /> Connect with Agent
            </Button>
          </Card>
        </div>

        {/* Results and Visuals Section */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden">
              <CardHeader className="p-6 pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" /> Loan Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-4 bg-primary/5 rounded-2xl">
                    <p className="text-[10px] text-muted-foreground uppercase font-black mb-1">Monthly Home Loan EMI</p>
                    <p className="text-3xl font-black text-primary">{formatCurrency(financialStats.emi)}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Principal Amount</p>
                      <p className="text-lg font-bold">{formatCurrency(financialStats.principal)}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Interest Amount</p>
                      <p className="text-lg font-bold text-accent">{formatCurrency(financialStats.totalInterest)}</p>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-900 text-white rounded-2xl">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Total Amount Payable</p>
                    <p className="text-xl font-black">{formatCurrency(financialStats.totalAmount)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden">
              <CardHeader className="p-6 pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5 text-accent" /> Interest vs Principal
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 h-[250px]">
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
                    <RechartsTooltip formatter={(value: number) => formatCurrency(value)} />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden">
            <CardHeader className="p-8 border-b bg-slate-50">
              <CardTitle className="text-xl flex items-center gap-2">
                <TableIcon className="w-5 h-5 text-primary" /> Repayment Summary
              </CardTitle>
              <CardDescription>Estimated totals over the {calcTenure}-year tenure.</CardDescription>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/50">
                  <TableHead className="font-bold">Particulars</TableHead>
                  <TableHead className="text-right font-bold">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Selected Loan Amount</TableCell>
                  <TableCell className="text-right font-bold">{formatCurrency(calcAmount)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Total Interest Amount</TableCell>
                  <TableCell className="text-right font-bold text-accent">{formatCurrency(financialStats.totalInterest)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Total Repayment Amount</TableCell>
                  <TableCell className="text-right font-bold text-primary">{formatCurrency(financialStats.totalAmount)}</TableCell>
                </TableRow>
                <TableRow className="bg-primary/5">
                  <TableCell className="font-bold">Effective Monthly EMI</TableCell>
                  <TableCell className="text-right font-black text-primary text-lg">{formatCurrency(financialStats.emi)}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>

          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden">
            <CardHeader className="p-8 border-b bg-slate-50">
              <CardTitle className="text-xl flex items-center gap-2">
                <TableIcon className="w-5 h-5 text-primary" /> Home Loan Amortization Table
              </CardTitle>
              <CardDescription>Yearly breakdown of your loan repayment.</CardDescription>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/50">
                    <TableHead>Year (yyyy)</TableHead>
                    <TableHead className="text-right">Principal (₹)</TableHead>
                    <TableHead className="text-right">Interest (₹)</TableHead>
                    <TableHead className="text-right">Balance (₹)</TableHead>
                    <TableHead className="text-right">Paid (%)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {amortizationData.map((row) => (
                    <TableRow key={row.year}>
                      <TableCell className="font-medium">{row.year}</TableCell>
                      <TableCell className="text-right">{formatCurrency(row.principal)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(row.interest)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(row.balance)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-xs font-bold">{row.paidPercent}%</span>
                          <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden hidden sm:block">
                            <div className="bg-primary h-full" style={{ width: `${row.paidPercent}%` }} />
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {result && (
            <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden animate-in fade-in slide-in-from-right-8 duration-700">
              <div className={`p-8 text-white ${result.status === 'Eligible' ? 'bg-green-600' : result.status === 'Potentially Eligible' ? 'bg-primary' : 'bg-red-600'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none mb-2">AI Assessment Report</Badge>
                    <h2 className="text-3xl font-black font-headline">{result.status}</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Max Eligible Capacity</p>
                    <p className="text-2xl font-black">{formatCurrency(result.maxEligibleAmount)}</p>
                  </div>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-sm italic">
                  "{result.justification}"
                </div>
              </div>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2 text-primary">
                      <CheckCircle2 className="w-4 h-4" /> Banking Highlights
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm border-b pb-2">
                        <span className="text-muted-foreground font-medium">Starting Rate</span>
                        <span className="font-bold">{result.suggestedInterestRate}% p.a.</span>
                      </div>
                      <div className="flex justify-between text-sm border-b pb-2">
                        <span className="text-muted-foreground font-medium">Processing Fee</span>
                        <span className="font-bold">~0.5%</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2 text-accent">
                      <TrendingUp className="w-4 h-4" /> Suggestions
                    </h4>
                    <ul className="space-y-2">
                      {result.tipsForImprovement.map((tip, i) => (
                        <li key={i} className="flex gap-2 text-xs text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="pt-6 border-t">
                  <Button className="w-full h-12 rounded-xl font-bold text-lg shadow-xl shadow-primary/20">
                    Apply Now via Navneet Expert <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
