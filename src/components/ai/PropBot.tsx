
"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Sparkles, X, Send, MessageSquare, Bot, User as UserIcon, Calendar, Loader2 } from 'lucide-react';
import { propBotAssistanceAndBooking } from '@/ai/flows/prop-bot-assistance-and-booking';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface Message {
  role: 'bot' | 'user';
  text: string;
}

export default function PropBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hi! I am PropNavX AI, your intelligent real estate assistant. How can I help you find, value, or manage your property today?' }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!query.trim()) return;
    
    const userMsg = query;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    setIsLoading(true);

    try {
      const response = await propBotAssistanceAndBooking({ query: userMsg });
      setMessages(prev => [...prev, { role: 'bot', text: response.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <Card className="w-[380px] h-[550px] flex flex-col shadow-2xl border-primary/20 animate-in slide-in-from-bottom-5 rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-primary text-white p-6 flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-black">PropNavX AI</CardTitle>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">Expert Assistant Active</p>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10 rounded-full">
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden bg-slate-50">
            <ScrollArea className="h-full p-6">
              <div className="space-y-6">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${m.role === 'bot' ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
                        {m.role === 'bot' ? <Bot className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
                      </div>
                      <div className={`p-4 rounded-[1.25rem] text-sm leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'}`}>
                        {m.text}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-100 p-4 rounded-[1.25rem] rounded-tl-none shadow-sm flex items-center gap-3">
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Analyzing Data...</span>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="p-6 border-t gap-3 bg-white">
            <Input 
              placeholder="Ask for valuation, search, or help..." 
              value={query} 
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 h-12 rounded-xl bg-slate-50 border-none shadow-inner"
            />
            <Button size="icon" onClick={handleSend} disabled={isLoading || !query.trim()} className="h-12 w-12 rounded-xl shadow-lg shadow-primary/20">
              <Send className="w-5 h-5" />
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="group relative">
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 pointer-events-none">
            <Badge className="bg-slate-900 text-white border-none py-2 px-4 rounded-xl shadow-2xl whitespace-nowrap text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              AI Help
            </Badge>
          </div>
          <Button 
            size="icon" 
            className="w-16 h-16 rounded-[1.5rem] shadow-2xl animate-bounce hover:animate-none bg-primary hover:bg-primary/90 transition-all hover:scale-110 active:scale-95"
            onClick={() => setIsOpen(true)}
          >
            <MessageSquare className="w-8 h-8 text-white" />
          </Button>
        </div>
      )}
    </div>
  );
}
