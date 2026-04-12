
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Calculator, 
  TrendingUp, 
  PieChart as PieChartIcon,
  Table as TableIcon,
  ArrowRight,
  Info
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function LoanEMICalculatorPage() {
  const [amount, setAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const financialStats = useMemo(() => {
    const p = amount;
    const r = interestRate / (12 * 100);
    const n = tenure * 12;
    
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
  }, [amount, interestRate, tenure]);

  const amortizationData = useMemo(() => {
    const p = amount;
    const r = interestRate / (12 * 100);
    const n = tenure * 12;
    const emi = financialStats.emi;
    
    const data = [];
    let remainingBalance = p;
    let totalPrincipalPaid = 0;
    const currentYear = new Date().getFullYear();

    for (let year = 1; year <= tenure; year++) {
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
  }, [amount, tenure, financialStats, interestRate]);

  const chartData = [
    { name: 'Principal Amount', value: financialStats.principal, color: 'hsl(var(--primary))' },
    { name: 'Interest Amount', value: financialStats.totalInterest, color: 'hsl(var(--accent))' },
  ];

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
           Interactive Financial Tools
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Home Loan <span className="text-primary">EMI Calculator</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Visualize your repayment journey with our professional amortization engine.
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
                  <Label className="font-bold">Loan Amount (₹)</Label>
                  <span className="text-primary font-black text-xl">{formatCurrency(amount)}</span>
                </div>
                <Slider 
                  value={[amount]} 
                  min={100000} 
                  max={20000000} 
                  step={100000} 
                  onValueChange={(v) => setAmount(v[0])}
                />
                <Input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="rounded-xl h-12"
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">Interest Rate (% p.a.)</Label>
                  <span className="text-primary font-black text-xl">{interestRate}%</span>
                </div>
                <Slider 
                  value={[interestRate]} 
                  min={1} 
                  max={20} 
                  step={0.1} 
                  onValueChange={(v) => setInterestRate(v[0])}
                />
                <Input 
                  type="number" 
                  value={interestRate} 
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="rounded-xl h-12"
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">Tenure (Years)</Label>
                  <span className="text-primary font-black text-xl">{tenure} Years</span>
                </div>
                <Slider 
                  value={[tenure]} 
                  min={1} 
                  max={30} 
                  step={1} 
                  onValueChange={(v) => setTenure(v[0])}
                />
                <Input 
                  type="number" 
                  value={tenure} 
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="rounded-xl h-12"
                />
              </div>

              <div className="p-6 bg-accent/5 rounded-2xl border border-accent/20 flex gap-4">
                 <Info className="w-6 h-6 text-accent shrink-0" />
                 <p className="text-sm text-slate-600 leading-relaxed italic">
                    Note: This is an indicative calculation. Actual EMI and rates depend on the lending bank and your profile.
                 </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-xl rounded-[2.5rem] p-8 bg-primary text-white">
              <p className="text-[10px] text-white/60 uppercase font-black mb-1">Monthly Home Loan EMI</p>
              <p className="text-5xl font-black">{formatCurrency(financialStats.emi)}</p>
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                 <div>
                    <p className="text-[10px] text-white/50 uppercase font-bold">Total Interest</p>
                    <p className="text-lg font-bold">{formatCurrency(financialStats.totalInterest)}</p>
                 </div>
                 <div>
                    <p className="text-[10px] text-white/50 uppercase font-bold">Total Amount</p>
                    <p className="text-lg font-bold">{formatCurrency(financialStats.totalAmount)}</p>
                 </div>
              </div>
            </Card>

            <Card className="border-none shadow-xl rounded-[2.5rem] p-8 flex flex-col justify-center">
               <div className="h-[200px]">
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
               </div>
            </Card>
          </div>

          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-8 bg-slate-50 border-b">
              <CardTitle className="text-xl flex items-center gap-3 font-bold">
                <TableIcon className="w-6 h-6 text-primary" /> Yearly Amortization Schedule
              </CardTitle>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-4">Year</TableHead>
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
      </div>
    </div>
  );
}
