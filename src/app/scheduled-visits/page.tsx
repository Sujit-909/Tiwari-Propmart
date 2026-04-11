
"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

const VISITS = [
  {
    id: 'v1',
    projectName: 'Lodha Park',
    location: 'Worli, Mumbai',
    date: 'Saturday, Oct 12',
    time: '11:00 AM',
    agent: 'Siddharth M.',
    status: 'Confirmed',
    image: 'https://picsum.photos/seed/v1/400/300'
  },
  {
    id: 'v2',
    projectName: 'Oberoi Sky City',
    location: 'Borivali East, Mumbai',
    date: 'Sunday, Oct 13',
    time: '02:30 PM',
    agent: 'Priya S.',
    status: 'Pending',
    image: 'https://picsum.photos/seed/v2/400/300'
  }
];

export default function ScheduledVisitsPage() {
  return (
    <div className="container py-32 px-4 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-3xl font-bold font-headline mb-2">Scheduled <span className="text-primary">Site Visits</span></h1>
        <p className="text-muted-foreground">Manage your upcoming property tours and coordinate with agents.</p>
      </div>

      <div className="space-y-6">
        {VISITS.map((visit) => (
          <Card key={visit.id} className="overflow-hidden border-none shadow-md hover:shadow-lg transition-all">
            <div className="flex flex-col md:flex-row">
              <div className="relative w-full md:w-48 h-48 md:h-auto">
                <Image src={visit.image} fill alt={visit.projectName} className="object-cover" />
              </div>
              <CardContent className="flex-1 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{visit.projectName}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {visit.location}
                    </p>
                  </div>
                  <Badge variant="secondary" className={visit.status === 'Confirmed' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-orange-100 text-orange-700 border-orange-200'}>
                    {visit.status === 'Confirmed' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                    {visit.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{visit.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{visit.time}</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden shrink-0">
                      <Image src="https://picsum.photos/seed/agent/100/100" width={24} height={24} alt="Agent" />
                    </div>
                    <span className="text-sm font-medium truncate">Agent: {visit.agent}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Phone className="w-3.5 h-3.5" /> Call Agent
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <MessageSquare className="w-3.5 h-3.5" /> Chat
                  </Button>
                  <Button variant="ghost" size="sm" className="ml-auto text-destructive hover:bg-destructive/10">Cancel Visit</Button>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
