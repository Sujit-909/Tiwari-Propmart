
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Home, MapPin, Train, School, Trees, Coffee, ChevronRight, Check } from 'lucide-react';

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
    }
  ];

  const handleSelect = (val: string) => {
    setAnswers([...answers, val]);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1); // Results state
    }
  };

  return (
    <div className="container py-32 px-4 max-w-4xl">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-accent text-white">AI Powered Matcher</Badge>
        <h1 className="text-4xl font-bold font-headline mb-4">The <span className="text-primary">Lifestyle Match</span> Quiz</h1>
        <p className="text-muted-foreground text-lg">Stop searching properties. Start searching for your lifestyle.</p>
      </div>

      {step < questions.length ? (
        <Card className="border-none shadow-xl overflow-hidden">
          <div className="bg-primary h-2 w-full">
            <div className="bg-accent h-full transition-all duration-500" style={{ width: `${(step / questions.length) * 100}%` }} />
          </div>
          <CardHeader className="text-center p-12">
            <CardTitle className="text-2xl mb-2">{questions[step].title}</CardTitle>
            <CardDescription>Question {step + 1} of {questions.length}</CardDescription>
          </CardHeader>
          <CardContent className="p-12 pt-0 grid grid-cols-1 md:grid-cols-3 gap-6">
            {questions[step].options.map((opt) => (
              <button
                key={opt.val}
                onClick={() => handleSelect(opt.val)}
                className="group p-8 border-2 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all text-center flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <opt.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary" />
                </div>
                <span className="font-bold text-lg">{opt.label}</span>
              </button>
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="text-center animate-in fade-in zoom-in-95 duration-500">
          <Card className="p-12 border-none shadow-2xl bg-gradient-to-br from-primary to-blue-700 text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Your Lifestyle Profile is Ready!</h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              We've identified that you value <span className="font-bold text-white">connectivity</span> and <span className="font-bold text-white">urban convenience</span> above all else.
            </p>
            <Button className="bg-white text-primary hover:bg-white/90 px-8 py-6 rounded-2xl text-lg font-bold gap-2">
              View My Matches <ChevronRight className="w-5 h-5" />
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
