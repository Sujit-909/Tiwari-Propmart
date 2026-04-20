
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, Menu, PlusCircle, Sparkles, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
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
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "text-2xl font-black font-headline tracking-tighter transition-colors duration-300",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            PropNavX
          </span>
        </Link>

        <div className={cn(
          "hidden lg:flex items-center gap-7 text-[14px] font-black uppercase tracking-widest transition-colors duration-300",
          isScrolled ? "text-slate-600" : "text-white/90"
        )}>
          <Link href="/search?type=buy" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>For Buyers</Link>
          <Link href="/search?type=rent" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>For Tenants</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:opacity-80 transition-opacity outline-none">
              For Sellers <ChevronDown className="w-4 h-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48 p-2 rounded-2xl shadow-2xl border-none">
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold">
                <Link href="/post?as=developer">Developer</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold">
                <Link href="/post?as=agent">Agent</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold">
                <Link href="/post?as=owner">Owner</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/new-projects" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>New Projects</Link>
          <Link href="/agents" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>Experts</Link>
          <Link href="/dashboard" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>Dashboard</Link>
          <Link href="/services" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>Services</Link>
          <Link href="/insights" className={cn("transition-colors", isScrolled ? "hover:text-primary" : "hover:text-white text-white")}>Insights</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/post" className="hidden sm:block">
            <Button className="flex items-center gap-2 shadow-lg shadow-primary/20 rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest">
              <PlusCircle className="w-4 h-4" />
              Post property
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className={cn(
                "rounded-full w-11 h-11 border-2 transition-all",
                isScrolled ? "border-slate-200 text-slate-600" : "border-white/20 text-white hover:bg-white/10"
              )}>
                <User className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 p-2 rounded-2xl shadow-2xl border-none">
              <DropdownMenuLabel className="font-headline font-bold text-lg px-3">My account</DropdownMenuLabel>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer">
                <Link href="/dashboard">User dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer">
                <Link href="/shortlisted">My shortlists</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer">
                <Link href="/scheduled-visits">Scheduled visits</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="text-destructive font-bold rounded-xl h-11 px-3 cursor-pointer">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" size="icon" className={cn(
            "lg:hidden",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
