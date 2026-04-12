
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Calculator, 
  TrendingUp, 
  PieChart as PieChartIcon,
  Table as TableIcon,
  ArrowRight,
  Info,
  Zap,
  Clock,
  Banknote
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

type PrepayFrequency = 'once' | 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';

export default function LoanEMICalculatorPage() {
  const [amount, setAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  // Pre-payment states
  const [prepayAmount, setPrepayAmount] = useState(0);
  const [prepayFrequency, setPrepayFrequency] = useState<PrepayFrequency>('monthly');
  const [prepayStartYear, setPrepayStartYear] = useState(1);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const calculationResults = useMemo(() => {
    const P = amount;
    const annualRate = interestRate / 100;
    const r = annualRate / 12;
    const n = tenure * 12;

    const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    
    let balance = P;
    let totalInterest = 0;
    let totalPrincipal = 0;
    let monthsElapsed = 0;
    const amortization = [];
    
    const currentYearDate = new Date().getFullYear();

    for (let year = 1; year <= tenure; year++) {
      let yearlyInterest = 0;
      let yearlyPrincipal = 0;
      let yearlyPrepayment = 0;
      let yearFinishedEarly = false;

      for (let month = 1; month <= 12; month++) {
        if (balance <= 0) {
          yearFinishedEarly = true;
          break;
        }

        monthsElapsed++;
        const interestForMonth = balance * r;
        let principalForMonth = emi - interestForMonth;

        // Apply Pre-payments
        let extraPayment = 0;
        if (prepayAmount > 0 && year >= prepayStartYear) {
          if (prepayFrequency === 'monthly') {
            extraPayment = prepayAmount;
          } else if (prepayFrequency === 'quarterly' && month % 3 === 0) {
            extraPayment = prepayAmount;
          } else if (prepayFrequency === 'half-yearly' && month % 6 === 0) {
            extraPayment = prepayAmount;
          } else if (prepayFrequency === 'yearly' && month === 12) {
            extraPayment = prepayAmount;
          } else if (prepayFrequency === 'once' && year === prepayStartYear && month === 1) {
            extraPayment = prepayAmount;
          }
        }

        const totalPrincipalStep = principalForMonth + extraPayment;
        const actualPrincipalPaid = Math.min(balance, totalPrincipalStep);
        
        // Tracking pre-payment part specifically for display
        const actualPrepaymentInMonth = Math.max(0, actualPrincipalPaid - principalForMonth);
        
        balance -= actualPrincipalPaid;
        yearlyInterest += interestForMonth;
        yearlyPrincipal += (actualPrincipalPaid - actualPrepaymentInMonth);
        yearlyPrepayment += actualPrepaymentInMonth;
        totalInterest += interestForMonth;
        totalPrincipal += actualPrincipalPaid;

        if (balance <= 0) {
          yearFinishedEarly = true;
          break;
        }
      }

      amortization.push({
        year: currentYearDate + year,
        principal: Math.round(yearlyPrincipal),
        interest: Math.round(yearlyInterest),
        prepayment: Math.round(yearlyPrepayment),
        balance: Math.max(0, Math.round(balance)),
        paidPercent: Math.min(100, Math.round(((P - balance) / P) * 100))
      });

      if (yearFinishedEarly) break;
    }

    const totalPayable = totalInterest + P;
    const tenureSavedMonths = (tenure * 12) - monthsElapsed;
    const tenureSavedYears = Math.floor(tenureSavedMonths / 12);
    const remainingMonths = tenureSavedMonths % 12;

    // Standard totals without prepayment for comparison
    const standardTotalInterest = (emi * n) - P;

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalPayable),
      interestSaved: Math.round(standardTotalInterest - totalInterest),
      timeSaved: `${tenureSavedYears}y ${remainingMonths}m`,
      amortization,
      monthsElapsed
    };
  }, [amount, interestRate, tenure, prepayAmount, prepayFrequency, prepayStartYear]);

  const chartData = [
    { name: 'Principal Amount', value: amount, color: 'hsl(var(--primary))' },
    { name: 'Total Interest', value: calculationResults.totalInterest, color: 'hsl(var(--accent))' },
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           Professional Financial Planning
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Smart <span className="text-primary">EMI Calculator</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Plan your debt-free journey with AI-driven pre-payment modeling and interest saving insights.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-8">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Calculator className="w-6 h-6 text-primary" /> Loan Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-10">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">Loan Amount</Label>
                  <span className="text-primary font-black text-xl">{formatCurrency(amount)}</span>
                </div>
                <Slider 
                  value={[amount]} 
                  min={100000} 
                  max={20000000} 
                  step={100000} 
                  onValueChange={(v) => setAmount(v[0])}
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">Interest Rate (% p.a.)</Label>
                  <span className="text-primary font-black text-xl">{interestRate}%</span>
                </div>
                <Slider 
                  value={[interestRate]} 
                  min={5} 
                  max={15} 
                  step={0.1} 
                  onValueChange={(v) => setInterestRate(v[0])}
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">Tenure (Years)</Label>
                  <span className="text-primary font-black text-xl">{tenure} Yrs</span>
                </div>
                <Slider 
                  value={[tenure]} 
                  min={1} 
                  max={30} 
                  step={1} 
                  onValueChange={(v) => setTenure(v[0])}
                />
              </div>
            </CardContent>
          </Card>

          {/* Pre-payment Controls */}
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-accent/5 border border-accent/10">
            <CardHeader className="bg-accent/10 p-8 border-b">
              <CardTitle className="flex items-center gap-3 text-xl text-accent">
                <Zap className="w-6 h-6" /> Pre-payment Strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-4">
                <Label className="font-bold">Pre-payment Amount (₹)</Label>
                <Input 
                  type="number" 
                  value={prepayAmount || ''} 
                  placeholder="Extra amount to pay"
                  onChange={(e) => setPrepayAmount(Number(e.target.value))}
                  className="rounded-xl h-12"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label className="font-bold">Frequency</Label>
                  <Select 
                    value={prepayFrequency} 
                    onValueChange={(v) => setPrepayFrequency(v as any)}
                  >
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Every 3 Months</SelectItem>
                      <SelectItem value="half-yearly">Every 6 Months</SelectItem>
                      <SelectItem value="yearly">Every Year</SelectItem>
                      <SelectItem value="once">One-time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4">
                  <Label className="font-bold">Start Year</Label>
                  <Select 
                    value={prepayStartYear.toString()} 
                    onValueChange={(v) => setPrepayStartYear(Number(v))}
                  >
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: tenure }, (_, i) => i + 1).map(y => (
                        <SelectItem key={y} value={y.toString()}>Year {y}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-primary text-white">
              <p className="text-[10px] text-white/60 uppercase font-black mb-1">Standard Monthly EMI</p>
              <p className="text-5xl font-black mb-6">{formatCurrency(calculationResults.emi)}</p>
              
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white/60">Total Interest Payable</span>
                  <span className="font-bold">{formatCurrency(calculationResults.totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white/60">Total Amount</span>
                  <span className="font-bold">{formatCurrency(calculationResults.totalAmount)}</span>
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              <Card className="border-none shadow-xl rounded-[2.5rem] p-8 bg-white flex flex-col justify-center items-center h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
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
              </Card>

              {prepayAmount > 0 && (
                <Card className="border-none shadow-xl rounded-[2.5rem] p-8 bg-accent text-white overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                    <Zap className="w-16 h-16" />
                  </div>
                  <div className="relative z-10">
                    <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                       Pre-payment Benefits
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] text-white/60 uppercase font-black mb-1">Interest Saved</p>
                        <p className="text-2xl font-black">{formatCurrency(calculationResults.interestSaved)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-white/60 uppercase font-black mb-1">Tenure Reduced</p>
                        <p className="text-2xl font-black">{calculationResults.timeSaved}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-8 bg-slate-50 border-b">
              <CardTitle className="text-xl flex items-center gap-3 font-bold">
                <TableIcon className="w-6 h-6 text-primary" /> Updated Amortization Table
              </CardTitle>
              <CardDescription>Yearly split showing your fast-tracked path to home ownership.</CardDescription>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-4">Year</TableHead>
                    <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Principal (₹)</TableHead>
                    <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Interest (₹)</TableHead>
                    <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Pre-payment (₹)</TableHead>
                    <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Balance (₹)</TableHead>
                    <TableHead className="text-right font-black text-[10px] uppercase tracking-widest py-4">Equity (%)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {calculationResults.amortization.map((row) => (
                    <TableRow key={row.year} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="font-bold py-4">{row.year}</TableCell>
                      <TableCell className="text-right py-4">{formatCurrency(row.principal)}</TableCell>
                      <TableCell className="text-right text-accent py-4">{formatCurrency(row.interest)}</TableCell>
                      <TableCell className="text-right text-green-600 font-bold py-4">
                        {row.prepayment > 0 ? formatCurrency(row.prepayment) : "—"}
                      </TableCell>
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
      </div>
    </div>
  );
}
