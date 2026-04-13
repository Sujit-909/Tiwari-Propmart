
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from "@/components/ui/accordion";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  FileText, 
  Search, 
  ArrowRight,
  Home,
  Building2,
  Phone,
  Mail,
  MapPin,
  Banknote,
  Construction,
  Shield,
  Zap,
  Info,
  ArrowLeft,
  Check,
  Clock,
  AlertTriangle,
  UserPlus,
  MessageSquare,
  Headphones,
  Calendar,
  User
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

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
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    property: {
      type: 'Apartment',
      usage: 'Self-occupied',
      construction: 'RCC',
    },
    owner: {
      fullName: '',
      mobile: '',
      email: '',
      pan: '',
    },
    location: {
      fullAddress: '',
      city: '',
      state: '',
      pincode: '',
      floorNumber: '',
      buildingName: '',
    },
    value: {
      structure: '',
      contents: '',
    },
    specs: {
      area: '',
      year: '',
      floors: '',
      age: '',
    },
    coverage: {
      type: 'Comprehensive',
      risks: ['Fire', 'Flood', 'Earthquake', 'Theft', 'Storm'],
      addons: [] as string[],
    },
    existing: {
      alreadyInsured: false,
      insurer: '',
      expiry: '',
    }
  });

  const steps = [
    {
      icon: Search,
      title: "1. Risk Assessment",
      desc: "Our AI evaluates location risks against seismic and flood data."
    },
    {
      icon: FileText,
      title: "2. Plan Selection",
      desc: "Choose between structural only or comprehensive cover."
    },
    {
      icon: ShieldCheck,
      title: "3. Digital Issuance",
      desc: "Complete KYC and get your policy document instantly."
    },
    {
      icon: Sparkles,
      title: "4. Claim Concierge",
      desc: "Access our priority desk for expedited documentation."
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
    }
  ];

  const handleQuoteSubmit = () => {
    toast({
      title: "Quote request submitted",
      description: "Our underwriters are processing your premium. You will receive quotes from 3 partners via email.",
    });
    setShowQuoteForm(false);
  };

  const handleCallbackRequest = () => {
    toast({
      title: "Callback Request Received",
      description: "A Navneet Insurance Expert will call you within the requested time slot.",
    });
    setIsContactDialogOpen(false);
  };

  return (
    <div className="container py-32 px-4 max-w-7xl">
      {!showQuoteForm ? (
        <div className="animate-in fade-in duration-700">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Asset Protection Ecosystem
            </Badge>
            <h1 className="text-5xl font-bold font-headline mb-4">Home Insurance <span className="text-primary">Solutions</span></h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Comprehensive protection for your home and assets with India's highest-rated insurance partners.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setShowQuoteForm(true)}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Get Professional Quote <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => setIsContactDialogOpen(true)}
              >
                Consult with Expert <Phone className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          <div className="space-y-24">
            {/* Market Comparison Section */}
            <div className="space-y-12">
              <div className="text-center">
                <h3 className="text-3xl font-bold font-headline mb-4 text-slate-900">Compare Market Leaders</h3>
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
                            <Button onClick={() => setShowQuoteForm(true)} className="h-10 px-6 rounded-xl font-bold shadow-lg shadow-primary/10">Get Quote</Button>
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
                <h3 className="text-3xl font-bold font-headline mb-4 text-slate-900">Expert Process</h3>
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
                <h3 className="text-3xl font-bold font-headline mb-4 text-slate-900">Insurance Intelligence</h3>
                <p className="text-muted-foreground">Professional answers to common home insurance queries.</p>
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
      ) : (
        <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <div className="flex justify-between items-center mb-8">
            <Button 
              variant="ghost" 
              className="font-bold gap-2 text-primary" 
              onClick={() => setShowQuoteForm(false)}
            >
              <ArrowLeft className="w-4 h-4" /> Return to Overview
            </Button>
            
            <Button 
              variant="outline" 
              className="font-bold gap-2 text-primary border-primary/20 bg-primary/5 rounded-xl"
              onClick={() => setIsContactDialogOpen(true)}
            >
              <Headphones className="w-4 h-4" /> Contact Advisor
            </Button>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-4xl font-black font-headline text-slate-900">Home Insurance Application</h2>
            <p className="text-muted-foreground text-lg mt-2">Enter your property and coverage requirements for a legacy-backed quote.</p>
          </div>

          <div className="space-y-10">
            {/* 1. Basic Property Details */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Building2 className="w-6 h-6 text-primary" /> 1. Basic Property Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Property Type</Label>
                    <Select defaultValue={formData.property.type} onValueChange={(v) => setFormData({...formData, property: {...formData.property, type: v}})}>
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Apartment">Apartment</SelectItem>
                        <SelectItem value="Villa">Villa</SelectItem>
                        <SelectItem value="Independent House">Independent House</SelectItem>
                        <SelectItem value="Commercial">Commercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Usage Type</Label>
                    <Select defaultValue={formData.property.usage} onValueChange={(v) => setFormData({...formData, property: {...formData.property, usage: v}})}>
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Self-occupied">Self-occupied</SelectItem>
                        <SelectItem value="Rented">Rented</SelectItem>
                        <SelectItem value="Vacant">Vacant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Construction Type</Label>
                    <Select defaultValue={formData.property.construction} onValueChange={(v) => setFormData({...formData, property: {...formData.property, construction: v}})}>
                      <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="RCC">RCC (Framed Structure)</SelectItem>
                        <SelectItem value="Non-RCC">Non-RCC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 2. Location Details */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <MapPin className="w-6 h-6 text-primary" /> 2. Location Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Address</Label>
                  <Input placeholder="House No, Street Name, Area" className="h-14 rounded-2xl" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">City</Label>
                    <Input placeholder="City" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">State</Label>
                    <Input placeholder="State" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Pincode</Label>
                    <Input placeholder="6-digit Pincode" className="h-14 rounded-2xl" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Building Name / Society</Label>
                    <Input placeholder="e.g. Navneet Residency" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Floor Number (if any)</Label>
                    <Input placeholder="e.g. 5th Floor" className="h-14 rounded-2xl" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3. Owner Details */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <ShieldCheck className="w-6 h-6 text-primary" /> 3. Owner Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name (As per Aadhar)</Label>
                    <Input placeholder="Legal Full Name" className="h-14 rounded-2xl" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">PAN Number (Optional)</Label>
                    <Input placeholder="ABCDE1234F" className="h-14 rounded-2xl uppercase" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                      {isMobileVerified ? (
                        <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-[9px] uppercase font-black border-none px-2 py-0.5"><Check className="w-2 h-2 mr-1" /> Verified</Badge>
                      ) : (
                        <button onClick={() => setIsMobileVerified(true)} className="text-[10px] font-black text-primary uppercase hover:underline">Verify OTP</button>
                      )}
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email ID</Label>
                      {isEmailVerified ? (
                        <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-[9px] uppercase font-black border-none px-2 py-0.5"><Check className="w-2 h-2 mr-1" /> Verified</Badge>
                      ) : (
                        <button onClick={() => setIsEmailVerified(true)} className="text-[10px] font-black text-primary uppercase hover:underline">Verify Email</button>
                      )}
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="name@example.com" className="h-14 rounded-2xl pl-12" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 4. Property Value & Specs */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Banknote className="w-6 h-6 text-primary" /> 4. Property Value & Specifications
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary" /> Sum Insured (Values)
                    </h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Structure Value (₹)</Label>
                          <span className="text-[10px] text-primary font-bold">Cost to rebuild only</span>
                        </div>
                        <Input type="number" placeholder="e.g. 5000000" className="h-14 rounded-2xl text-lg font-bold" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Contents Value (₹)</Label>
                          <span className="text-[10px] text-primary font-bold">Furniture, electronics, etc.</span>
                        </div>
                        <Input type="number" placeholder="e.g. 1000000" className="h-14 rounded-2xl text-lg font-bold" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" /> Physical Specs
                    </h4>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Built-up Area (Sq Ft)</Label>
                        <Input type="number" placeholder="e.g. 1200" className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Year of Const.</Label>
                        <Input type="number" placeholder="e.g. 2015" className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Floors</Label>
                        <Input type="number" placeholder="e.g. 20" className="h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Property Age</Label>
                        <Input type="number" placeholder="Years" className="h-12 rounded-xl" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 5. Coverage & Add-ons */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-slate-50 p-8 border-b">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <ShieldCheck className="w-6 h-6 text-primary" /> 5. Coverage & Add-ons
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="space-y-6">
                  <Label className="text-sm font-black uppercase tracking-widest text-slate-900">Select Coverage Architecture</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['Structure Only', 'Contents Only', 'Comprehensive'].map((type) => (
                      <button 
                        key={type}
                        onClick={() => setFormData({...formData, coverage: {...formData.coverage, type}})}
                        className={`p-6 border-2 rounded-[2rem] text-left transition-all group ${formData.coverage.type === type ? 'border-primary bg-primary/5 shadow-lg' : 'hover:border-slate-200 bg-white'}`}
                      >
                        <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${formData.coverage.type === type ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}`}>
                          <Shield className="w-5 h-5" />
                        </div>
                        <div className="font-black text-lg mb-1">{type}</div>
                        {type === 'Comprehensive' && <Badge className="bg-primary text-white border-none text-[8px] uppercase font-black">Expert Recommendation</Badge>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6">
                  <div className="space-y-6">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" /> Standard Risks Included
                    </Label>
                    <div className="grid grid-cols-2 gap-4">
                      {['Fire', 'Flood', 'Earthquake', 'Theft', 'Storm', 'Lightning'].map(risk => (
                        <div key={risk} className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <Check className="w-3 h-3 text-green-600" /> {risk}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" /> Premium Add-ons (Recommended)
                    </Label>
                    <div className="space-y-3">
                      {[
                        { id: 'rent', label: 'Loss of Rent Cover' },
                        { id: 'accident', label: 'Personal Accident Cover' },
                        { id: 'valuables', label: 'Valuable Items Cover (Jewelry)' },
                        { id: 'accom', label: 'Temporary Accommodation' },
                        { id: 'terrorism', label: 'Terrorism Cover' }
                      ].map(addon => (
                        <div key={addon.id} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-slate-50 transition-colors">
                          <Label htmlFor={addon.id} className="font-bold cursor-pointer">{addon.label}</Label>
                          <Checkbox id={addon.id} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 6. Existing Insurance */}
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-slate-900 text-white">
              <CardHeader className="p-8 border-b border-white/10">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Clock className="w-6 h-6 text-accent" /> 6. Existing Insurance (Optional)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="flex items-center justify-between max-w-sm">
                  <Label className="text-lg font-bold">Already insured?</Label>
                  <Switch 
                    checked={formData.existing.alreadyInsured} 
                    onCheckedChange={(c) => setFormData({...formData, existing: {...formData.existing, alreadyInsured: c}})}
                  />
                </div>
                {formData.existing.alreadyInsured && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
                    <div className="space-y-3">
                      <Label className="text-xs font-bold uppercase tracking-widest text-white/60">Current Insurer</Label>
                      <Input placeholder="Insurer Name" className="h-14 rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/20" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-bold uppercase tracking-widest text-white/60">Expiry Date</Label>
                      <Input type="date" className="h-14 rounded-2xl bg-white/10 border-white/20 text-white" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="pt-8">
              <Button 
                onClick={handleQuoteSubmit}
                className="w-full h-20 rounded-[2rem] text-2xl font-black gap-3 shadow-2xl shadow-primary/30"
              >
                Generate Final Professional Quote <Sparkles className="w-8 h-8" />
              </Button>
              <p className="mt-6 text-center text-muted-foreground text-xs leading-relaxed max-w-2xl mx-auto italic">
                * By submitting, you agree to our premium modeling terms. Our AI-backed quote is subject to physical verification of construction quality and asset documentation.
              </p>
            </div>

            {/* Sticky Expert Help Section */}
            <div className="mt-12 p-10 bg-primary/5 rounded-[3rem] border-2 border-dashed border-primary/20 flex flex-col md:flex-row items-center gap-10">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <Headphones className="w-10 h-10" />
              </div>
              <div className="flex-1 space-y-2 text-center md:text-left">
                <h4 className="text-2xl font-black text-slate-900">Need help with valuation?</h4>
                <p className="text-slate-600 font-medium">Our senior insurance advisors can help you calculate the correct reconstruction cost for your villa or complex apartment.</p>
              </div>
              <Button 
                onClick={() => setIsContactDialogOpen(true)}
                className="h-14 px-8 rounded-2xl font-black bg-slate-900 text-white hover:bg-slate-800"
              >
                Talk to Advisor <UserPlus className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Global Contact Agent Dialog */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-8 text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black flex items-center gap-3">
                <Headphones className="w-8 h-8 text-white" /> Contact Advisor
              </DialogTitle>
              <DialogDescription className="text-white/80 text-base pt-2">
                Speak with a verified Navneet Group Insurance Specialist for expert advice.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
            {/* Service Identifier */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Service Context</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">Home Insurance Solutions</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name</Label>
                <Input placeholder="Enter your name" className="rounded-xl h-12" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email ID</Label>
                <Input type="email" placeholder="name@example.com" className="rounded-xl h-12" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Mobile Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">+91</span>
                  <Input placeholder="XXXXX XXXXX" className="rounded-xl h-12 pl-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Callback Time</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select Slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                    <SelectItem value="Evening">Evening (4 PM - 8 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-bold flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> Message / Requirement</Label>
              <Textarea placeholder="Tell us about your property or specific insurance needs..." className="rounded-xl min-h-[100px] p-4" required />
            </div>

            <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Checkbox id="consent" className="mt-1" required />
              <div className="grid gap-1 leading-none">
                <label
                  htmlFor="consent"
                  className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer"
                >
                  I agree to be contacted by an agent via call, SMS, or email regarding Home Insurance Solutions.
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button className="w-full h-14 rounded-xl text-lg font-black shadow-xl shadow-primary/20" onClick={handleCallbackRequest}>
                Submit Request
              </Button>
              
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-primary border-primary/20">
                  <Phone className="w-4 h-4" /> Call Now
                </Button>
                <Button variant="outline" className="h-12 rounded-xl font-bold gap-2 text-emerald-600 border-emerald-100 bg-emerald-50">
                  <MessageSquare className="w-4 h-4" /> Chat Now
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
