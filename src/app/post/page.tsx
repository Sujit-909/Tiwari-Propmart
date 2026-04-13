
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Building2, Upload, CheckCircle2, MapPin, Landmark, ShieldCheck, Zap, Info, ArrowLeft, ArrowRight, TrendingUp, Map as MapIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

export default function PostPropertyPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="container py-32 px-4 max-w-4xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           PropNavX Verified Listings
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Sell or Rent with <span className="text-primary">AI Confidence</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
          PropVerse AI helps you list faster, reach verified buyers, and get the best market value.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sidebar Progress */}
        <aside className="lg:col-span-3 space-y-4">
           {[
             { id: 1, label: "Basic Info", icon: Info },
             { id: 2, label: "Location", icon: MapPin },
             { id: 3, label: "Financials", icon: Landmark },
             { id: 4, label: "Amenities", icon: Zap }
           ].map((s) => (
             <div key={s.id} className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${step === s.id ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'bg-white text-slate-400 opacity-60'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === s.id ? 'border-white bg-white/10' : 'border-slate-200'}`}>
                   {step > s.id ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <s.icon className="w-4 h-4" />}
                </div>
                <span className="font-bold text-sm">{s.label}</span>
             </div>
           ))}
        </aside>

        {/* Main Form */}
        <Card className="lg:col-span-9 border-none shadow-2xl rounded-[3rem] overflow-hidden">
          <CardHeader className="bg-slate-50 border-b p-10">
            <div className="flex justify-between items-center">
               <div>
                  <CardTitle className="text-3xl font-headline">Step {step}: {
                    step === 1 ? "Property Essentials" : 
                    step === 2 ? "Location & Map" : 
                    step === 3 ? "Pricing & Finance" : "Amenities & Lifestyle"
                  }</CardTitle>
                  <CardDescription className="text-base mt-2">Fill in the details to generate your AI-optimized listing.</CardDescription>
               </div>
               <Badge className="bg-primary px-4 py-1.5 text-lg font-black">{Math.round((step/totalSteps)*100)}%</Badge>
            </div>
          </CardHeader>

          <CardContent className="p-12 space-y-8">
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-base font-bold">Listing Type</Label>
                    <Select defaultValue="sell">
                      <SelectTrigger className="h-14 rounded-2xl text-lg font-medium"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sell">For Sale</SelectItem>
                        <SelectItem value="rent">For Rent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-base font-bold">Property Category</Label>
                    <Select defaultValue="apartment">
                      <SelectTrigger className="h-14 rounded-2xl text-lg font-medium"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apartment">Apartment / Flat</SelectItem>
                        <SelectItem value="villa">Luxury Villa</SelectItem>
                        <SelectItem value="commercial">Commercial Office</SelectItem>
                        <SelectItem value="plot">Residential Plot</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-base font-bold">Project / Building Name</Label>
                  <Input placeholder="e.g. Oberoi Sky City, Lodha Park" className="h-14 rounded-2xl text-lg" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-base font-bold">AI Property Description</Label>
                    <Badge variant="outline" className="text-accent border-accent/20 bg-accent/5"><Sparkles className="w-3 h-3 mr-1" /> Smart Generate</Badge>
                  </div>
                  <Textarea placeholder="Tell us about your home's unique features..." className="min-h-[120px] rounded-2xl text-lg p-6" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-3">
                  <Label className="text-base font-bold">Address / Street Name</Label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-6 h-6" />
                    <Input placeholder="Search on map..." className="h-16 pl-14 rounded-2xl text-lg shadow-inner" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-3">
                     <Label className="text-base font-bold">Locality</Label>
                     <Input placeholder="e.g. Bandra West" className="h-14 rounded-2xl text-lg" />
                   </div>
                   <div className="space-y-3">
                     <Label className="text-base font-bold">City</Label>
                     <Input placeholder="e.g. Mumbai" className="h-14 rounded-2xl text-lg" />
                   </div>
                </div>
                <Card className="bg-slate-50 border-dashed border-2 p-10 text-center rounded-[2.5rem]">
                   <MapIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                   <p className="text-muted-foreground font-medium">Map feature: Pin will be automatically captured using your GPS</p>
                </Card>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                 <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <Label className="text-base font-bold">Expected Price (₹)</Label>
                       <Input type="number" placeholder="e.g. 15000000" className="h-14 rounded-2xl text-lg" />
                       <p className="text-xs text-primary font-bold">Avg. Locality Price: ₹ 1.45 Cr</p>
                    </div>
                    <div className="space-y-3">
                       <Label className="text-base font-bold">Area (Sq.Ft)</Label>
                       <Input type="number" placeholder="e.g. 1200" className="h-14 rounded-2xl text-lg" />
                    </div>
                 </div>
                 <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2rem] flex gap-6 items-start">
                    <TrendingUp className="w-10 h-10 text-primary shrink-0" />
                    <div>
                       <h5 className="font-black text-primary text-xl mb-2">Demand Insight</h5>
                       <p className="text-blue-700 font-medium">This locality is seeing a 15% YoY price appreciation. We recommend listing at ₹ 1.6 Cr for faster closure.</p>
                    </div>
                 </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                 <h4 className="text-2xl font-bold mb-6">Essential Features</h4>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {["Pool", "Gym", "Power Backup", "Clubhouse", "Gated Security", "Parking", "Lift", "Garden", "Vastu"].map(a => (
                      <div key={a} className="flex items-center justify-between p-5 border-2 rounded-2xl hover:border-primary transition-colors cursor-pointer group">
                         <span className="font-bold text-slate-600 group-hover:text-primary">{a}</span>
                         <Switch className="data-[state=checked]:bg-primary" />
                      </div>
                    ))}
                 </div>
              </div>
            )}

            <div className="pt-12 border-t flex gap-6">
              <Button 
                variant="outline" 
                className="flex-1 h-14 rounded-2xl text-lg font-black gap-2" 
                onClick={prevStep}
                disabled={step === 1}
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </Button>
              <Button 
                className="flex-[2] h-14 rounded-2xl text-lg font-black gap-2 shadow-2xl shadow-primary/30" 
                onClick={step === totalSteps ? () => alert("Listing Live!") : nextStep}
              >
                {step === totalSteps ? "Publish Verified Listing" : "Continue"} <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
