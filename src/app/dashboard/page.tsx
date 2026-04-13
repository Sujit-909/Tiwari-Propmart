
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Heart, Clock, Calendar, Sparkles, TrendingUp, ChevronRight, FileCheck, Landmark, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="container py-32 px-4 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
        <div>
          <h1 className="text-3xl font-bold font-headline mb-2">Welcome back, Rahul!</h1>
          <p className="text-muted-foreground">Here's what's happening with your property search in the PropNavX Ecosystem.</p>
        </div>
        <div className="flex gap-4">
          <Link href="/loan-eligibility">
            <Button variant="outline" className="gap-2">
              <Landmark className="w-4 h-4" /> Loan Eligibility
            </Button>
          </Link>
          <Link href="/lifestyle-quiz">
            <Button className="gap-2">
              <Sparkles className="w-4 h-4" /> Personalized Quiz
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Info */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary text-white pb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden relative">
                   <Image src="https://picsum.photos/seed/user/100/100" fill alt="User" className="object-cover" />
                </div>
                <div>
                  <div className="font-bold">Rahul Sharma</div>
                  <div className="text-xs text-white/70">Premium Member</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Profile Completion</span>
                  <span>85%</span>
                </div>
                <Progress value={85} className="h-1 bg-white/20" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
               <nav className="flex flex-col">
                 <Link href="/shortlisted" className="p-4 border-b hover:bg-slate-50 flex items-center justify-between text-sm font-medium">
                    <span className="flex items-center gap-3"><Heart className="w-4 h-4 text-primary" /> Shortlisted</span>
                    <Badge variant="secondary">12</Badge>
                 </Link>
                 <Link href="/scheduled-visits" className="p-4 border-b hover:bg-slate-50 flex items-center justify-between text-sm font-medium">
                    <span className="flex items-center gap-3"><Calendar className="w-4 h-4 text-primary" /> Visits</span>
                    <Badge variant="secondary">3</Badge>
                 </Link>
                 <Link href="/legal-check" className="p-4 border-b hover:bg-slate-50 flex items-center justify-between text-sm font-medium">
                    <span className="flex items-center gap-3"><FileCheck className="w-4 h-4 text-primary" /> Legal Reports</span>
                    <Badge variant="secondary">4</Badge>
                 </Link>
               </nav>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-accent/5">
             <CardContent className="p-6">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-4">
                  <Landmark className="w-6 h-6" />
                </div>
                <h4 className="font-bold mb-2">Loan Eligibility</h4>
                <p className="text-xs text-muted-foreground mb-4">You are pre-approved for loans up to ₹ 4.5 Cr across 8 major banks.</p>
                <Link href="/loan-eligibility">
                  <Button variant="outline" size="sm" className="w-full text-xs">View Offers</Button>
                </Link>
             </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-8">
           <Tabs defaultValue="shortlisted" className="w-full">
              <TabsList className="bg-transparent border-b rounded-none w-full justify-start gap-8 px-0 mb-8">
                <TabsTrigger value="shortlisted" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none font-bold px-0">Shortlisted</TabsTrigger>
                <TabsTrigger value="recommendations" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none font-bold px-0">AI Picks For You</TabsTrigger>
                <TabsTrigger value="activity" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none font-bold px-0">Recent Activity</TabsTrigger>
              </TabsList>

              <TabsContent value="shortlisted">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map(i => (
                      <Card key={i} className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-all flex h-36">
                         <div className="relative w-36 h-full">
                            <Image src={`https://picsum.photos/seed/dash${i}/400/300`} fill alt="Property" className="object-cover" />
                         </div>
                         <CardContent className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                               <h4 className="font-bold text-sm truncate">Premium 3BHK, Parel</h4>
                               <p className="text-[10px] text-muted-foreground flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> Mumbai South</p>
                               <div className="text-primary font-bold">₹ 5.2 Cr</div>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                               <Badge className="bg-green-100 text-green-700 text-[9px] hover:bg-green-100 uppercase">Available</Badge>
                               <Button variant="ghost" size="icon" className="h-6 w-6"><ChevronRight className="w-4 h-4" /></Button>
                            </div>
                         </CardContent>
                      </Card>
                    ))}
                 </div>
              </TabsContent>

              <TabsContent value="recommendations">
                 <div className="space-y-6">
                   <div className="p-6 bg-gradient-to-r from-primary to-blue-700 rounded-3xl text-white">
                      <div className="flex items-center gap-2 mb-2">
                         <Sparkles className="w-5 h-5" />
                         <h3 className="font-bold">Why these match you?</h3>
                      </div>
                      <p className="text-sm text-white/80">Based on your recent interest in Bandra West and high-floor apartments with sea views.</p>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[1, 2, 3].map(i => (
                        <Card key={i} className="overflow-hidden border-none shadow-md">
                           <div className="relative h-40">
                              <Image src={`https://picsum.photos/seed/rec${i}/400/300`} fill alt="Prop" className="object-cover" />
                              <div className="absolute top-2 right-2">
                                 <Badge className="bg-white/90 backdrop-blur-md text-primary font-bold border-none text-[10px]">98% Match</Badge>
                              </div>
                           </div>
                           <CardContent className="p-4">
                              <h4 className="font-bold text-sm mb-1">Seaside Residences</h4>
                              <div className="text-primary font-bold text-sm mb-3">₹ 8.5 Cr</div>
                              <Button className="w-full text-xs h-8">View Match Details</Button>
                           </CardContent>
                        </Card>
                      ))}
                   </div>
                 </div>
              </TabsContent>

              <TabsContent value="activity">
                 <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                       <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary shrink-0">
                          <TrendingUp className="w-5 h-5" />
                       </div>
                       <div>
                          <p className="text-sm"><span className="font-bold">Price Alert:</span> Oberoi Realty just dropped price by 4% for shortlisted 'Oberoi Sky City'.</p>
                          <span className="text-xs text-muted-foreground">2 hours ago</span>
                       </div>
                    </div>
                    <div className="flex gap-4 items-start">
                       <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                          <Clock className="w-5 h-5" />
                       </div>
                       <div>
                          <p className="text-sm">You scheduled a visit for <span className="font-bold">Lodha Park</span> on Saturday, 11:00 AM.</p>
                          <span className="text-xs text-muted-foreground">Yesterday</span>
                       </div>
                    </div>
                 </div>
              </TabsContent>
           </Tabs>
        </div>
      </div>
    </div>
  );
}
