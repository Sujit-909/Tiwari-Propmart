
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from "@/components/ui/accordion";
import { 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  FileText, 
  Search, 
  Clock, 
  ArrowRight,
  Shield,
  Home,
  Building2,
  AlertTriangle,
  HelpCircle,
  Users,
  Star
} from 'lucide-react';
import Image from 'next/image';

const INSURERS = [
  {
    id: 'hdfc-ergo',
    name: "HDFC ERGO General Insurance",
    coverageType: "Structure + Contents",
    premium: "₹ 5,000",
    sumInsured: "₹ 50L",
    benefits: "Fire, Theft, Natural Disaster",
    claimRatio: "98%",
    logo: "https://picsum.photos/seed/hdfcergo/100/100"
  },
  {
    id: 'icici-lombard',
    name: "ICICI Lombard General Insurance",
    coverageType: "Comprehensive",
    premium: "₹ 6,200",
    sumInsured: "₹ 60L",
    benefits: "All-risk cover",
    claimRatio: "97%",
    logo: "https://picsum.photos/seed/icicilombard/100/100"
  },
  {
    id: 'bajaj-allianz',
    name: "Bajaj Allianz General Insurance",
    coverageType: "Basic + Add-ons",
    premium: "₹ 4,500",
    sumInsured: "₹ 40L",
    benefits: "Affordable basic cover",
    claimRatio: "96%",
    logo: "https://picsum.photos/seed/bajajallianz/100/100"
  }
];

export default function HomeInsurancePage() {
  const steps = [
    {
      icon: Search,
      title: "1. Property Risk Assessment",
      desc: "Our AI evaluates your property location against seismic zones, flood histories, and local crime data."
    },
    {
      icon: FileText,
      title: "2. Customized Plan Selection",
      desc: "Choose between structural only or comprehensive cover including expensive internal assets."
    },
    {
      icon: ShieldCheck,
      title: "3. Digital Policy Issuance",
      desc: "Complete your KYC and get your policy document instantly via our secure API integration."
    },
    {
      icon: Sparkles,
      title: "4. Claim Concierge Support",
      desc: "Access our priority claim desk for expedited documentation and settlement tracking."
    }
  ];

  const faqs = [
    {
      q: "What is the difference between Structure and Contents insurance?",
      a: "Structure insurance covers the physical building (walls, roof, floor) against damages. Contents insurance covers everything inside the home like furniture, electronics, and jewelry against theft or damage."
    },
    {
      q: "How is the 'Sum Insured' calculated for home insurance?",
      a: "For the structure, it is usually based on the cost of reconstruction (Area x Construction Cost per Sq.Ft) and not the market value. For contents, it's based on the market value of the items."
    },
    {
      q: "Does home insurance cover damages from natural disasters?",
      a: "Yes, standard comprehensive policies cover damages from earthquakes, floods, storms, and lightning. However, it's always best to check the specific policy inclusions."
    },
    {
      q: "Is jewelry covered under a standard home insurance policy?",
      a: "Standard policies usually have a limit for jewelry. For high-value items, you may need a separate 'Valuables' add-on or specific endorsement."
    },
    {
      q: "What are common exclusions in home insurance?",
      a: "Common exclusions include normal wear and tear, willful destruction, damages due to war or nuclear perils, and properties that have been unoccupied for a long period (usually 30+ days)."
    }
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
           Asset Protection Ecosystem
        </Badge>
        <h1 className="text-5xl font-bold font-headline mb-4">Home Insurance <span className="text-primary">Solutions</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Comprehensive protection for your home and assets with India's highest-rated insurance partners.
        </p>
      </div>

      <div className="space-y-24 animate-in fade-in duration-700">
        {/* Market Comparison Section */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold font-headline mb-4">Compare Market Leaders</h3>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
          </div>
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6 pl-8">Insurer</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6">Coverage Type</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6">Premium (₹/yr)</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6">Sum Insured</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6">Key Benefits</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6">Claim Ratio</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest py-6 text-right pr-8">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {INSURERS.map((insurer) => (
                    <TableRow key={insurer.id} className="group hover:bg-slate-50/50 transition-colors border-b last:border-0">
                      <TableCell className="py-8 pl-8">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden relative border bg-white p-1 shrink-0">
                            <Image src={insurer.logo} fill alt={insurer.name} className="object-contain" />
                          </div>
                          <div className="font-black text-sm leading-tight max-w-[180px]">{insurer.name}</div>
                        </div>
                      </TableCell>
                      <TableCell className="py-8">
                        <Badge className="bg-slate-100 text-slate-600 border-none text-[10px] font-bold">{insurer.coverageType}</Badge>
                      </TableCell>
                      <TableCell className="py-8">
                        <div className="font-black text-primary">{insurer.premium}</div>
                      </TableCell>
                      <TableCell className="py-8 font-bold">{insurer.sumInsured}</TableCell>
                      <TableCell className="py-8">
                        <div className="text-xs text-muted-foreground max-w-[150px] leading-relaxed">{insurer.benefits}</div>
                      </TableCell>
                      <TableCell className="py-8">
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-black text-green-600">{insurer.claimRatio}</div>
                          <TrendingUp className="w-3 h-3 text-green-600" />
                        </div>
                      </TableCell>
                      <TableCell className="py-8 text-right pr-8">
                        <Button className="h-10 px-6 rounded-xl font-bold shadow-lg shadow-primary/10">Get Quote</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>

        {/* How It Works Section */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold font-headline mb-4">How We Work</h3>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <Card key={i} className="border-none shadow-xl rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <step.icon className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-lg mb-4 leading-tight">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto space-y-12 pb-20">
          <div className="text-center">
            <h3 className="text-3xl font-bold font-headline mb-4">Insurance FAQ</h3>
            <p className="text-muted-foreground">Expert answers to common home insurance queries.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-slate-200">
                <AccordionTrigger className="text-left font-bold py-6 hover:no-underline hover:text-primary transition-colors">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-8 text-base">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
