
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Star, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Upload, 
  MessageSquareText, 
  ThumbsUp, 
  ThumbsDown, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  User, 
  Zap, 
  TrendingUp,
  LayoutGrid,
  Bot,
  Loader2
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

const SERVICE_TYPES = [
  "Packers & Movers",
  "Home Construction",
  "Cleaning & Maintenance",
  "Interior Design",
  "Property Management"
];

const PARAMETERS = [
  { id: 'quality', label: 'Service Quality' },
  { id: 'timeliness', label: 'Timeliness' },
  { id: 'professionalism', label: 'Professionalism' },
  { id: 'communication', label: 'Communication' },
  { id: 'value', label: 'Value for Money' }
];

const QUICK_TAGS = [
  "On-time delivery",
  "Good communication",
  "Affordable pricing",
  "Professional staff",
  "High quality work",
  "Needs improvement"
];

interface Feedback {
  id: string;
  service: string;
  vendor: string;
  rating: number;
  date: string;
  status: 'Published' | 'Pending Review' | 'Escalated';
}

export default function FeedbackPage() {
  const [view, setView] = useState<'landing' | 'form' | 'dashboard'>('landing');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [overallRating, setOverallRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  
  const [submittedFeedbacks, setSubmittedFeedbacks] = useState<Feedback[]>([
    { id: 'FB-9421', service: 'Deep Cleaning', vendor: 'CleanForce Pro', rating: 5, date: '2024-10-15', status: 'Published' },
    { id: 'FB-8810', service: 'Packers & Movers', vendor: 'SafeGlide Logistics', rating: 2, date: '2024-09-20', status: 'Escalated' }
  ]);

  const [formData, setFormData] = useState({
    customerName: '',
    serviceType: '',
    vendorName: '',
    bookingId: '',
    experience: '',
    isSatisfied: 'yes',
    nps: 10,
    publishConsent: true,
    ratings: {
      quality: 5,
      timeliness: 5,
      professionalism: 5,
      communication: 5,
      value: 5
    }
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleRatingChange = (paramId: string, value: number) => {
    setFormData(prev => ({
      ...prev,
      ratings: { ...prev.ratings, [paramId]: value }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API logic
    setTimeout(() => {
      const isNegative = overallRating <= 3;
      const newFeedback: Feedback = {
        id: `FB-${Math.floor(1000 + Math.random() * 9000)}`,
        service: formData.serviceType || 'General Service',
        vendor: formData.vendorName || 'Verified Partner',
        rating: overallRating,
        date: new Date().toISOString().split('T')[0],
        status: isNegative ? 'Escalated' : 'Pending Review'
      };

      setSubmittedFeedbacks([newFeedback, ...submittedFeedbacks]);
      setIsSubmitting(false);
      
      if (isNegative) {
        toast({
          title: "Feedback Escalated",
          description: "We are sorry for the poor experience. A resolution ticket has been auto-created.",
        });
      } else {
        toast({
          title: "Feedback Received",
          description: "Thank you for helping us maintain high service standards!",
        });
      }
      setView('dashboard');
    }, 1500);
  };

  return (
    <div className="container py-32 px-4 max-w-6xl mx-auto">
      {view === 'landing' && (
        <div className="animate-in fade-in duration-700 space-y-16">
          <div className="text-center space-y-6">
            <Badge variant="outline" className="mb-4 py-1.5 px-6 bg-primary/5 text-primary border-primary/20 font-black uppercase tracking-widest text-[10px]">
               Service Excellence Module
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black font-headline text-slate-900 tracking-tight">
              Share Your <span className="text-primary">Experience</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Your feedback drives quality. Help us reward top-performing vendors and improve service standards across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button 
                onClick={() => setView('form')}
                className="h-16 px-12 rounded-2xl text-xl font-black shadow-2xl shadow-primary/30"
              >
                Rate a Service <Star className="w-6 h-6 ml-2" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => setView('dashboard')}
                className="h-16 px-12 rounded-2xl text-xl font-black border-2 border-primary/20 text-primary hover:bg-primary/5"
              >
                My Feedback <Clock className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { val: "15,000+", label: "Feedbacks Received", icon: MessageSquareText },
              { val: "4.7★", label: "Average Platform Rating", icon: Star },
              { val: "25%", label: "Growth in Trust", icon: TrendingUp }
            ].map((stat, i) => (
              <Card key={i} className="p-8 border-none shadow-xl bg-white rounded-[2rem] text-center space-y-2">
                 <div className="text-4xl font-black text-primary">{stat.val}</div>
                 <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>

          {/* Feedback Cycle */}
          <div className="py-12">
            <h3 className="text-2xl font-black text-center mb-12 uppercase tracking-widest">The Feedback Loop</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { title: "Completion", desc: "Service is marked as finished.", icon: CheckCircle2 },
                { title: "Rating", desc: "Share your honest star rating.", icon: Star },
                { title: "Validation", desc: "Reviews are verified by experts.", icon: ShieldCheck },
                { title: "Optimization", desc: "Vendor performance is adjusted.", icon: Zap }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h4 className="font-black text-lg">{step.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed px-4">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === 'form' && (
        <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
          <Button 
            variant="ghost" 
            className="mb-8 font-bold gap-2 text-primary" 
            onClick={() => setView('landing')}
          >
            <ChevronRight className="w-4 h-4 rotate-180" /> Back
          </Button>

          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardHeader className="bg-slate-50 p-10 border-b">
              <CardTitle className="flex items-center gap-3 text-2xl font-black">
                <Sparkles className="w-8 h-8 text-primary" /> Service Feedback Form
              </CardTitle>
              <CardDescription className="text-lg">Please share your experience to help our community.</CardDescription>
            </CardHeader>
            <CardContent className="p-10">
              <form onSubmit={handleSubmit} className="space-y-12">
                {/* 1. Basic Details */}
                <div className="space-y-8">
                  <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <User className="w-4 h-4" /> Service Context
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="font-bold">Service Type</Label>
                      <Select onValueChange={(v) => setFormData({...formData, serviceType: v})}>
                        <SelectTrigger className="h-14 rounded-2xl"><SelectValue placeholder="Select service" /></SelectTrigger>
                        <SelectContent>
                          {SERVICE_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="font-bold">Booking / Reference ID</Label>
                      <Input placeholder="e.g. NAV-12345" required value={formData.bookingId} onChange={(e) => setFormData({...formData, bookingId: e.target.value})} className="h-14 rounded-2xl" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="font-bold">Vendor / Partner Name</Label>
                    <Input placeholder="Who performed the service?" required value={formData.vendorName} onChange={(e) => setFormData({...formData, vendorName: e.target.value})} className="h-14 rounded-2xl" />
                  </div>
                </div>

                {/* 2. Core Rating */}
                <div className="space-y-10 pt-10 border-t">
                  <div className="text-center space-y-4">
                    <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight">Overall Experience</h4>
                    <div className="flex justify-center gap-3">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button 
                          key={s} 
                          type="button"
                          onClick={() => setOverallRating(s)}
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${overallRating >= s ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-slate-50 text-slate-300'}`}
                        >
                          <Star className={`w-8 h-8 ${overallRating >= s ? 'fill-white' : ''}`} />
                        </button>
                      ))}
                    </div>
                    <p className="text-sm font-black text-primary uppercase">{overallRating === 5 ? 'Exceptional' : overallRating === 4 ? 'Very Good' : overallRating === 3 ? 'Average' : overallRating === 2 ? 'Below Average' : 'Poor'}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-slate-50 p-10 rounded-[3rem] border">
                    {PARAMETERS.map((p) => (
                      <div key={p.id} className="space-y-4">
                        <div className="flex justify-between items-center">
                          <Label className="font-bold text-xs uppercase tracking-widest">{p.label}</Label>
                          <span className="text-xs font-black text-primary">{formData.ratings[p.id as keyof typeof formData.ratings]}★</span>
                        </div>
                        <Slider 
                          defaultValue={[5]} 
                          max={5} 
                          min={1} 
                          step={1} 
                          onValueChange={(v) => handleRatingChange(p.id, v[0])}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Detailed Review */}
                <div className="space-y-8 pt-10 border-t">
                  <div className="space-y-3">
                    <Label className="font-bold">Share Your Story</Label>
                    <Textarea 
                      placeholder="What went well? Any issues faced? Your detailed review helps other users make better decisions." 
                      required 
                      value={formData.experience} 
                      onChange={(e) => setFormData({...formData, experience: e.target.value})} 
                      className="min-h-[150px] rounded-3xl p-6" 
                    />
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Quick Tags</Label>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TAGS.map(tag => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${selectedTags.includes(tag) ? 'bg-primary border-primary text-white' : 'bg-white border-slate-100 text-slate-500 hover:border-primary/20'}`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. CSAT & NPS */}
                <div className="space-y-10 pt-10 border-t">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <Label className="font-bold">Are you satisfied with the service?</Label>
                      <RadioGroup defaultValue="yes" className="flex gap-6" onValueChange={(v) => setFormData({...formData, isSatisfied: v})}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="sat-yes" />
                          <Label htmlFor="sat-yes" className="flex items-center gap-2 cursor-pointer"><ThumbsUp className="w-4 h-4 text-emerald-600" /> Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="sat-no" />
                          <Label htmlFor="sat-no" className="flex items-center gap-2 cursor-pointer"><ThumbsDown className="w-4 h-4 text-red-600" /> No</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-4">
                      <Label className="font-bold">Likelihood to recommend (0-10)</Label>
                      <div className="flex justify-between text-[10px] font-black text-muted-foreground uppercase">
                        <span>Not likely</span>
                        <span>Highly likely</span>
                      </div>
                      <Slider defaultValue={[10]} max={10} min={0} step={1} onValueChange={(v) => setFormData({...formData, nps: v[0]})} />
                    </div>
                  </div>
                </div>

                {/* 5. Media & Consent */}
                <div className="space-y-8 pt-10 border-t">
                  <div className="p-8 border-2 border-dashed rounded-[3rem] text-center bg-slate-50 hover:bg-white transition-all group">
                    <div className="relative cursor-pointer">
                      <input type="file" className="absolute inset-0 opacity-0 z-10 cursor-pointer" multiple />
                      <div className="space-y-3">
                        <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto text-slate-400 group-hover:text-primary transition-colors">
                          <Upload className="w-6 h-6" />
                        </div>
                        <p className="font-black text-sm">Upload Photos/Videos (Optional)</p>
                        <p className="text-[10px] text-muted-foreground">Before/After service images add 10x credibility.</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                    <Checkbox 
                      id="consent" 
                      className="mt-1" 
                      checked={formData.publishConsent}
                      onCheckedChange={(c) => setFormData({...formData, publishConsent: !!c})}
                    />
                    <div className="grid gap-1 leading-none">
                      <label htmlFor="consent" className="text-xs font-bold leading-relaxed text-slate-600 cursor-pointer">
                        I agree to publish my feedback as a verified testimonial on the Navneet Group platform to help other users.
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <Button type="submit" disabled={isSubmitting} className="w-full h-20 rounded-[2.5rem] text-2xl font-black gap-4 shadow-2xl transition-all hover:scale-[1.02]">
                    {isSubmitting ? <><Loader2 className="w-8 h-8 animate-spin" /> Publishing...</> : <><CheckCircle2 className="w-8 h-8" /> Submit Verified Feedback</>}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {view === 'dashboard' && (
        <div className="max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-500 space-y-12">
          <div className="flex justify-between items-center">
            <Button 
              variant="ghost" 
              className="font-bold gap-2 text-primary" 
              onClick={() => setView('landing')}
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Feedback
            </Button>
            <Button className="h-12 rounded-xl font-bold gap-2 shadow-lg shadow-primary/10" onClick={() => setView('form')}>
              <Star className="w-4 h-4" /> Rate New Service
            </Button>
          </div>

          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black font-headline">My Feedback Journey</h2>
            <p className="text-muted-foreground">Transparency builds trust. View and manage your contributions.</p>
          </div>

          <div className="space-y-6">
            {submittedFeedbacks.map((fb) => (
              <Card key={fb.id} className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden group hover:shadow-2xl transition-all">
                <div className="p-10 flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center shrink-0 border group-hover:border-primary/20 transition-colors">
                    <MessageSquareText className="w-10 h-10 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <span className="font-black text-2xl tracking-tighter">{fb.id}</span>
                      <Badge className={`border-none font-black text-[10px] uppercase tracking-widest ${fb.status === 'Published' ? 'bg-emerald-50 text-emerald-700' : fb.status === 'Escalated' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                        {fb.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> {fb.service}</span>
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {fb.vendor}</span>
                    </div>
                  </div>
                  <div className="w-full md:w-64 space-y-3">
                    <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                      <span>Customer Rating</span>
                      <span>{fb.rating}/5</span>
                    </div>
                    <div className="flex gap-1 justify-center md:justify-start">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-5 h-5 ${fb.rating > i ? 'fill-primary text-primary' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <p className="text-[10px] text-center md:text-right font-bold text-slate-400">Date: {fb.date}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-primary hover:text-white transition-colors">
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="p-12 bg-slate-900 text-white rounded-[3.5rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20">
              <Bot className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-4xl font-black font-headline tracking-tight">AI Insights Available</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
                We've analyzed your feedback. Based on your preferences, we've updated your designer and manager matches.
              </p>
            </div>
            <Link href="/dashboard">
              <Button className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black text-lg shrink-0">
                View Updated Matches
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
