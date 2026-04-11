
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Building2, Upload, CheckCircle2 } from 'lucide-react';

export default function PostPropertyPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="container py-32 px-4 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold font-headline mb-2">Sell or Rent your Property <span className="text-primary">Faster</span></h1>
        <p className="text-muted-foreground">List with PropVerse AI to reach 10x more qualified buyers.</p>
      </div>

      <Card className="border-none shadow-2xl">
        <CardHeader className="border-b bg-muted/20">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>List Your Property</CardTitle>
              <CardDescription>Step {step} of 3: Basic Details</CardDescription>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3].map((s) => (
                <div key={s} className={`h-1.5 w-8 rounded-full ${s <= step ? 'bg-primary' : 'bg-muted'}`} />
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>I want to...</Label>
              <Select defaultValue="sell">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sell">Sell</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Property Type</Label>
              <Select defaultValue="apartment">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="house">Independent House</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Property Address</Label>
            <Input placeholder="Flat No, Building Name, Locality" />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Expected Price (₹)</Label>
              <Input type="number" placeholder="e.g. 15000000" />
            </div>
            <div className="space-y-2">
              <Label>Area (Sq.Ft)</Label>
              <Input type="number" placeholder="e.g. 1200" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>AI Description Generator</Label>
            <div className="relative">
              <Textarea 
                placeholder="Briefly describe your property (e.g., 3BHK with sea view in Worli)" 
                className="min-h-[100px]"
              />
              <Button variant="outline" size="sm" className="absolute bottom-2 right-2 gap-2 text-primary border-primary/20 bg-primary/5">
                <Sparkles className="w-3.5 h-3.5" /> Enhance with AI
              </Button>
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <Button variant="outline" className="flex-1">Save for Later</Button>
            <Button className="flex-1" onClick={() => setStep(step + 1)}>Continue to Photos</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
