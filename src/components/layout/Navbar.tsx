
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Map, User, Bell, Menu, PlusCircle, Sparkles, BookOpen, Users, Briefcase, Landmark } from 'lucide-react';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold font-headline text-foreground">
            Navneet<span className="text-primary">Group</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-wider">
          <Link href="/search" className="hover:text-primary transition-colors">Buy/Rent</Link>
          <Link href="/new-projects" className="hover:text-primary transition-colors">Projects</Link>
          <Link href="/agents" className="hover:text-primary transition-colors flex items-center gap-1">
             Experts
          </Link>
          <Link href="/loan-eligibility" className="hover:text-primary transition-colors flex items-center gap-1">
             Loans
          </Link>
          <Link href="/services" className="hover:text-primary transition-colors flex items-center gap-1">
             Services
          </Link>
          <Link href="/insights" className="hover:text-primary transition-colors flex items-center gap-1">
             Insights
          </Link>
          <Link href="/ai-valuation" className="text-primary font-black hover:opacity-80 transition-opacity">
            AI Valuation
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/post" className="hidden sm:block">
            <Button className="flex items-center gap-2 shadow-lg shadow-primary/20 rounded-xl h-11 px-6 font-bold">
              <PlusCircle className="w-4 h-4" />
              Post Property
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full w-11 h-11 border-2">
                <User className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 p-2 rounded-2xl shadow-2xl border-none">
              <DropdownMenuLabel className="font-headline font-bold text-lg px-3">My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3">
                <Link href="/dashboard">User Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3">
                <Link href="/shortlisted">My Shortlists</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3">
                <Link href="/scheduled-visits">Scheduled Visits</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="text-destructive font-bold rounded-xl h-11 px-3">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
