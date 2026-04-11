
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, MapPin, Sparkles, ArrowRight, Home, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function NewProjectsPage() {
  const projects = [
    {
      id: 1,
      name: "Lodha World View",
      location: "Lower Parel, Mumbai",
      type: "Ultra-Luxury Apartments",
      price: "₹ 12.5 Cr onwards",
      possession: "Ready to Move",
      image: "https://picsum.photos/seed/new1/800/600",
      match: "98%"
    },
    {
      id: 2,
      name: "Oberoi Sky City",
      location: "Borivali East, Mumbai",
      type: "Premium Residences",
      price: "₹ 3.2 Cr onwards",
      possession: "Dec 2026",
      image: "https://picsum.photos/seed/new2/800/600",
      match: "94%"
    },
    {
      id: 3,
      name: "Godrej Urban Park",
      location: "Chandivali, Mumbai",
      type: "Modern Lifestyle Homes",
      price: "₹ 1.8 Cr onwards",
      possession: "June 2025",
      image: "https://picsum.photos/seed/new3/800/600",
      match: "91%"
    }
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="mb-12">
        <Badge variant="outline" className="mb-4 py-1 px-3 bg-primary/5 text-primary border-primary/20">
          <Sparkles className="w-3 h-3 mr-2" />
          Fresh Launches
        </Badge>
        <h1 className="text-4xl font-bold font-headline mb-4">Latest <span className="text-primary">New Projects</span> in India</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Discover upcoming developments and newly launched residential and commercial projects with exclusive AI-verified data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card key={project.id} className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all">
            <div className="relative h-56">
              <Image src={project.image} fill alt={project.name} className="object-cover" />
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary text-white font-bold">{project.match} Match</Badge>
              </div>
            </div>
            <CardHeader>
              <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-1">
                <Building2 className="w-3 h-3" /> New Construction
              </div>
              <CardTitle className="text-xl">{project.name}</CardTitle>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {project.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-xs uppercase font-bold">Price</span>
                  <span className="font-bold text-primary">{project.price}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-xs uppercase font-bold">Possession</span>
                  <span className="font-bold">{project.possession}</span>
                </div>
              </div>
              <Button className="w-full gap-2">
                View Project Details <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
