"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { checkLoanEligibility, LoanEligibilityInput, LoanEligibilityOutput } from '@/ai/flows/loan-eligibility-check';
import { 
  Landmark, 
  Calculator, 
  Sparkles, 
  ShieldCheck, 
  Info, 
  TrendingUp, 
  Loader2, 
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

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
  const [emiResult, setEmiResult] = useState(0);

  useEffect(() => {
    const p = calcAmount;
    const r = calcRate / (12 * 100);
    const n = calcTenure * 12;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmiResult(Math.round(emi));
  }, [calcAmount, calcRate, calcTenure]);

  const handleCheck = async () => {
    setIsLoading(true);
    try {
      const res = await checkLoanEligibility(formData);
      setResult(res);
      // Sync calculator with suggested rate from AI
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
          Get instant, AI-verified loan eligibility reports and EMI plans tailored to your financial profile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle className="flex items-center gap-3">
                <Landmark className="w-6 h-6 text-primary" /> Eligibility Details
              </CardTitle>
              <CardDescription>Enter your financials to check your maximum loan capacity.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Monthly Income (₹)</Label>
                    <Input 
                      type="number" 
                      value={formData.monthlyIncome} 
                      onChange={(e) => setFormData({...formData, monthlyIncome: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Applicant Age</Label>
                    <Input 
                      type="number" 
                      value={formData.age} 
                      onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Current Monthly EMIs (₹)</Label>
                  <Input 
                    type="number" 
                    value={formData.monthlyObligations} 
                    onChange={(e) => setFormData({...formData, monthlyObligations: Number(e.target.value)})}
                    placeholder="Existing loans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Loan Amount Needed (₹)</Label>
                    <Input 
                      type="number" 
                      value={formData.requestedAmount} 
                      onChange={(e) => setFormData({...formData, requestedAmount: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Tenure (Years)</Label>
                    <Input 
                      type="number" 
                      value={formData.tenureYears} 
                      onChange={(e) => setFormData({...formData, tenureYears: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Employment Type</Label>
                  <Select 
                    defaultValue="Salaried" 
                    onValueChange={(v) => setFormData({...formData, employmentType: v as any})}
                  >
                    <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Salaried">Salaried Professional</SelectItem>
                      <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                      <SelectItem value="Business Owner">Business Owner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                className="w-full h-14 rounded-2xl text-lg font-bold gap-2 shadow-xl shadow-primary/20" 
                onClick={handleCheck}
                disabled={isLoading}
              >
                {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing Credits...</> : <><Sparkles className="w-5 h-5" /> Check Eligibility</>}
              </Button>
            </CardContent>
          </Card>

          {/* EMI Calculator */}
          <Card className="border-none shadow-lg rounded-[2.5rem] bg-accent/5">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Calculator className="w-5 h-5 text-accent" /> EMI Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">Loan Amount</span>
                  <span className="text-accent font-bold">{formatCurrency(calcAmount)}</span>
                </div>
                <Slider 
                  value={[calcAmount]} 
                  max={50000000} 
                  step={100000} 
                  onValueChange={([v]) => setCalcAmount(v)}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">Interest Rate</span>
                  <span className="text-accent font-bold">{calcRate}%</span>
                </div>
                <Slider 
                  value={[calcRate]} 
                  max={15} 
                  step={0.1} 
                  onValueChange={([v]) => setCalcRate(v)}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">Tenure</span>
                  <span className="text-accent font-bold">{calcTenure} Years</span>
                </div>
                <Slider 
                  value={[calcTenure]} 
                  max={30} 
                  step={1} 
                  onValueChange={([v]) => setCalcTenure(v)}
                />
              </div>

              <div className="pt-6 border-t border-accent/20">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground uppercase font-black mb-1">Estimated Monthly EMI</p>
                  <p className="text-4xl font-black text-accent">{formatCurrency(emiResult)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7">
          {result ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
                <div className={`p-10 text-white ${result.status === 'Eligible' ? 'bg-green-600' : result.status === 'Potentially Eligible' ? 'bg-primary' : 'bg-red-600'}`}>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <Badge className="bg-white/20 hover:bg-white/30 text-white border-none mb-2">AI Assessment Report</Badge>
                      <h2 className="text-4xl font-black font-headline">{result.status}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Max Eligible Amount</p>
                      <p className="text-3xl font-black">{formatCurrency(result.maxEligibleAmount)}</p>
                    </div>
                  </div>
                  <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                    <p className="text-sm italic font-medium">"{result.justification}"</p>
                  </div>
                </div>
                <CardContent className="p-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
                    <div className="space-y-6">
                      <h4 className="font-bold flex items-center gap-2 text-primary">
                        <CheckCircle2 className="w-5 h-5" /> Banking Highlights
                      </h4>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm border-b pb-2">
                          <span className="text-muted-foreground font-medium">Interest Rate (Starting)</span>
                          <span className="font-bold">{result.suggestedInterestRate}% p.a.</span>
                        </div>
                        <div className="flex justify-between text-sm border-b pb-2">
                          <span className="text-muted-foreground font-medium">Processing Fee</span>
                          <span className="font-bold">0.5% - 1.0%</span>
                        </div>
                        <div className="flex justify-between text-sm border-b pb-2">
                          <span className="text-muted-foreground font-medium">Estimated EMI</span>
                          <span className="font-bold text-primary">{formatCurrency(result.estimatedEmi)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <h4 className="font-bold flex items-center gap-2 text-accent">
                        <TrendingUp className="w-5 h-5" /> Tips to Improve
                      </h4>
                      <ul className="space-y-3">
                        {result.tipsForImprovement.map((tip, i) => (
                          <li key={i} className="flex gap-3 text-sm text-slate-600 group">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0 group-hover:scale-150 transition-transform" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6 pt-10 border-t">
                    <h4 className="font-bold text-lg">Top Recommended Partners</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.eligibleBanks.map((bank, i) => (
                        <Card key={i} className="p-6 border-2 hover:border-primary transition-all group">
                          <div className="flex justify-between items-start mb-4">
                            <div className="font-black text-xl group-hover:text-primary transition-colors">{bank.name}</div>
                            <Badge variant="outline" className="text-[10px] uppercase font-bold">{bank.processingFee}</Badge>
                          </div>
                          <ul className="space-y-2 mb-6">
                            {bank.highlights.map((h, j) => (
                              <li key={j} className="text-xs text-muted-foreground flex items-center gap-2">
                                <CheckCircle2 className="w-3 h-3 text-green-600" /> {h}
                              </li>
                            ))}
                          </ul>
                          <Button variant="outline" className="w-full text-xs font-bold group-hover:bg-primary group-hover:text-white transition-all">Apply via PropVerse</Button>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-primary/5 rounded-3xl p-8 flex gap-6 items-center">
                 <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <ShieldCheck className="w-8 h-8" />
                 </div>
                 <div>
                    <h5 className="font-bold text-lg mb-1 text-primary">Pre-Approved Status</h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">Based on your Navneet Group profile, you qualify for instant digital approval with 4 major banks. Final approval subject to property document verification.</p>
                 </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-20 text-center bg-white/50 border-4 border-dashed rounded-[3rem]">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-8">
                <Calculator className="w-12 h-12 text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Ready to unlock your home potential?</h3>
              <p className="text-muted-foreground text-lg max-w-sm mb-10 leading-relaxed">
                Run our AI credit analyzer to find your best loan options, interest rates, and pre-approved offers.
              </p>
              <div className="flex gap-3">
                 <div className="w-12 h-2 bg-slate-200 rounded-full animate-pulse" />
                 <div className="w-24 h-2 bg-slate-200 rounded-full animate-pulse" />
                 <div className="w-16 h-2 bg-slate-200 rounded-full animate-pulse" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
