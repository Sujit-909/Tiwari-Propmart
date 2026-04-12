
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Home, 
  MapPin, 
  Train, 
  School, 
  Trees, 
  Coffee, 
  ChevronRight, 
  Check, 
  Car, 
  Dumbbell, 
  Utensils, 
  Building2, 
  Palmtree,
  Wifi,
  Baby,
  Briefcase,
  Heart
} from 'lucide-react';

export default function LifestyleQuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    {
      title: "What's your primary vibe?",
      options: [
        { label: "Vibrant City Life", icon: Coffee, val: "urban" },
        { label: "Quiet Suburban Peace", icon: Trees, val: "suburban" },
        { label: "Ultra-Modern Tech Hub", icon: Sparkles, val: "tech" }
      ]
    },
    {
      title: "Top priority for location?",
      options: [
        { label: "Near Metro/Transport", icon: Train, val: "transit" },
        { label: "Near Top Schools", icon: School, val: "education" },
        { label: "Near Workplace", icon: Home, val: "work" }
      ]
    },
    {
      title: "Preferred Commute Style?",
      options: [
        { label: "Walkable/Cycling", icon: MapPin, val: "walkable" },
        { label: "Short Drive", icon: Car, val: "drive" },
        { label: "Public Transport", icon: Train, val: "public" }
      ]
    },
    {
      title: "Essential Lifestyle Amenity?",
      options: [
        { label: "Premium Gym/Spa", icon: Dumbbell, val: "fitness" },
        { label: "Fine Dining/Cafes", icon: Utensils, val: "lifestyle" },
        { label: "Parks/Open Spaces", icon: Palmtree, val: "nature" }
      ]
    },
    {
      title: "Home Architecture Preference?",
      options: [
        { label: "Modern High-rise", icon: Building2, val: "highrise" },
        { label: "Independent Villa", icon: Home, val: "villa" },
        { label: "Smart Home Tech", icon: Wifi, val: "smart" }
      ]
    },
    {
      title: "Who are you moving with?",
      options: [
        { label: "Family with Kids", icon: Baby, val: "family" },
        { label: "Single Professional", icon: Briefcase, val: "solo" },
        { label: "Retiree/Empty Nester", icon: Heart, val: "retiree" }
      ]
    }
  ];

  const handleSelect = (val: string) => {
    const newAnswers = [...answers, val];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1); // Results state
    }
  };

  return (
    <div className="container py-32 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-accent text-white py-1.5 px-4 rounded-full">
          <Sparkles className="w-3.5 h-3.5 mr-2" />
          AI Powered Matcher
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">The <span className="text-primary">Lifestyle Match</span> Quiz</h1>
        <p className="text-muted-foreground text-lg">Stop searching properties. Start searching for your lifestyle.</p>
      </div>

      {step < questions.length ? (
        <Card className="border-none shadow-2xl overflow-hidden rounded-[2rem]">
          <div className="bg-slate-100 h-2 w-full">
            <div 
              className="bg-primary h-full transition-all duration-700 ease-in-out" 
              style={{ width: `${(step / questions.length) * 100}%` }} 
            />
          </div>
          <CardHeader className="text-center p-12 pb-6">
            <CardTitle className="text-3xl font-headline mb-2">{questions[step].title}</CardTitle>
            <CardDescription className="text-base">Question {step + 1} of {questions.length}</CardDescription>
          </CardHeader>
          <CardContent className="p-12 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {questions[step].options.map((opt) => (
              <button
                key={opt.val}
                onClick={() => handleSelect(opt.val)}
                className="group p-8 border-2 border-slate-100 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all text-center flex flex-col items-center gap-4 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-20 h-20 rounded-2xl bg-slate-50 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <opt.icon className="w-10 h-10 text-muted-foreground group-hover:text-primary" />
                </div>
                <span className="font-bold text-lg">{opt.label}</span>
              </button>
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="text-center animate-in fade-in zoom-in-95 duration-700">
          <Card className="p-12 border-none shadow-2xl bg-gradient-to-br from-primary via-primary to-blue-800 text-white rounded-[2.5rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <div className="relative z-10">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border border-white/30">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-bold font-headline mb-6">Your Lifestyle Profile is Ready!</h2>
              
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 mb-10 max-w-2xl mx-auto text-left">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" /> AI Personality Summary
                </h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  Based on your preferences, you are a <span className="font-bold text-white uppercase tracking-wider">Connected Modern Settler</span>. 
                  You value safety, community connectivity, and high-quality amenities. 
                  Your ideal home is a secure, tech-enabled sanctuary that minimizes commute time while maximizing family or personal wellness time.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {answers.map((ans, i) => (
                    <Badge key={i} className="bg-white/20 hover:bg-white/30 text-white border-none py-1.5 px-3 justify-center capitalize">
                      {ans}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-white text-primary hover:bg-white/90 px-10 py-7 rounded-2xl text-xl font-bold gap-3 shadow-2xl">
                  View My Matches <ChevronRight className="w-6 h-6" />
                </Button>
                <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 px-10 py-7 rounded-2xl text-xl font-bold">
                  Share Profile
                </Button>
              </div>
            </div>
          </Card>
          
          <p className="mt-8 text-muted-foreground flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-green-500" /> Matches updated in real-time across your dashboard
          </p>
        </div>
      )}
    </div>
  );
}
