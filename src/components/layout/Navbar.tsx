"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Map, User, Bell, Menu, PlusCircle, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Check initial scroll position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-bold font-headline ${isScrolled ? 'text-foreground' : 'text-foreground'}`}>
            PropVerse<span className="text-primary">AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/search" className="hover:text-primary transition-colors">Buy</Link>
          <Link href="/search?type=rent" className="hover:text-primary transition-colors">Rent</Link>
          <Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link>
          <Link href="/ai-valuation" className="flex items-center gap-1.5 text-accent font-semibold">
            AI Valuation
          </Link>
          <Link href="/legal-check" className="hover:text-primary transition-colors">Legal Health</Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Bell className="w-5 h-5" />
          </Button>
          <Link href="/post">
            <Button className="hidden sm:flex items-center gap-2 shadow-lg shadow-primary/20">
              <PlusCircle className="w-4 h-4" />
              Post Property
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full">
                <User className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild><Link href="/dashboard">My Dashboard</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/shortlisted">Shortlisted</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/scheduled-visits">Scheduled Visits</Link></DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
