
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { BookOpen, Sparkles, TrendingUp, Users, Calendar, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const POSTS = [
  {
    id: 1,
    category: "Market Trends",
    title: "Mumbai's 2024 Real Estate Outlook: Where to Invest?",
    excerpt: "An AI-backed deep dive into the emerging residential hubs across MMR.",
    date: "Oct 24, 2024",
    author: "Arjun Mehta",
    image: "https://picsum.photos/seed/blog1/800/600"
  },
  {
    id: 2,
    category: "Success Stories",
    title: "How Rahul Sharma Sold His Villa in 14 Days",
    excerpt: "Using PropVerse AI's smart valuation and verified agent network.",
    date: "Oct 22, 2024",
    author: "Staff Writer",
    image: "https://picsum.photos/seed/blog2/800/600"
  },
  {
    id: 3,
    category: "Investment Guide",
    title: "Commercial vs Residential: The Rental Yield Debate",
    excerpt: "Comparing high-ROI assets in Gurgaon and Bengaluru for modern investors.",
    date: "Oct 20, 2024",
    author: "Priya Singh",
    image: "https://picsum.photos/seed/blog3/800/600"
  }
];

export default function InsightsPage() {
  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="text-center mb-20">
        <Badge className="mb-6 bg-primary px-6 py-2 rounded-full uppercase tracking-widest text-[10px] font-bold">PropVerse Knowledge Hub</Badge>
        <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 tracking-tight">Market <span className="text-primary">Insights</span> & Stories</h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Expert analysis, real-time market data, and success stories to help you make smarter property decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
           {POSTS.map((post) => (
             <Card key={post.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[3rem] bg-white flex flex-col md:flex-row h-auto md:h-80">
               <div className="relative w-full md:w-80 h-64 md:h-auto overflow-hidden shrink-0">
                  <Image src={post.image} fill alt={post.title} className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-white/90 backdrop-blur-md text-primary border-none px-4 py-1.5 rounded-full font-bold shadow-lg text-[10px] uppercase tracking-wider">
                       {post.category}
                    </Badge>
                  </div>
               </div>
               <CardContent className="p-10 flex flex-col justify-between">
                 <div>
                   <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground mb-4 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {post.author}</span>
                   </div>
                   <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                   <p className="text-slate-500 text-lg leading-relaxed line-clamp-2 mb-6 font-light">
                     {post.excerpt}
                   </p>
                 </div>
                 <Button variant="ghost" className="w-fit p-0 text-primary font-black group/btn hover:bg-transparent">
                    Read Full Article <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-2 transition-transform" />
                 </Button>
               </CardContent>
             </Card>
           ))}
        </div>

        <aside className="lg:col-span-4 space-y-10">
           <Card className="border-none shadow-xl rounded-[2.5rem] p-10 bg-slate-50">
             <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
               <TrendingUp className="w-6 h-6 text-primary" /> Trending Topics
             </h4>
             <div className="space-y-4">
                {["RERA Compliance Guide", "Smart Home Tech 2024", "Rental Yield Analysis", "Luxury Penthouses", "First-time Buyer Tips"].map(topic => (
                  <button key={topic} className="w-full text-left p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all font-bold text-slate-600 hover:text-primary flex items-center justify-between group">
                    {topic}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
             </div>
           </Card>

           <Card className="bg-primary text-white border-none shadow-2xl rounded-[2.5rem] p-12 overflow-hidden relative group">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-1000" />
             <div className="relative z-10">
               <Sparkles className="w-12 h-12 mb-8 text-accent" />
               <h4 className="text-3xl font-bold mb-6 leading-tight">Get Market Insights via Email</h4>
               <p className="text-white/80 text-lg mb-10 leading-relaxed font-light">Join 50k+ investors receiving weekly data-driven reports on Indian real estate.</p>
               <Input className="bg-white/10 border-white/20 text-white h-14 rounded-2xl mb-4 placeholder:text-white/40 text-lg" placeholder="Email Address" />
               <Button className="w-full bg-white text-primary hover:bg-white/90 h-14 rounded-2xl font-black text-xl shadow-2xl">Subscribe Now</Button>
             </div>
           </Card>
        </aside>
      </div>
    </div>
  );
}
