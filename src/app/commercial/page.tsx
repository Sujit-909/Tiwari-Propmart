
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, MapPin, Search, ArrowRight, TrendingUp } from 'lucide-react';
import Image from 'next/image';

export default function CommercialPage() {
  const listings = [
    {
      id: 1,
      name: "Grade A Office Space",
      location: "BKC, Mumbai",
      area: "5,000 Sq.Ft",
      price: "₹ 2,50,000 / mo",
      type: "Rent",
      image: "https://picsum.photos/seed/comm1/800/600"
    },
    {
      id: 2,
      name: "Retail Showroom",
      location: "Link Road, Andheri West",
      area: "1,200 Sq.Ft",
      price: "₹ 12.5 Cr",
      type: "Buy",
      image: "https://picsum.photos/seed/comm2/800/600"
    }
  ];

  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-2xl">
          <Badge className="mb-4 bg-primary">High ROI Assets</Badge>
          <h1 className="text-4xl font-bold font-headline mb-4">Commercial <span className="text-primary">Real Estate</span> Solutions</h1>
          <p className="text-muted-foreground text-lg">Premium office spaces, retail outlets, and industrial warehouses with AI-analyzed yield predictions.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="gap-2"><Search className="w-4 h-4" /> Custom Search</Button>
          <Button className="gap-2"><TrendingUp className="w-4 h-4" /> Market Reports</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {listings.map((item) => (
          <Card key={item.id} className="group overflow-hidden border-none shadow-xl flex flex-col md:flex-row">
            <div className="relative w-full md:w-64 h-48 md:h-auto">
              <Image src={item.image} fill alt={item.name} className="object-cover" />
              <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="bg-white/90 backdrop-blur-md">{item.type}</Badge>
              </div>
            </div>
            <div className="flex-1 p-8">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
              <p className="text-muted-foreground text-sm flex items-center gap-1 mb-4">
                <MapPin className="w-3.5 h-3.5" /> {item.location}
              </p>
              <div className="flex gap-8 mb-6">
                <div className="flex flex-col">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Total Area</span>
                  <span className="font-bold">{item.area}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Market Price</span>
                  <span className="font-bold text-primary">{item.price}</span>
                </div>
              </div>
              <Button className="w-full md:w-auto gap-2">View Full Specs <ArrowRight className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
