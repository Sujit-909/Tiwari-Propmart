
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Truck, 
  Camera, 
  Scale, 
  Landmark, 
  Paintbrush, 
  Hammer, 
  ShieldCheck, 
  Star, 
  MapPin,
  Search,
  ArrowRight
} from 'lucide-react';
import Image from 'next/image';

const SERVICES = [
  {
    id: 1,
    title: "Packers & Movers",
    description: "Reliable and insured shifting services across India.",
    icon: Truck,
    color: "bg-blue-100 text-blue-600",
    image: "https://picsum.photos/seed/service1/800/600"
  },
  {
    id: 2,
    title: "Legal Documentation",
    description: "Rental agreements and title verification by experts.",
    icon: Scale,
    color: "bg-orange-100 text-orange-600",
    image: "https://picsum.photos/seed/service2/800/600"
  },
  {
    id: 3,
    title: "Property Photography",
    description: "High-quality 3D tours and professional HDR photos.",
    icon: Camera,
    color: "bg-purple-100 text-purple-600",
    image: "https://picsum.photos/seed/service3/800/600"
  },
  {
    id: 4,
    title: "Home Loans",
    description: "Instant eligibility checks and best interest rates.",
    icon: Landmark,
    color: "bg-green-100 text-green-600",
    image: "https://picsum.photos/seed/service4/800/600"
  }
];

export default function ServicesPage() {
  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-20">
        <Badge variant="outline" className="mb-6 py-2 px-6 bg-accent/5 text-accent border-accent/20 font-bold uppercase tracking-widest text-xs">
          Navneet Services Marketplace
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Your Complete <span className="text-accent">Ecosystem</span></h1>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-light leading-relaxed">
          From photographers to packers and movers—discover verified professionals to handle every step of your property journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {SERVICES.map((s) => (
          <Card key={s.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white flex flex-col">
            <div className="relative h-48 overflow-hidden">
               <Image src={s.image} fill alt={s.title} className="object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
               <div className={`absolute top-5 left-5 w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center shadow-lg border-2 border-white`}>
                  <s.icon className="w-6 h-6" />
               </div>
            </div>
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">{s.title}</CardTitle>
              <CardDescription className="text-slate-500 text-base leading-relaxed">
                {s.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 mt-auto">
              <Button variant="ghost" className="w-full text-accent font-bold group/btn rounded-xl h-12 flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-all">
                Explore Vendors <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
             <h2 className="text-4xl md:text-5xl font-bold font-headline mb-8 leading-tight">Are you a <span className="text-accent">Service Provider?</span></h2>
             <p className="text-xl text-slate-400 mb-10 font-light leading-relaxed">Join India's most trusted property ecosystem. List your services and reach millions of potential clients today.</p>
             <div className="flex flex-wrap gap-4">
               <Button className="bg-accent hover:bg-accent/90 px-10 py-7 text-xl rounded-2xl font-bold shadow-2xl">Register Now</Button>
               <Button variant="outline" className="border-slate-700 text-white hover:bg-white hover:text-slate-900 px-10 py-7 text-xl rounded-2xl font-bold">Partner Benefits</Button>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
             {[
               { val: "10x", lab: "Lead Growth" },
               { val: "100%", lab: "Payment Security" },
               { val: "24/7", lab: "Portal Support" },
               { val: "AI", lab: "Lead Scoring" }
             ].map((stat, i) => (
               <Card key={i} className="bg-white/5 border-slate-800 p-8 rounded-[2rem] text-center backdrop-blur-md">
                 <div className="text-3xl font-black text-accent mb-1">{stat.val}</div>
                 <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">{stat.lab}</div>
               </Card>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
