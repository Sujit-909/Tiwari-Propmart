
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateLegalHealthReport, LegalHealthReportInput, LegalHealthReportOutput } from '@/ai/flows/legal-health-report-generation';
import { ShieldCheck, Search, AlertTriangle, CheckCircle, FileText, ExternalLink, Loader2, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function LegalCheckPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<LegalHealthReportOutput | null>(null);
  const [scanDate, setScanDate] = useState<string>('');
  const [formData, setFormData] = useState<LegalHealthReportInput>({
    propertyName: '',
    propertyAddress: ''
  });

  useEffect(() => {
    setScanDate(new Date().toLocaleDateString());
  }, []);

  const handleGenerate = async () => {
    if (!formData.propertyName || !formData.propertyAddress) return;
    setIsLoading(true);
    try {
      const res = await generateLegalHealthReport(formData);
      setReport(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (score: string) => {
    switch(score) {
      case 'Low': return 'bg-green-100 text-green-700 border-green-200';
      case 'Medium': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="container py-32 px-4 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
          Property <span className="text-accent">Legal Health Check</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          AI-driven due diligence for Indian real estate. We scan RERA portals, litigation records, and encumbrance data for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle>Scan Property</CardTitle>
              <CardDescription>Enter project details to run AI scan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Input 
                  placeholder="Project Name (e.g. Lodha Belmondo)" 
                  value={formData.propertyName}
                  onChange={(e) => setFormData({...formData, propertyName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Input 
                  placeholder="Address or Locality" 
                  value={formData.propertyAddress}
                  onChange={(e) => setFormData({...formData, propertyAddress: e.target.value})}
                />
              </div>
              <Button 
                className="w-full bg-accent hover:bg-accent/90" 
                onClick={handleGenerate}
                disabled={isLoading || !formData.propertyName}
              >
                {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Scanning State Records...</> : "Run AI Due Diligence"}
              </Button>
              <p className="text-[10px] text-center text-muted-foreground pt-2">
                * Our AI analyzes public records. For final transactions, please consult a legal professional.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          {report ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <Card className="border-none shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div>
                    <CardTitle className="text-2xl">{report.reportSummary.split('.')[0]}</CardTitle>
                    <CardDescription>Scan completed on {scanDate}</CardDescription>
                  </div>
                  <Badge className={`px-4 py-1 text-sm font-bold border ${getRiskColor(report.riskScore)}`}>
                    {report.riskScore} Risk
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="p-4 bg-muted rounded-xl text-sm leading-relaxed">
                    {report.reportSummary}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-xl space-y-2">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        <ShieldCheck className={`w-4 h-4 ${report.reraStatus.isRegistered ? 'text-green-600' : 'text-red-500'}`} />
                        RERA Status
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {report.reraStatus.status}
                        {report.reraStatus.complaintsCount > 0 && <div className="text-red-500 font-semibold">{report.reraStatus.complaintsCount} Complaints</div>}
                      </div>
                    </div>
                    <div className="p-4 border rounded-xl space-y-2">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        <AlertTriangle className={`w-4 h-4 ${report.litigationHistory.hasLitigation ? 'text-red-500' : 'text-green-600'}`} />
                        Litigation
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {report.litigationHistory.casesCount} Known Cases
                        {report.litigationHistory.ncltFilings && <div className="text-red-500 font-semibold">NCLT Filings Found</div>}
                      </div>
                    </div>
                    <div className="p-4 border rounded-xl space-y-2">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        <CheckCircle className={`w-4 h-4 ${report.encumbranceStatus.hasEncumbrance ? 'text-orange-500' : 'text-green-600'}`} />
                        Encumbrance
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {report.encumbranceStatus.hasEncumbrance ? 'Active Claims' : 'No Claims Found'}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-bold">Detailed Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex gap-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div><strong>RERA Compliance:</strong> {report.reraStatus.delayedPossession ? 'Reports of delayed possession found in buyer forums.' : 'Project is within stated delivery timelines.'}</div>
                      </div>
                      <div className="flex gap-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div><strong>Title Search:</strong> {report.encumbranceStatus.details}</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 flex gap-4">
                    <Button className="flex-1 items-center gap-2">
                      <FileText className="w-4 h-4" /> Download PDF Report
                    </Button>
                    <Button variant="outline" className="flex-1 items-center gap-2">
                      <ExternalLink className="w-4 h-4" /> SRO Records
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="bg-white/50 border-2 border-dashed rounded-3xl p-16 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">Scan for Legal Security</h3>
              <p className="text-muted-foreground max-w-sm">Enter a property or project name on the left to start your AI-powered legal audit.</p>
              <div className="mt-8 flex gap-2">
                {[1,2,3,4].map(i => <div key={i} className="w-8 h-1 bg-muted rounded-full" />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
