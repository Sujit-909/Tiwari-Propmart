"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { 
  Sparkles, 
  Building2, 
  Upload, 
  CheckCircle2, 
  MapPin, 
  Landmark, 
  ShieldCheck, 
  Zap, 
  Info, 
  ArrowLeft, 
  ArrowRight, 
  Map as MapIcon, 
  Train, 
  Plane, 
  School, 
  Hospital, 
  ShoppingBag,
  Camera,
  FileText,
  Video,
  UserCheck,
  ChevronRight,
  Maximize,
  Check,
  Search,
  Bot,
  LayoutGrid,
  Phone,
  Mail,
  Loader2,
  TrendingUp
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const STEPS = [
  { id: 1, label: "Purpose & Category", icon: LayoutGrid },
  { id: 2, label: "Location Details", icon: MapPin },
  { id: 3, label: "Property Specs", icon: Building2 },
  { id: 4, label: "Amenities", icon: Zap },
  { id: 5, label: "Connectivity", icon: Train },
  { id: 6, label: "Pricing", icon: Landmark },
  { id: 7, label: "Media Upload", icon: Camera },
  { id: 8, label: "User Details", icon: UserCheck }
];

const FURNISHING_ITEMS = [
  "Bed", "Sofa", "Dining Table", "Refrigerator", "Washing Machine", 
  "Microwave", "Air Conditioning", "Modular Kitchen", "Wardrobes", "Geyser"
];

const AMENITY_GROUPS = [
  { label: "Parking & Utilities", items: ["Covered Parking", "Visitor Parking", "Power Backup", "Water Storage"] },
  { label: "Security & Safety", items: ["Gated Security", "CCTV Camera", "Fire Alarm", "Intercom"] },
  { label: "Lifestyle & Recreation", items: ["Swimming Pool", "Gym", "Clubhouse", "Park / Garden", "Kids Play Area"] },
  { label: "Smart & Sustainable", items: ["Smart Home Tech", "Solar Panels", "Rainwater Harvesting", "EV Charging"] }
];

export default function PostPropertyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completeness, setCompleteness] = useState(0);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    purpose: 'sell',
    category: 'residential',
    type: 'apartment',
    city: '',
    locality: '',
    pincode: '',
    address: '',
    bhk: '2',
    area: '',
    floor: '',
    furnishing: 'Semi-Furnished',
    furnishingDetails: [] as string[],
    facing: 'East',
    amenities: [] as string[],
    connectivity: { metro: '', highway: '', airport: '', school: '', hospital: '', mall: '' },
    price: '',
    negotiable: true,
    maintenance: '',
    availableFrom: '',
    userRole: 'owner',
    fullName: '',
    mobile: '',
    email: '',
    aadhar: ''
  });

  // Validation Logic
  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return !!(formData.purpose && formData.category && formData.type);
      case 2:
        return !!(formData.city && formData.locality && formData.pincode && formData.address);
      case 3:
        return !!(formData.area && formData.floor);
      case 4:
        return true; // Amenities optional
      case 5:
        return true; // Connectivity optional
      case 6:
        return !!(formData.price);
      case 7:
        return true; // Media optional for draft
      case 8:
        return !!(formData.fullName && formData.mobile && formData.email && formData.aadhar);
      default:
        return false;
    }
  };

  // Calculate Completeness Score
  useEffect(() => {
    const fields = Object.values(formData).flat();
    const filledFields = fields.filter(f => f !== '' && (Array.isArray(f) ? f.length > 0 : true)).length;
    const totalFields = 20; // Approximate significant fields
    setCompleteness(Math.min(Math.round((filledFields / totalFields) * 100), 100));
  }, [formData]);

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const handlePrev = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleAiDescription = () => {
    setIsGeneratingDescription(true);
    setTimeout(() => {
      setIsGeneratingDescription(false);
      toast({
        title: "AI Description Generated",
        description: "A professional narrative has been added to your listing.",
      });
    }, 1500);
  };

  const toggleFurnishing = (item: string) => {
    setFormData(prev => ({
      ...prev,
      furnishingDetails: prev.furnishingDetails.includes(item)
        ? prev.furnishingDetails.filter(i => i !== item)
        : [...prev.furnishingDetails, item]
    }));
  };

  const toggleAmenity = (item: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(item)
        ? prev.amenities.filter(i => i !== item)
        : [...prev.amenities, item]
    }));
  };

  return (
    <div className="container py-32 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="outline" className="py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
             PropNavX Global Marketplace
          </Badge>
          <h1 className="text-5xl font-black font-headline text-slate-900 tracking-tight">
            List with <span className="text-primary">Intelligence</span>
          </h1>
          <p className="text-muted-foreground text-xl font-light leading-relaxed">
            Reach 2.1Cr+ verified buyers with a data-rich, AI-optimized property listing.
          </p>
        </div>
        
        <Card className="w-full md:w-80 border-none shadow-xl rounded-3xl p-6 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingUp className="w-20 h-20 text-primary" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Completeness Score</span>
              <span className="text-xl font-black text-primary">{completeness}%</span>
            </div>
            <Progress value={completeness} className="h-2 bg-white/10" />
            <p className="text-[9px] font-bold text-slate-400 leading-tight uppercase">
              {completeness < 80 ? "Provide more details for 10x visibility" : "Excellent! Your listing is highly optimized."}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-3">
          <div className="sticky top-32 space-y-3">
            {STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => step.id <= currentStep + 1 && setCurrentStep(step.id)}
                className={`w-full flex items-center gap-4 p-5 rounded-[2rem] transition-all border-2 text-left group ${
                  currentStep === step.id 
                    ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/20 scale-[1.02]' 
                    : step.id < currentStep 
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                    : 'bg-white border-slate-50 text-slate-400 opacity-60 hover:border-primary/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border-2 transition-colors ${
                  currentStep === step.id ? 'bg-white/10 border-white/20' : 'bg-slate-50 border-slate-100 group-hover:border-primary/20'
                }`}>
                  {step.id < currentStep ? <CheckCircle2 className="w-5 h-5" /> : <step.icon className={`w-5 h-5 ${currentStep === step.id ? 'text-white' : 'text-slate-400'}`} />}
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-60">Step 0{step.id}</p>
                  <p className="font-black text-sm">{step.label}</p>
                </div>
                {currentStep === step.id && <ChevronRight className="w-4 h-4 animate-pulse" />}
              </button>
            ))}
          </div>
        </aside>

        {/* Form Content */}
        <div className="lg:col-span-9 space-y-8 pb-32">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 border-b p-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <CardTitle className="text-3xl font-black font-headline text-slate-900 tracking-tight">
                    {STEPS[currentStep - 1].label}
                  </CardTitle>
                  <CardDescription className="text-lg mt-2">
                    Enter precise details to power our AI recommendation engine.
                  </CardDescription>
                </div>
                <Badge className="bg-primary px-5 py-2 text-sm font-black rounded-xl shadow-lg uppercase tracking-widest">
                  Progress {Math.round((currentStep / STEPS.length) * 100)}%
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-10">
              {/* Step 1: Purpose & Category */}
              {currentStep === 1 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-6">
                    <Label className="text-sm font-black uppercase tracking-widest text-slate-400 ml-2">Property Purpose</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {['sell', 'rent', 'lease'].map(p => (
                        <button
                          key={p}
                          onClick={() => setFormData({...formData, purpose: p})}
                          className={`h-20 rounded-2xl border-2 font-black uppercase tracking-widest transition-all ${formData.purpose === p ? 'border-primary bg-primary/5 text-primary shadow-lg' : 'border-slate-100 hover:border-primary/20'}`}
                        >
                          {p} Property
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <Label className="text-sm font-black uppercase tracking-widest text-slate-400 ml-2">Main Category</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {['residential', 'commercial', 'industrial', 'agricultural'].map(c => (
                        <button
                          key={c}
                          onClick={() => setFormData({...formData, category: c})}
                          className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border-2 transition-all gap-3 ${formData.category === c ? 'border-primary bg-primary/5 text-primary shadow-lg' : 'border-slate-100 hover:border-primary/20'}`}
                        >
                          <Building2 className="w-6 h-6" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{c}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-black uppercase tracking-widest text-slate-400 ml-2">Property Type</Label>
                    <Select defaultValue={formData.type} onValueChange={(v) => setFormData({...formData, type: v})}>
                      <SelectTrigger className="h-14 rounded-2xl text-lg font-medium"><SelectValue /></SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="apartment">Apartment / Flat</SelectItem>
                        <SelectItem value="villa">Independent Villa</SelectItem>
                        <SelectItem value="office">Commercial Office Space</SelectItem>
                        <SelectItem value="retail">Retail Shop / Showroom</SelectItem>
                        <SelectItem value="plot">Residential Plot</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 2: Location Details */}
              {currentStep === 2 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">City (Auto-suggest)</Label>
                      <Input placeholder="e.g. Noida, Mumbai" className="h-14 rounded-2xl" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Locality / Area</Label>
                      <Input placeholder="e.g. Sector 150" className="h-14 rounded-2xl" value={formData.locality} onChange={(e) => setFormData({...formData, locality: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Pin Code</Label>
                      <Input placeholder="6 digits" className="h-14 rounded-2xl" value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Landmark (Optional)</Label>
                      <Input placeholder="e.g. Near Metro Pillar 12" className="h-14 rounded-2xl" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Full Postal Address</Label>
                    <Textarea placeholder="Building name, Street, House number..." className="min-h-[100px] rounded-2xl p-4" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
                  </div>

                  <Card className="bg-slate-50 border-2 border-dashed rounded-[3rem] p-12 text-center space-y-6 relative overflow-hidden group hover:border-primary transition-all">
                    <MapIcon className="w-16 h-16 text-slate-300 mx-auto group-hover:text-primary transition-colors" />
                    <div className="space-y-2">
                       <h4 className="text-xl font-black text-slate-900">Map Integration</h4>
                       <p className="text-muted-foreground text-sm max-w-sm mx-auto">Pin your exact location on Google Maps for 10x accurate discovery.</p>
                    </div>
                    <Button variant="outline" className="rounded-xl font-black text-xs uppercase tracking-widest h-12 px-10">Open Interactive Map</Button>
                    <div className="flex justify-center gap-10 pt-4 border-t border-slate-200">
                       <div className="text-center">
                          <p className="text-[10px] font-black uppercase text-slate-400">Lat</p>
                          <p className="font-mono text-xs font-bold text-primary">28.5355</p>
                       </div>
                       <div className="text-center">
                          <p className="text-[10px] font-black uppercase text-slate-400">Long</p>
                          <p className="font-mono text-xs font-bold text-primary">77.3910</p>
                       </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* Step 3: Property Details */}
              {currentStep === 3 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Configuration</Label>
                      <Select defaultValue={formData.bhk} onValueChange={(v) => setFormData({...formData, bhk: v})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {['1', '2', '3', '4', '5+'].map(v => <SelectItem key={v} value={v}>{v} BHK</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Super Area (Sq.Ft)</Label>
                      <Input type="number" placeholder="e.g. 1850" className="h-14 rounded-2xl" value={formData.area} onChange={(e) => setFormData({...formData, area: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Floor Number</Label>
                      <Input type="number" placeholder="e.g. 12" className="h-14 rounded-2xl" value={formData.floor} onChange={(e) => setFormData({...formData, floor: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Furnishing Status</Label>
                      <Select defaultValue={formData.furnishing} onValueChange={(v) => setFormData({...formData, furnishing: v})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Unfurnished">Unfurnished</SelectItem>
                          <SelectItem value="Semi-Furnished">Semi-Furnished</SelectItem>
                          <SelectItem value="Fully Furnished">Fully Furnished</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Facing Direction</Label>
                      <Select defaultValue={formData.facing} onValueChange={(v) => setFormData({...formData, facing: v})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {['East', 'West', 'North', 'South', 'North-East', 'South-East'].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-6 pt-6 border-t">
                    <Label className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                       <Zap className="w-5 h-5 text-primary" /> Furnishing Details
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                       {FURNISHING_ITEMS.map(item => (
                         <button
                           key={item}
                           onClick={() => toggleFurnishing(item)}
                           className={`p-4 rounded-xl border-2 text-center transition-all ${formData.furnishingDetails.includes(item) ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400 opacity-60'}`}
                         >
                           <span className="text-[10px] font-black uppercase tracking-tighter">{item}</span>
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Amenities */}
              {currentStep === 4 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                   {AMENITY_GROUPS.map((group, idx) => (
                     <div key={idx} className="space-y-6">
                        <h4 className="text-xl font-black text-slate-900 border-l-4 border-primary pl-4 uppercase tracking-tight">{group.label}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                           {group.items.map(amenity => (
                             <button
                               key={amenity}
                               onClick={() => toggleAmenity(amenity)}
                               className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${formData.amenities.includes(amenity) ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400'}`}
                             >
                               <span className="text-[10px] font-black uppercase tracking-tighter">{amenity}</span>
                               <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors ${formData.amenities.includes(amenity) ? 'bg-primary border-primary' : 'border-slate-100 bg-white'}`}>
                                  {formData.amenities.includes(amenity) && <Check className="w-3 h-3 text-white" />}
                               </div>
                             </button>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>
              )}

              {/* Step 5: Nearby Connectivity */}
              {currentStep === 5 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {[
                      { id: 'metro', label: 'Metro Station', icon: Train },
                      { id: 'highway', label: 'Main Highway', icon: Building2 },
                      { id: 'airport', label: 'Airport', icon: Plane },
                      { id: 'school', label: 'Top School', icon: School },
                      { id: 'hospital', label: 'Multi-speciality Hospital', icon: Hospital },
                      { id: 'mall', label: 'Shopping Mall', icon: ShoppingBag }
                    ].map((c) => (
                      <div key={c.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-primary transition-all">
                        <div className="flex items-center gap-4 mb-4">
                           <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                             <c.icon className="w-5 h-5" />
                           </div>
                           <Label className="font-black text-sm uppercase tracking-widest">{c.label}</Label>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <Input placeholder="Name / Landmark" className="rounded-xl h-12 bg-white border-none shadow-sm" />
                           <Input type="number" placeholder="Distance (km)" className="rounded-xl h-12 bg-white border-none shadow-sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Pricing & Availability */}
              {currentStep === 6 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                       <div className="space-y-3">
                         <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Expected Total Price (₹)</Label>
                         <Input type="number" placeholder="e.g. 12500000" className="h-16 text-3xl font-black text-primary rounded-2xl px-6" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                       </div>
                       <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border">
                          <Label className="text-lg font-bold">Price Negotiable?</Label>
                          <Switch checked={formData.negotiable} onCheckedChange={(c) => setFormData({...formData, negotiable: c})} />
                       </div>
                    </div>
                    <div className="space-y-8">
                       <div className="space-y-3">
                         <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Monthly Maintenance (₹)</Label>
                         <Input type="number" placeholder="e.g. 5000" className="h-14 rounded-2xl" value={formData.maintenance} onChange={(e) => setFormData({...formData, maintenance: e.target.value})} />
                       </div>
                       <div className="space-y-3">
                         <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Available From</Label>
                         <Input type="date" className="h-14 rounded-2xl" value={formData.availableFrom} onChange={(e) => setFormData({...formData, availableFrom: e.target.value})} />
                       </div>
                    </div>
                  </div>

                  <div className="p-10 bg-primary/5 rounded-[3rem] border-2 border-dashed border-primary/20 flex gap-8 items-start relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Sparkles className="w-24 h-24 text-primary" />
                    </div>
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center shrink-0 border border-primary/20">
                      <Bot className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-4 relative z-10 flex-1">
                      <h4 className="text-2xl font-black text-slate-900 tracking-tight">AI Price Optimization</h4>
                      <p className="text-slate-600 leading-relaxed max-w-xl">
                        Locality trends in <span className="font-bold text-primary">{formData.locality || "this area"}</span> show an average rate of <span className="font-bold text-slate-900">₹ 8,400/sq.ft</span>. Listing at your expected price of <span className="font-bold text-slate-900">₹ {formData.price || "0"}</span> puts you in the <span className="text-emerald-600 font-bold">top 10% value bracket</span> for this hub.
                      </p>
                      <Button variant="outline" className="rounded-xl border-primary/30 text-primary font-bold">Get Full Pricing Report</Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Media Upload */}
              {currentStep === 7 && (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="p-12 border-2 border-dashed rounded-[3rem] text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <Camera className="w-16 h-16 text-slate-300 mx-auto mb-4 group-hover:text-primary transition-colors" />
                        <h4 className="text-xl font-black text-slate-900">Property Photos</h4>
                        <p className="text-xs text-muted-foreground mt-2 mb-6">Upload at least 5 HDR photos for better lead conversion.</p>
                        <Button className="rounded-xl h-12 px-8 font-black text-xs uppercase tracking-widest"><Upload className="w-4 h-4 mr-2" /> Add Photos</Button>
                     </div>
                     <div className="p-12 border-2 border-dashed rounded-[3rem] text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4 group-hover:text-primary transition-colors" />
                        <h4 className="text-xl font-black text-slate-900">Floor Plans</h4>
                        <p className="text-xs text-muted-foreground mt-2 mb-6">Accurate layout plans help buyers visualize spatial flow.</p>
                        <Button variant="outline" className="rounded-xl h-12 px-8 font-black text-xs uppercase tracking-widest"><Upload className="w-4 h-4 mr-2" /> Add Floorplan</Button>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="p-12 border-2 border-dashed rounded-[3rem] text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <Video className="w-16 h-16 text-slate-300 mx-auto mb-4 group-hover:text-primary transition-colors" />
                        <h4 className="text-xl font-black text-slate-900">Walkthrough Video</h4>
                        <p className="text-xs text-muted-foreground mt-2 mb-6">Short cinematic clips increase engagement by 300%.</p>
                        <Button variant="outline" className="rounded-xl h-12 px-8 font-black text-xs uppercase tracking-widest"><Upload className="w-4 h-4 mr-2" /> Add Video</Button>
                     </div>
                     <div className="p-12 border-2 border-dashed rounded-[3rem] text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <ShieldCheck className="w-16 h-16 text-slate-300 mx-auto mb-4 group-hover:text-primary transition-colors" />
                        <h4 className="text-xl font-black text-slate-900">Ownership Docs</h4>
                        <p className="text-xs text-muted-foreground mt-2 mb-6">Utility bills or allotment letters for listing verification.</p>
                        <Button variant="outline" className="rounded-xl h-12 px-8 font-black text-xs uppercase tracking-widest"><Upload className="w-4 h-4 mr-2" /> Add Docs</Button>
                     </div>
                  </div>
                </div>
              )}

              {/* Step 8: User Details */}
              {currentStep === 8 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-6">
                    <Label className="text-sm font-black uppercase tracking-widest text-slate-400 ml-2">Posting As</Label>
                    <div className="grid grid-cols-3 gap-4">
                      {['owner', 'agent', 'builder'].map(r => (
                        <button
                          key={r}
                          onClick={() => setFormData({...formData, userRole: r})}
                          className={`h-20 rounded-2xl border-2 font-black uppercase tracking-widest transition-all ${formData.userRole === r ? 'border-primary bg-primary/5 text-primary shadow-lg' : 'border-slate-100 hover:border-primary/20'}`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Full Name (As per PAN)</Label>
                      <Input placeholder="Legal Name" className="h-14 rounded-2xl" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Aadhaar Number (Verification)</Label>
                      <Input placeholder="XXXX-XXXX-XXXX" className="h-14 rounded-2xl" value={formData.aadhar} onChange={(e) => setFormData({...formData, aadhar: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input placeholder="+91 XXXXX XXXXX" className="h-14 rounded-2xl pl-12" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Email ID</Label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input type="email" placeholder="name@domain.com" className="h-14 rounded-2xl pl-12" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                  </div>

                  <div className="p-10 bg-slate-900 text-white rounded-[3.5rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-10 group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-125 transition-transform duration-1000" />
                    <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center shrink-0 border border-white/20">
                      <Sparkles className="w-10 h-10 text-primary" />
                    </div>
                    <div className="flex-1 space-y-4">
                       <h4 className="text-3xl font-black font-headline tracking-tight leading-tight">AI Assisted Narratives</h4>
                       <p className="text-slate-400 font-light leading-relaxed max-w-xl">Our model has analyzed your <span className="text-primary font-bold">{formData.type}</span> specs. Ready to generate a professional, high-converting property description?</p>
                       <Button 
                         onClick={handleAiDescription} 
                         disabled={isGeneratingDescription}
                         className="bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-black text-xs uppercase tracking-widest h-12 px-8 gap-3"
                       >
                         {isGeneratingDescription ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-primary" />}
                         Generate with Intelligence
                       </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="pt-12 border-t flex flex-col sm:flex-row gap-6">
                <Button 
                  variant="outline" 
                  className="flex-1 h-16 rounded-2xl text-lg font-black gap-3 border-2" 
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="w-5 h-5" /> Previous Section
                </Button>
                {currentStep === STEPS.length ? (
                  <Button className="flex-[2] h-16 rounded-2xl text-xl font-black gap-3 shadow-2xl shadow-primary/30" onClick={() => toast({ title: "Listing Live!", description: "Your verified property is now live on the marketplace." })}>
                    Publish Verified Listing <ShieldCheck className="w-6 h-6" />
                  </Button>
                ) : (
                  <Button className="flex-[2] h-16 rounded-2xl text-lg font-black gap-3 shadow-2xl shadow-primary/30 transition-all active:scale-95" 
                    onClick={handleNext}
                    disabled={!isStepComplete(currentStep)}
                  >
                    Proceed to Next Step <ChevronRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
