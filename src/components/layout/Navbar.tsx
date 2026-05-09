
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { User, Menu, PlusCircle, Sparkles, ChevronDown, LayoutGrid, UserCircle, Briefcase, Building2 } from 'lucide-react';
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
  const pathname = usePathname();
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

  // Logic to determine if navbar should be transparent or solid
  const isHome = pathname === '/';
  const showSolid = isScrolled || !isHome;

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      showSolid ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
    )}>
      <div className="container max-w-[1400px] mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20"><Sparkles className="text-white w-6 h-6" /></div>
          <span className={cn(
            "text-2xl font-black font-headline tracking-tighter transition-colors duration-300",
            showSolid ? "text-slate-900" : "text-white"
          )}>
            PropNavX
          </span>
        </Link>

        {/* Navigation Menu */}
        <div className={cn(
          "hidden lg:flex items-center gap-7 text-[13px] font-bold tracking-tight transition-colors duration-300",
          showSolid ? "text-slate-900" : "text-white"
        )}>
          <Link href="/search?type=buy" className="hover:opacity-70 transition-opacity">For Buyers</Link>
          <Link href="/rental-search" className="hover:opacity-70 transition-opacity">For Tenants</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:opacity-70 transition-opacity outline-none text-[13px] font-bold">
              Seller Dashboard <ChevronDown className="w-3 h-3 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 p-2 rounded-2xl shadow-2xl border-none">
              <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 mb-1">Select Workflow</DropdownMenuLabel>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold gap-3">
                <Link href="/dashboard/seller/owner">
                  <UserCircle className="w-4 h-4 text-primary" /> Owner Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold gap-3">
                <Link href="/dashboard/seller/agent">
                  <Briefcase className="w-4 h-4 text-primary" /> Agent Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold gap-3">
                <Link href="/dashboard/seller/developer">
                  <Building2 className="w-4 h-4 text-primary" /> Developer Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem asChild className="rounded-xl h-11 px-3 cursor-pointer font-bold gap-3 bg-primary/5 text-primary">
                <Link href="/post">
                  <PlusCircle className="w-4 h-4" /> Post New Property
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/new-projects" className={cn(
            "hover:opacity-70 transition-opacity px-4 py-1.5 rounded-lg",
            pathname.startsWith('/new-projects') ? (showSolid ? "bg-primary text-white shadow-lg" : "bg-white/20 text-white") : ""
          )}>New Projects</Link>
          <Link href="/agents" className="hover:opacity-70 transition-opacity">Experts</Link>
          <Link href="/dashboard" className="hover:opacity-70 transition-opacity">Dashboard</Link>
          <Link href="/services" className="hover:opacity-70 transition-opacity">Services</Link>
          <Link href="/insights" className="hover:opacity-70 transition-opacity">Insights</Link>
        </div>

        <div className="flex items-center gap-3 ml-10">
          <Link href="/post" className="hidden sm:block">
            <Button className="flex items-center gap-2 shadow-lg shadow-primary/20 rounded-xl h-11 px-6 font-black uppercase text-[10px] tracking-widest">
              <PlusCircle className="w-3 h-3" />
              Post property
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className={cn(
                "rounded-full w-11 h-11 border-2 transition-all",
                showSolid ? "border-slate-200 text-slate-900" : "border-white/20 text-white hover:bg-white/10"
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
            showSolid ? "text-slate-900" : "text-white"
          )}>
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
