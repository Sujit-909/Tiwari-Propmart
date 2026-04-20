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
    <div className="container py-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl space-y-3">
          <Badge variant="outline" className="py-1 px-4 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[9px]">
             PropNavX Global Marketplace
          </Badge>
          <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight leading-tight">
            List with <span className="text-primary">Intelligence</span>
          </h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            Reach 2.1Cr+ verified buyers with a data-rich, AI-optimized property listing.
          </p>
        </div>
        
        <Card className="w-full md:w-72 border-none shadow-xl rounded-2xl p-5 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <TrendingUp className="w-16 h-16 text-primary" />
          </div>
          <div className="relative z-10 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Completeness</span>
              <span className="text-lg font-black text-primary">{completeness}%</span>
            </div>
            <Progress value={completeness} className="h-1.5 bg-white/10" />
            <p className="text-[8px] font-bold text-slate-400 leading-tight uppercase">
              {completeness < 80 ? "Provide more details for 10x visibility" : "Optimized listing."}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          <div className="sticky top-24 space-y-2">
            {STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => step.id <= currentStep + 1 && setCurrentStep(step.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all border-2 text-left group ${
                  currentStep === step.id 
                    ? 'bg-primary border-primary text-white shadow-xl scale-[1.01]' 
                    : step.id < currentStep 
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                    : 'bg-white border-slate-50 text-slate-400 opacity-60 hover:border-primary/10'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border-2 transition-colors ${
                  currentStep === step.id ? 'bg-white/10 border-white/20' : 'bg-slate-50 border-slate-100'
                }`}>
                  {step.id < currentStep ? <CheckCircle2 className="w-4 h-4" /> : <step.icon className={`w-4 h-4 ${currentStep === step.id ? 'text-white' : 'text-slate-400'}`} />}
                </div>
                <div className="flex-1">
                  <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Step 0{step.id}</p>
                  <p className="font-bold text-xs">{step.label}</p>
                </div>
                {currentStep === step.id && <ChevronRight className="w-3 h-3 animate-pulse" />}
              </button>
            ))}
          </div>
        </aside>

        {/* Form Content */}
        <div className="lg:col-span-9 space-y-6 pb-24">
          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 border-b p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <CardTitle className="text-2xl font-black font-headline text-slate-900 tracking-tight">
                    {STEPS[currentStep - 1].label}
                  </CardTitle>
                  <CardDescription className="text-sm mt-1">
                    Enter precise details to power our AI recommendation engine.
                  </CardDescription>
                </div>
                <Badge className="bg-primary px-4 py-1.5 text-xs font-black rounded-lg shadow-md uppercase tracking-widest">
                  {Math.round((currentStep / STEPS.length) * 100)}% Done
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-8">
              {/* Step 1: Purpose & Category */}
              {currentStep === 1 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Property Purpose</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {['sell', 'rent', 'lease'].map(p => (
                        <button
                          key={p}
                          onClick={() => setFormData({...formData, purpose: p})}
                          className={`h-14 rounded-xl border-2 font-black uppercase text-xs tracking-widest transition-all ${formData.purpose === p ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-slate-100 hover:border-primary/10'}`}
                        >
                          {p} Property
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Main Category</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['residential', 'commercial', 'industrial', 'agricultural'].map(c => (
                        <button
                          key={c}
                          onClick={() => setFormData({...formData, category: c})}
                          className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2 ${formData.category === c ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-slate-100 hover:border-primary/10'}`}
                        >
                          <Building2 className="w-5 h-5" />
                          <span className="text-[9px] font-black uppercase tracking-widest">{c}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Property Type</Label>
                    <Select defaultValue={formData.type} onValueChange={(v) => setFormData({...formData, type: v})}>
                      <SelectTrigger className="h-12 rounded-xl text-sm font-semibold"><SelectValue /></SelectTrigger>
                      <SelectContent className="rounded-xl">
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
                <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">City (Auto-suggest)</Label>
                      <Input placeholder="e.g. Noida, Mumbai" className="h-12 rounded-xl" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Locality / Area</Label>
                      <Input placeholder="e.g. Sector 150" className="h-12 rounded-xl" value={formData.locality} onChange={(e) => setFormData({...formData, locality: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Pin Code</Label>
                      <Input placeholder="6 digits" className="h-12 rounded-xl" value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Landmark (Optional)</Label>
                      <Input placeholder="e.g. Near Metro Pillar 12" className="h-12 rounded-xl" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Postal Address</Label>
                    <Textarea placeholder="Building name, Street, House number..." className="min-h-[80px] rounded-xl p-3 text-sm" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
                  </div>

                  <Card className="bg-slate-50 border-2 border-dashed rounded-3xl p-8 text-center space-y-4 relative overflow-hidden group hover:border-primary/30 transition-all">
                    <MapIcon className="w-12 h-12 text-slate-300 mx-auto group-hover:text-primary transition-colors" />
                    <div className="space-y-1">
                       <h4 className="text-lg font-black text-slate-900">Map Integration</h4>
                       <p className="text-muted-foreground text-[10px] max-w-xs mx-auto uppercase font-bold tracking-tight">Pin your exact location on Google Maps</p>
                    </div>
                    <Button variant="outline" className="rounded-lg font-black text-[10px] uppercase tracking-widest h-10 px-6 border-2">Open Interactive Map</Button>
                  </Card>
                </div>
              )}

              {/* Step 3: Property Specs */}
              {currentStep === 3 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Configuration</Label>
                      <Select defaultValue={formData.bhk} onValueChange={(v) => setFormData({...formData, bhk: v})}>
                        <SelectTrigger className="h-12 rounded-xl text-sm font-semibold"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {['1', '2', '3', '4', '5+'].map(v => <SelectItem key={v} value={v}>{v} BHK</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Area (Sq.Ft)</Label>
                      <Input type="number" placeholder="e.g. 1850" className="h-12 rounded-xl" value={formData.area} onChange={(e) => setFormData({...formData, area: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Floor Number</Label>
                      <Input type="number" placeholder="e.g. 12" className="h-12 rounded-xl" value={formData.floor} onChange={(e) => setFormData({...formData, floor: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Furnishing Status</Label>
                      <Select defaultValue={formData.furnishing} onValueChange={(v) => setFormData({...formData, furnishing: v})}>
                        <SelectTrigger className="h-12 rounded-xl text-sm font-semibold"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Unfurnished">Unfurnished</SelectItem>
                          <SelectItem value="Semi-Furnished">Semi-Furnished</SelectItem>
                          <SelectItem value="Fully Furnished">Fully Furnished</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Facing Direction</Label>
                      <Select defaultValue={formData.facing} onValueChange={(v) => setFormData({...formData, facing: v})}>
                        <SelectTrigger className="h-12 rounded-xl text-sm font-semibold"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {['East', 'West', 'North', 'South', 'North-East', 'South-East'].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                       <Zap className="w-4 h-4 text-primary" /> Furnishing Multi-Select
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                       {FURNISHING_ITEMS.map(item => (
                         <button
                           key={item}
                           onClick={() => toggleFurnishing(item)}
                           className={`p-3 rounded-lg border text-center transition-all ${formData.furnishingDetails.includes(item) ? 'border-primary bg-primary/5 text-primary font-bold' : 'border-slate-100 text-slate-400'}`}
                         >
                           <span className="text-[9px] font-black uppercase tracking-tighter">{item}</span>
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Amenities */}
              {currentStep === 4 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-400">
                   {AMENITY_GROUPS.map((group, idx) => (
                     <div key={idx} className="space-y-3">
                        <h4 className="text-xs font-black text-slate-900 border-l-3 border-primary pl-3 uppercase tracking-widest">{group.label}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                           {group.items.map(amenity => (
                             <button
                               key={amenity}
                               onClick={() => toggleAmenity(amenity)}
                               className={`flex items-center justify-between p-3 rounded-xl border transition-all ${formData.amenities.includes(amenity) ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 text-slate-400'}`}
                             >
                               <span className="text-[9px] font-black uppercase tracking-tighter">{amenity}</span>
                               <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${formData.amenities.includes(amenity) ? 'bg-primary border-primary' : 'border-slate-200 bg-white'}`}>
                                  {formData.amenities.includes(amenity) && <Check className="w-2.5 h-2.5 text-white" />}
                               </div>
                             </button>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>
              )}

              {/* Step 5: Connectivity */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'metro', label: 'Metro Station', icon: Train },
                      { id: 'highway', label: 'Main Highway', icon: Building2 },
                      { id: 'airport', label: 'Airport', icon: Plane },
                      { id: 'school', label: 'Top School', icon: School },
                      { id: 'hospital', label: 'Hospital', icon: Hospital },
                      { id: 'mall', label: 'Shopping Mall', icon: ShoppingBag }
                    ].map((c) => (
                      <div key={c.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary/20 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="w-8 h-8 bg-white rounded-lg shadow-sm border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                             <c.icon className="w-4 h-4" />
                           </div>
                           <Label className="font-black text-[10px] uppercase tracking-widest">{c.label}</Label>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                           <Input placeholder="Landmark" className="rounded-lg h-10 bg-white border-none shadow-sm text-xs" />
                           <Input type="number" placeholder="Dist (km)" className="rounded-lg h-10 bg-white border-none shadow-sm text-xs" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Pricing */}
              {currentStep === 6 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                       <div className="space-y-2">
                         <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Expected Total Price (₹)</Label>
                         <Input type="number" placeholder="e.g. 12500000" className="h-14 text-2xl font-black text-primary rounded-xl px-5" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                       </div>
                       <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border">
                          <Label className="text-sm font-bold">Price Negotiable?</Label>
                          <Switch checked={formData.negotiable} onCheckedChange={(c) => setFormData({...formData, negotiable: c})} />
                       </div>
                    </div>
                    <div className="space-y-6">
                       <div className="space-y-2">
                         <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Monthly Maintenance (₹)</Label>
                         <Input type="number" placeholder="e.g. 5000" className="h-12 rounded-xl" value={formData.maintenance} onChange={(e) => setFormData({...formData, maintenance: e.target.value})} />
                       </div>
                       <div className="space-y-2">
                         <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Available From</Label>
                         <Input type="date" className="h-12 rounded-xl" value={formData.availableFrom} onChange={(e) => setFormData({...formData, availableFrom: e.target.value})} />
                       </div>
                    </div>
                  </div>

                  <div className="p-6 bg-primary/5 rounded-2xl border border-dashed border-primary/20 flex gap-5 items-start relative overflow-hidden">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center shrink-0 border border-primary/10">
                      <Bot className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h4 className="text-lg font-black text-slate-900 tracking-tight">AI Valuation Insight</h4>
                      <p className="text-slate-600 text-xs leading-relaxed font-medium">
                        Based on <span className="font-bold text-primary">{formData.locality || "locality"}</span> trends, properties of this type average <span className="font-bold text-slate-900">₹ 8,400/sq.ft</span>. Your quote of <span className="font-bold text-slate-900">₹ {formData.price || "0"}</span> aligns with market data.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Media */}
              {currentStep === 7 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="p-8 border-2 border-dashed rounded-3xl text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <Camera className="w-10 h-10 text-slate-300 mx-auto mb-3 group-hover:text-primary transition-colors" />
                        <h4 className="text-lg font-black text-slate-900">Photos</h4>
                        <p className="text-[9px] text-muted-foreground mt-1 mb-4 uppercase font-bold">Upload at least 5 HDR photos</p>
                        <Button size="sm" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest"><Upload className="w-3.5 h-3.5 mr-2" /> Add</Button>
                     </div>
                     <div className="p-8 border-2 border-dashed rounded-3xl text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3 group-hover:text-primary transition-colors" />
                        <h4 className="text-lg font-black text-slate-900">Floor Plan</h4>
                        <p className="text-[9px] text-muted-foreground mt-1 mb-4 uppercase font-bold">Help buyers visualize flow</p>
                        <Button size="sm" variant="outline" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest"><Upload className="w-3.5 h-3.5 mr-2" /> Add</Button>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="p-8 border-2 border-dashed rounded-3xl text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <Video className="w-10 h-10 text-slate-300 mx-auto mb-3 group-hover:text-primary transition-colors" />
                        <h4 className="text-lg font-black text-slate-900">Video Walkthrough</h4>
                        <p className="text-[9px] text-muted-foreground mt-1 mb-4 uppercase font-bold">Boost engagement by 300%</p>
                        <Button size="sm" variant="outline" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest"><Upload className="w-3.5 h-3.5 mr-2" /> Add</Button>
                     </div>
                     <div className="p-8 border-2 border-dashed rounded-3xl text-center bg-slate-50 hover:bg-white hover:border-primary transition-all group">
                        <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto mb-3 group-hover:text-primary transition-colors" />
                        <h4 className="text-lg font-black text-slate-900">Ownership Docs</h4>
                        <p className="text-[9px] text-muted-foreground mt-1 mb-4 uppercase font-bold">For listing verification</p>
                        <Button size="sm" variant="outline" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest"><Upload className="w-3.5 h-3.5 mr-2" /> Add</Button>
                     </div>
                  </div>
                </div>
              )}

              {/* Step 8: User Details */}
              {currentStep === 8 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-400">
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Posting As</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {['owner', 'agent', 'builder'].map(r => (
                        <button
                          key={r}
                          onClick={() => setFormData({...formData, userRole: r})}
                          className={`h-12 rounded-xl border font-black uppercase text-[10px] tracking-widest transition-all ${formData.userRole === r ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 hover:border-primary/10'}`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Legal Name</Label>
                      <Input placeholder="As per PAN" className="h-12 rounded-xl" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Aadhaar (ID Proof)</Label>
                      <Input placeholder="XXXX-XXXX-XXXX" className="h-12 rounded-xl" value={formData.aadhar} onChange={(e) => setFormData({...formData, aadhar: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input placeholder="+91 XXXXX XXXXX" className="h-12 rounded-xl pl-10" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email ID</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input type="email" placeholder="name@domain.com" className="h-12 rounded-xl pl-10" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-900 text-white rounded-[2rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-8 group">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full -mr-24 -mt-24 blur-3xl group-hover:scale-125 transition-transform duration-1000" />
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/20">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1 space-y-3">
                       <h4 className="text-xl font-black font-headline tracking-tight">AI Assisted Narratives</h4>
                       <p className="text-slate-400 text-xs font-light leading-relaxed">Ready to generate a professional, high-converting property description using our legacy trained model?</p>
                       <Button 
                         onClick={handleAiDescription} 
                         disabled={isGeneratingDescription}
                         size="sm"
                         className="bg-white text-slate-900 hover:bg-slate-100 rounded-lg font-black text-[9px] uppercase tracking-widest h-10 px-6 gap-2"
                       >
                         {isGeneratingDescription ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-primary" />}
                         Generate description
                       </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="pt-8 border-t flex gap-4">
                <Button 
                  variant="outline" 
                  className="flex-1 h-12 rounded-xl text-sm font-bold gap-2" 
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </Button>
                {currentStep === STEPS.length ? (
                  <Button className="flex-[2] h-12 rounded-xl text-sm font-black gap-2 shadow-lg shadow-primary/20" onClick={() => toast({ title: "Listing Live!", description: "Your verified property is now live." })}>
                    Publish Verified Listing <ShieldCheck className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button className="flex-[2] h-12 rounded-xl text-sm font-black gap-2 shadow-lg shadow-primary/20" 
                    onClick={handleNext}
                    disabled={!isStepComplete(currentStep)}
                  >
                    Continue <ChevronRight className="w-4 h-4" />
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
