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
  TrendingUp,
  Eye,
  Layers,
  ShieldCheck,
  Calculator,
  Target
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const STEPS = [
  { id: 1, label: "Core Info", icon: LayoutGrid },
  { id: 2, label: "Location", icon: MapPin },
  { id: 3, label: "Specs", icon: Building2 },
  { id: 4, label: "Amenities", icon: Zap },
  { id: 5, label: "Neighborhood", icon: Train },
  { id: 6, label: "Financials", icon: Landmark },
  { id: 7, label: "Media", icon: Camera },
  { id: 8, label: "Identity", icon: UserCheck }
];

const FURNISHING_ITEMS = ["Bed", "Sofa", "Dining Table", "Fridge", "A/C", "Wardrobe", "Kitchen", "Geyser"];

const AMENITY_GROUPS = [
  { label: "Security", items: ["Gated Security", "CCTV", "Fire Alarm"] },
  { label: "Utilities", items: ["Power Backup", "Water Storage", "Parking"] },
  { label: "Lifestyle", items: ["Pool", "Gym", "Clubhouse", "Park"] }
];

export default function PostPropertyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completeness, setCompleteness] = useState(0);

  // Form State
  const [formData, setFormData] = useState({
    purpose: 'sell',
    category: 'residential',
    type: 'apartment',
    city: '',
    locality: '',
    pincode: '',
    address: '',
    lat: '',
    lng: '',
    bhk: '2',
    area: '',
    floor: '',
    furnishing: 'Semi-Furnished',
    furnishingDetails: [] as string[],
    facing: 'East',
    description: '',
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

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1: return !!(formData.purpose && formData.category && formData.type);
      case 2: return !!(formData.city && formData.locality && formData.pincode && formData.address);
      case 3: return !!(formData.area && formData.floor);
      case 4: return true;
      case 5: return true;
      case 6: return !!(formData.price);
      case 7: return true;
      case 8: return !!(formData.fullName && formData.mobile && formData.email && formData.aadhar && formData.userRole);
      default: return false;
    }
  };

  useEffect(() => {
    const fields = Object.values(formData).flat();
    const filledFields = fields.filter(f => f !== '' && (Array.isArray(f) ? f.length > 0 : true)).length;
    setCompleteness(Math.min(Math.round((filledFields / 24) * 100), 100));
  }, [formData]);

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const handlePrev = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleCaptureCoordinates = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setFormData(prev => ({
          ...prev,
          lat: position.coords.latitude.toFixed(6),
          lng: position.coords.longitude.toFixed(6)
        }));
        toast({ title: "GPS Captured", description: "Latitude and Longitude updated successfully." });
      }, (error) => {
        toast({ variant: "destructive", title: "GPS Failed", description: "Please enable location services in your browser." });
      });
    } else {
      toast({ variant: "destructive", title: "Not Supported", description: "Your browser does not support geolocation." });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 pb-12">
      <div className="container px-4 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: MINIMALIST NAV */}
          <aside className="lg:col-span-2 space-y-4">
            <div className="sticky top-28 space-y-1.5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-4">Steps</p>
              {STEPS.map((step) => (
                <button
                  key={step.id}
                  onClick={() => step.id <= currentStep + 1 && setCurrentStep(step.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group",
                    currentStep === step.id 
                      ? "bg-white shadow-sm ring-1 ring-slate-200 text-primary" 
                      : step.id < currentStep 
                      ? "text-emerald-600 hover:bg-emerald-50/50" 
                      : "text-slate-400 opacity-60 hover:text-slate-600"
                  )}
                >
                  <div className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-all",
                    currentStep === step.id ? "bg-primary/5 border-primary/20 text-primary" : "bg-slate-50 border-slate-100"
                  )}>
                    {step.id < currentStep ? <Check className="w-3.5 h-3.5" /> : <step.icon className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-xs font-black uppercase tracking-tight truncate">{step.label}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* COLUMN 2: HIGH DENSITY EDITOR */}
          <main className="lg:col-span-7 space-y-6">
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden ring-1 ring-slate-200">
              <CardHeader className="bg-white px-8 py-6 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl font-black tracking-tight">{STEPS[currentStep-1].label}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">Section 0{currentStep} of 08 • Efficient Data Entry</p>
                  </div>
                  <Badge className="bg-slate-900 text-white border-none px-3 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                    Step {currentStep}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="p-8">
                {currentStep === 1 && (
                  <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Intent</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {['sell', 'rent', 'lease'].map(p => (
                          <button
                            key={p}
                            onClick={() => setFormData({...formData, purpose: p})}
                            className={cn(
                              "h-10 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all",
                              formData.purpose === p ? "bg-primary text-white border-primary shadow-sm" : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                            )}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Category</Label>
                        <Select onValueChange={(v) => setFormData({...formData, category: v})} defaultValue={formData.category}>
                          <SelectTrigger className="h-10 rounded-lg"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="residential">Residential</SelectItem>
                            <SelectItem value="commercial">Commercial</SelectItem>
                            <SelectItem value="industrial">Industrial</SelectItem>
                            <SelectItem value="agricultural">Agricultural</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sub-Type</Label>
                        <Select onValueChange={(v) => setFormData({...formData, type: v})} defaultValue={formData.type}>
                          <SelectTrigger className="h-10 rounded-lg"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="apartment">Apartment / Flat</SelectItem>
                            <SelectItem value="villa">Independent Villa</SelectItem>
                            <SelectItem value="plot">Plot / Land</SelectItem>
                            <SelectItem value="office">Commercial Office</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">City</Label>
                        <Input placeholder="City" className="h-10" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Locality</Label>
                        <Input placeholder="Locality" className="h-10" value={formData.locality} onChange={(e) => setFormData({...formData, locality: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Pincode</Label>
                        <Input placeholder="6 digits" className="h-10" value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Address</Label>
                      <Input placeholder="Detailed street/building address" className="h-10" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
                    </div>
                    <div className="pt-4 border-t border-slate-100">
                      <div className="flex flex-col sm:flex-row gap-4 items-end">
                        <div className="flex-1 space-y-2">
                           <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Geo Coordinates (Lat/Lng)</Label>
                           <div className="grid grid-cols-2 gap-2">
                             <Input placeholder="Latitude" readOnly className="h-10 bg-slate-50 font-mono text-[10px]" value={formData.lat || ''} />
                             <Input placeholder="Longitude" readOnly className="h-10 bg-slate-50 font-mono text-[10px]" value={formData.lng || ''} />
                           </div>
                        </div>
                        <Button 
                          variant="outline" 
                          className="h-10 rounded-lg text-[10px] font-black uppercase tracking-widest gap-2 bg-primary/5 text-primary border-primary/20 hover:bg-primary/10"
                          onClick={handleCaptureCoordinates}
                        >
                          <Target className="w-4 h-4" /> Capture GPS
                        </Button>
                      </div>
                      <p className="text-[9px] text-muted-foreground mt-2 italic">* Use this while physically present at the property for maximum accuracy.</p>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">BHK</Label>
                        <Select defaultValue={formData.bhk} onValueChange={(v) => setFormData({...formData, bhk: v})}>
                          <SelectTrigger className="h-10 rounded-lg"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {['1','2','3','4','5'].map(v => <SelectItem key={v} value={v}>{v} BHK</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Area</Label>
                        <Input type="number" placeholder="Sq.ft" className="h-10" value={formData.area} onChange={(e) => setFormData({...formData, area: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Floor</Label>
                        <Input type="number" placeholder="Level" className="h-10" value={formData.floor} onChange={(e) => setFormData({...formData, floor: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Facing</Label>
                        <Select defaultValue={formData.facing} onValueChange={(v) => setFormData({...formData, facing: v})}>
                          <SelectTrigger className="h-10 rounded-lg"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {['East','West','North','South','North-East','North-West','South-East','South-West'].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-4">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Furnishing</Label>
                       <div className="flex flex-wrap gap-2">
                         {FURNISHING_ITEMS.map(item => (
                           <button
                             key={item}
                             onClick={() => setFormData(p => ({...p, furnishingDetails: p.furnishingDetails.includes(item) ? p.furnishingDetails.filter(i => i !== item) : [...p.furnishingDetails, item]}))}
                             className={cn(
                               "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all",
                               formData.furnishingDetails.includes(item) ? "bg-primary/10 border-primary text-primary" : "bg-white border-slate-100 text-slate-400"
                             )}
                           >
                             {item}
                           </button>
                         ))}
                       </div>
                    </div>
                    <div className="space-y-2 pt-4 border-t">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Detailed Property Description</Label>
                      <Textarea 
                        placeholder="Describe unique features, views, society perks, recent renovations, etc..." 
                        className="min-h-[120px] rounded-xl text-xs font-medium border-slate-200" 
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                       {AMENITY_GROUPS.map((group, idx) => (
                         <div key={idx} className="space-y-3">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-1">{group.label}</h4>
                            <div className="space-y-1.5">
                               {group.items.map(item => (
                                 <button
                                   key={item}
                                   onClick={() => setFormData(p => ({...p, amenities: p.amenities.includes(item) ? p.amenities.filter(i => i !== item) : [...p.amenities, item]}))}
                                   className={cn(
                                     "w-full flex items-center justify-between p-2.5 rounded-lg border text-left transition-all",
                                     formData.amenities.includes(item) ? "bg-primary/5 border-primary/20 text-primary" : "bg-white border-slate-50 text-slate-500"
                                   )}
                                 >
                                   <span className="text-[10px] font-bold uppercase">{item}</span>
                                   {formData.amenities.includes(item) && <Check className="w-3 h-3" />}
                                 </button>
                               ))}
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-in fade-in zoom-in-95 duration-300">
                    {[
                      { id: 'metro', label: 'Metro', icon: Train },
                      { id: 'highway', label: 'Highway', icon: Building2 },
                      { id: 'airport', label: 'Airport', icon: Plane },
                      { id: 'school', label: 'School', icon: School },
                      { id: 'hospital', label: 'Hospital', icon: Hospital },
                      { id: 'mall', label: 'Mall', icon: ShoppingBag }
                    ].map((c) => (
                      <div key={c.id} className="p-3 bg-white border border-slate-100 rounded-xl space-y-2 hover:border-primary/20 transition-colors">
                        <div className="flex items-center gap-2">
                           <c.icon className="w-3.5 h-3.5 text-primary" />
                           <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{c.label}</span>
                        </div>
                        <Input placeholder="Dist (km)" type="number" className="h-8 text-xs font-bold px-2 border-none bg-slate-50" />
                      </div>
                    ))}
                  </div>
                )}

                {currentStep === 6 && (
                  <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Ask (₹)</Label>
                        <Input type="number" className="h-12 text-xl font-black text-primary px-4" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Maintenance (₹/mo)</Label>
                        <Input type="number" className="h-12 text-sm font-bold" />
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border">
                       <div className="flex items-center gap-3">
                          <Bot className="w-5 h-5 text-primary" />
                          <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">AI Negotiator Active</span>
                       </div>
                       <Switch checked={formData.negotiable} onCheckedChange={(c) => setFormData({...formData, negotiable: c})} />
                    </div>
                  </div>
                )}

                {currentStep === 7 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in zoom-in-95 duration-300">
                    {[
                      { l: 'HDR Photos', i: Camera },
                      { l: 'Floor Plan', i: FileText },
                      { l: 'Drone Video', i: Video },
                      { l: 'Property Doc', i: ShieldCheck }
                    ].map((slot, i) => (
                      <div key={i} className="aspect-square border-2 border-dashed border-slate-100 rounded-3xl flex flex-col items-center justify-center gap-2 bg-slate-50/50 hover:bg-white hover:border-primary transition-all group cursor-pointer">
                         <slot.i className="w-6 h-6 text-slate-300 group-hover:text-primary transition-colors" />
                         <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">{slot.l}</span>
                      </div>
                    ))}
                  </div>
                )}

                {currentStep === 8 && (
                  <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">You are posting as</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {['owner', 'agent', 'builder'].map(role => (
                          <button
                            key={role}
                            onClick={() => setFormData({...formData, userRole: role})}
                            className={cn(
                              "h-10 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all",
                              formData.userRole === role ? "bg-primary text-white border-primary shadow-sm" : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                            )}
                          >
                            {role}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Legal Name</Label>
                        <Input placeholder="As per PAN" className="h-10" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mobile Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input placeholder="+91 XXXXX XXXXX" className="h-10 rounded-xl pl-12" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} />
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input placeholder="name@example.com" className="h-10 rounded-xl pl-12" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Government ID (Aadhaar)</Label>
                        <Input placeholder="XXXX-XXXX-XXXX" className="h-10 font-mono" value={formData.aadhar} onChange={(e) => setFormData({...formData, aadhar: e.target.value})} />
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-10 border-t mt-8 flex gap-4">
                  <Button variant="ghost" className="flex-1 h-11 rounded-xl text-[10px] font-black uppercase tracking-widest gap-2" onClick={handlePrev} disabled={currentStep === 1}>
                    <ArrowLeft className="w-3.5 h-3.5" /> Prev
                  </Button>
                  {currentStep === STEPS.length ? (
                    <Button className="flex-[3] h-11 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20" onClick={() => toast({ title: "Success", description: "Listing published." })}>
                      Publish Listing <ShieldCheck className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button className="flex-[3] h-11 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20" onClick={handleNext} disabled={!isStepComplete(currentStep)}>
                      Next Step <ArrowRight className="w-3.5 h-3.5 ml-2" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </main>

          {/* COLUMN 3: STATUS & PREVIEW */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="sticky top-28 space-y-6">
              <Card className="border-none shadow-sm rounded-3xl p-6 bg-white ring-1 ring-slate-200">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Audit Score</span>
                    <span className="text-xl font-black text-primary">{completeness}%</span>
                  </div>
                  <Progress value={completeness} className="h-1 bg-slate-100" />
                  <div className="space-y-2 pt-2">
                     <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase">
                        <CheckCircle2 className="w-3 h-3" /> Basic Info Validated
                     </div>
                     <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase">
                        <Info className="w-3 h-3" /> Add 5 HDR Photos
                     </div>
                  </div>
                </div>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl p-6 bg-white ring-1 ring-slate-200">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Quick Shortcuts</h4>
                <div className="space-y-2">
                   <Button variant="outline" className="w-full justify-start rounded-xl h-10 text-[10px] font-black uppercase tracking-tighter gap-3 border-slate-100 hover:border-primary/20">
                      <Eye className="w-4 h-4 text-primary" /> Live Preview
                   </Button>
                   <Button variant="outline" className="w-full justify-start rounded-xl h-10 text-[10px] font-black uppercase tracking-tighter gap-3 border-slate-100 hover:border-primary/20">
                      <Calculator className="w-4 h-4 text-primary" /> Valuation Tool
                   </Button>
                   <Button variant="outline" className="w-full justify-start rounded-xl h-10 text-[10px] font-black uppercase tracking-tighter gap-3 border-slate-100 hover:border-primary/20">
                      <Layers className="w-4 h-4 text-primary" /> Competitor Data
                   </Button>
                </div>
              </Card>

              <div className="p-6 bg-primary/5 rounded-[2rem] border border-dashed border-primary/20">
                 <p className="text-[10px] font-black uppercase text-primary tracking-widest mb-1 flex items-center gap-1.5">
                   <TrendingUp className="w-3 h-3" /> Visibility Boost
                 </p>
                 <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                   Listings with 80%+ completeness get 12x higher engagement on our investor network.
                 </p>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
