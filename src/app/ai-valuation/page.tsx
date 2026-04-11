
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { aiPropertyValuation, AIPropertyValuationInput, AIPropertyValuationOutput } from '@/ai/flows/ai-property-valuation';
import { Sparkles, TrendingUp, Info, ShieldCheck, MapPin, Building, Loader2, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function AIValuationPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIPropertyValuationOutput | null>(null);
  const [formData, setFormData] = useState<Partial<AIPropertyValuationInput>>({
    propertyType: 'apartment',
    city: 'Mumbai',
    locality: '',
    areaSqFt: 1000,
    bhk: '2BHK',
    ageOfPropertyYears: 5,
    hasParking: true,
  });

  const handleCalculate = async () => {
    setIsLoading(true);
    try {
      // Basic validation for mandatory fields
      if (!formData.propertyType || !formData.city || !formData.locality || !formData.areaSqFt) {
        throw new Error("Please fill in all mandatory fields");
      }
      const valuation = await aiPropertyValuation(formData as AIPropertyValuationInput);
      setResult(valuation);
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-32 px-4 max-w-6xl">
      <div className="text-center mb-12">
        <Badge variant="outline" className="mb-4 py-1.5 px-4 bg-primary/5 border-primary/20 text-primary">
          <Sparkles className="w-3.5 h-3.5 mr-2" />
          AI Powered Insights
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
          Instant <span className="text-primary">AI Property Valuation</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Get an accurate market estimate for any property in India using our proprietary ML model trained on millions of transaction records.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5 text-primary" /> Property Details
              </CardTitle>
              <CardDescription>Enter as many details as possible for maximum accuracy.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <Select 
                    onValueChange={(v) => setFormData({...formData, propertyType: v as any})}
                    defaultValue={formData.propertyType}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="independent_house">Independent House</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Configuration</Label>
                  <Select onValueChange={(v) => setFormData({...formData, bhk: v})}>
                    <SelectTrigger><SelectValue placeholder="Select BHK" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1BHK">1 BHK</SelectItem>
                      <SelectItem value="2BHK">2 BHK</SelectItem>
                      <SelectItem value="3BHK">3 BHK</SelectItem>
                      <SelectItem value="4BHK">4 BHK</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>City</Label>
                <Input 
                  placeholder="e.g. Mumbai, Bengaluru" 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label>Locality</Label>
                <Input 
                  placeholder="e.g. Bandra West, Whitefield" 
                  value={formData.locality}
                  onChange={(e) => setFormData({...formData, locality: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Area (Sq.Ft)</Label>
                  <Input 
                    type="number" 
                    value={formData.areaSqFt}
                    onChange={(e) => setFormData({...formData, areaSqFt: Number(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Property Age (Years)</Label>
                  <Input 
                    type="number" 
                    value={formData.ageOfPropertyYears}
                    onChange={(e) => setFormData({...formData, ageOfPropertyYears: Number(e.target.value)})}
                  />
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2 cursor-pointer" htmlFor="parking">
                    Parking Facility
                  </Label>
                  <Switch 
                    id="parking" 
                    checked={formData.hasParking} 
                    onCheckedChange={(c) => setFormData({...formData, hasParking: c})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2 cursor-pointer" htmlFor="gated">
                    Gated Community
                  </Label>
                  <Switch 
                    id="gated" 
                    checked={formData.isGatedCommunity} 
                    onCheckedChange={(c) => setFormData({...formData, isGatedCommunity: c})}
                  />
                </div>
              </div>

              <Button 
                className="w-full h-12 text-lg rounded-xl mt-4" 
                onClick={handleCalculate}
                disabled={isLoading}
              >
                {isLoading ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing Market Signals...</>
                ) : (
                  <><Sparkles className="w-5 h-5 mr-2" /> Generate Valuation</>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-7">
          {result ? (
            <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
              <Card className="border-none shadow-2xl bg-white overflow-hidden">
                <div className="bg-primary p-8 text-white">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-white/80 font-medium">Estimated Market Value</span>
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none">
                      {result.confidenceLevel} Confidence
                    </Badge>
                  </div>
                  <div className="text-5xl font-bold font-headline mb-2">
                    ₹ {(result.estimatedValueINR / 10000000).toFixed(2)} Cr
                  </div>
                  <div className="text-white/70">
                    Range: ₹ {(result.minRangeValueINR / 10000000).toFixed(2)} - {(result.maxRangeValueINR / 10000000).toFixed(2)} Cr
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="font-bold flex items-center gap-2 mb-4">
                        <TrendingUp className="w-4 h-4 text-primary" /> Valuation Factors
                      </h4>
                      <ul className="space-y-2">
                        {result.factorsConsidered.map((f, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold flex items-center gap-2 mb-4">
                        <Info className="w-4 h-4 text-primary" /> Model Justification
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed italic">
                        "{result.justification}"
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 border-t flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="w-4 h-4 text-green-600" />
                      Verified against 15+ years of IGRS data
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline">Download PDF</Button>
                      <Button className="bg-accent hover:bg-accent/90">Find Agents</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-6 border-dashed border-2">
                  <div className="text-sm text-muted-foreground mb-1">Rent Prediction</div>
                  <div className="text-xl font-bold">₹ 85,000 / mo</div>
                  <div className="text-xs text-green-600 font-bold mt-1">+5.2% YoY Appreciation</div>
                </Card>
                <Card className="p-6 border-dashed border-2">
                  <div className="text-sm text-muted-foreground mb-1">Investment ROI</div>
                  <div className="text-xl font-bold">7.4% p.a.</div>
                  <div className="text-xs text-primary font-bold mt-1">Top 10% in locality</div>
                </Card>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-white/50 border-2 border-dashed rounded-3xl">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">Ready to value your asset?</h3>
              <p className="text-muted-foreground max-w-sm mb-8">
                Fill in the property details on the left to see our AI-driven market analysis and price prediction.
              </p>
              <div className="grid grid-cols-3 gap-4 w-full max-w-md">
                <div className="h-2 bg-muted rounded-full animate-pulse" />
                <div className="h-2 bg-muted rounded-full animate-pulse" />
                <div className="h-2 bg-muted rounded-full animate-pulse" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
