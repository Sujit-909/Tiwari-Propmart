
"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Building2, Trash2, Calendar, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const SHORTLISTED_PROPERTIES = [
  {
    id: 's1',
    name: 'Lodha Park - Tower A',
    location: 'Worli, Mumbai',
    price: '₹ 8.5 Cr',
    area: '2150 sq.ft',
    bhk: '3 BHK',
    status: 'Available',
    image: 'https://picsum.photos/seed/s1/800/600',
    matchScore: 98
  },
  {
    id: 's2',
    name: 'Oberoi Sky City',
    location: 'Borivali East, Mumbai',
    price: '₹ 3.2 Cr',
    area: '1200 sq.ft',
    bhk: '2 BHK',
    status: 'Selling Fast',
    image: 'https://picsum.photos/seed/s2/800/600',
    matchScore: 94
  },
  {
    id: 's3',
    name: 'Piramal Aranya',
    location: 'Byculla, Mumbai',
    price: '₹ 5.8 Cr',
    area: '1650 sq.ft',
    bhk: '3 BHK',
    status: 'Ready to Move',
    image: 'https://picsum.photos/seed/s3/800/600',
    matchScore: 91
  },
  {
    id: 's4',
    name: 'Godrej Woods',
    location: 'Sector 43, Noida',
    price: '₹ 2.1 Cr',
    area: '1450 sq.ft',
    bhk: '3 BHK',
    status: 'Under Construction',
    image: 'https://picsum.photos/seed/s4/800/600',
    matchScore: 89
  }
];

export default function ShortlistedPage() {
  return (
    <div className="container py-32 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <Badge variant="outline" className="mb-4 py-1 px-4 bg-primary/5 text-primary border-primary/20">
            <Heart className="w-3.5 h-3.5 mr-2 fill-primary" />
            Your Collection
          </Badge>
          <h1 className="text-4xl font-bold font-headline">Shortlisted <span className="text-primary">Properties</span></h1>
          <p className="text-muted-foreground mt-2">Manage your favorite picks and schedule visits for the top matches.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-xl">Compare All</Button>
          <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-xl">Share List</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SHORTLISTED_PROPERTIES.map((prop) => (
          <Card key={prop.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 rounded-3xl">
            <div className="relative h-60 overflow-hidden">
              <Image 
                src={prop.image} 
                alt={prop.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-white/90 backdrop-blur-md text-primary font-bold shadow-sm border-none">
                  {prop.matchScore}% Match
                </Badge>
              </div>
              <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider mb-2">
                <Building2 className="w-3.5 h-3.5" /> {prop.status}
              </div>
              <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{prop.name}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5 mb-4">
                <MapPin className="w-4 h-4" /> {prop.location}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground uppercase font-bold">Price</span>
                  <span className="font-bold text-primary text-lg">{prop.price}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground uppercase font-bold">Config</span>
                  <span className="font-bold">{prop.bhk} • {prop.area}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1 gap-2 rounded-xl" variant="outline">
                  <Calendar className="w-4 h-4" /> Book Visit
                </Button>
                <Link href={`/search`} className="flex-1">
                  <Button className="w-full rounded-xl">View Details</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {SHORTLISTED_PROPERTIES.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">No shortlists yet</h2>
          <p className="text-muted-foreground mb-8">Start exploring properties and heart your favorites to see them here.</p>
          <Link href="/search">
            <Button size="lg" className="rounded-xl px-12 h-14">Explore Properties</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
