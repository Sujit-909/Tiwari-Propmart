
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, Menu, PlusCircle, Sparkles, ChevronDown } from 'lucide-react';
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

        <div className="hidden lg:flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.15em]">
          <Link href="/search?type=buy" className="hover:text-primary transition-colors">For Buyers</Link>
          <Link href="/search?type=rent" className="hover:text-primary transition-colors">For Tenants</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors outline-none">
              For Sellers <ChevronDown className="w-3 h-3" />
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

          <Link href="/new-projects" className="hover:text-primary transition-colors">New Projects</Link>
          <Link href="/agents" className="hover:text-primary transition-colors">Experts</Link>
          <Link href="/loan-assistance" className="hover:text-primary transition-colors">Hotlist</Link>
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="/insights" className="hover:text-primary transition-colors">Insights</Link>
          <Link href="/ai-valuation" className="text-primary font-black hover:opacity-80 transition-opacity border-b-2 border-primary/20">
            AI valuation
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/post" className="hidden sm:block">
            <Button className="flex items-center gap-2 shadow-lg shadow-primary/20 rounded-xl h-11 px-6 font-bold">
              <PlusCircle className="w-4 h-4" />
              Post property
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full w-11 h-11 border-2">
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
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
