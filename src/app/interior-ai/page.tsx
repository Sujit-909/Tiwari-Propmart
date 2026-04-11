
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Image as ImageIcon, Palette, Layout, Loader2, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function InteriorAIPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [stagedImage, setStagedImage] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setStagedImage("https://picsum.photos/seed/interior/1200/800");
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="container py-32 px-4 max-w-6xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1 px-4 bg-accent/5 text-accent border-accent/20">
          <Palette className="w-3.5 h-3.5 mr-2" />
          Virtual Staging
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">AI <span className="text-accent">Interior Designer</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Visualize your future home. Upload a floor plan or a photo of an empty room and let our AI furnish it in any style you desire.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle>Design Console</CardTitle>
              <CardDescription>Configure your space</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-8 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-muted/50 cursor-pointer transition-colors">
                <ImageIcon className="w-10 h-10 text-muted-foreground mb-4" />
                <p className="text-sm font-medium mb-1">Click to upload photo</p>
                <p className="text-xs text-muted-foreground">Empty room or floor plan</p>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-bold">Select Style</p>
                <div className="grid grid-cols-2 gap-3">
                  {["Modern", "Scandinavian", "Traditional", "Industrial"].map((s) => (
                    <button key={s} className="px-4 py-2 border rounded-xl text-sm hover:bg-accent hover:text-white transition-all">
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-accent hover:bg-accent/90 py-6 text-lg" onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Staging Space...</> : <><Sparkles className="w-5 h-5 mr-2" /> Generate Concepts</>}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          {stagedImage ? (
            <div className="space-y-6 animate-in fade-in duration-700">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image src={stagedImage} fill alt="Staged Interior" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold">Modern Living Room Concept</h3>
                  <p className="text-white/80 text-sm italic">"Minimalist textures with warm wood accents"</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 border-none shadow-md bg-white">
                  <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Material Estimate</div>
                  <div className="text-lg font-bold text-accent">₹ 1.2L</div>
                </Card>
                <Card className="p-4 border-none shadow-md bg-white">
                  <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Furniture Cost</div>
                  <div className="text-lg font-bold text-accent">₹ 3.5L</div>
                </Card>
                <Card className="p-4 border-none shadow-md bg-white flex items-center justify-center">
                  <Button variant="ghost" className="w-full text-accent gap-2">Get Quote <ArrowRight className="w-4 h-4" /></Button>
                </Card>
              </div>
            </div>
          ) : (
            <div className="aspect-video bg-muted/30 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center p-12">
              <Layout className="w-16 h-16 text-muted-foreground mb-6" />
              <h3 className="text-xl font-bold mb-2">Concept Visualization</h3>
              <p className="text-muted-foreground max-w-sm">Select a style and upload an image to see how AI can transform your living space.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
