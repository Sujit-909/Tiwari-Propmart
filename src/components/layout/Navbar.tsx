
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Menu, 
  PlusCircle, 
  Sparkles, 
  ChevronDown, 
  LayoutGrid, 
  UserCircle, 
  Briefcase, 
  Building2, 
  Smartphone, 
  Search, 
  Users, 
  Landmark, 
  TrendingUp, 
  HelpCircle, 
  Calculator, 
  X 
} from 'lucide-react';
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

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

        {/* Desktop Navigation */}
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

        <div className="flex items-center gap-3">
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

          {/* Mobile Menu Trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn(
                "lg:hidden rounded-full w-11 h-11",
                showSolid ? "text-slate-900" : "text-white hover:bg-white/10"
              )}>
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md p-0 border-none shadow-3xl bg-white flex flex-col">
              <div className="bg-slate-900 p-8 text-white relative shrink-0">
                <SheetHeader className="text-left">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                      <Sparkles className="text-white w-6 h-6" />
                    </div>
                    <SheetTitle className="text-white text-2xl font-black tracking-tighter">PropNavX</SheetTitle>
                  </div>
                </SheetHeader>
              </div>
              
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-8 pb-10">
                  {/* Main Navigation */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-2">Main Navigation</p>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { label: 'For Buyers', link: '/search?type=buy', icon: Search, color: 'bg-blue-50 text-blue-600' },
                        { label: 'For Tenants', link: '/rental-search', icon: Smartphone, color: 'bg-emerald-50 text-emerald-700' },
                        { label: 'New Projects', link: '/new-projects', icon: Building2, color: 'bg-orange-50 text-orange-600' },
                        { label: 'Verified Experts', link: '/agents', icon: Users, color: 'bg-purple-50 text-purple-600' }
                      ].map((item) => (
                        <Link key={item.label} href={item.link} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 group">
                          <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-active:scale-90", item.color)}>
                            <item.icon className="w-5 h-5" />
                          </div>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Seller Workflows */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-2">Seller Ecosystem</p>
                    <div className="grid grid-cols-1 gap-2">
                      <Link href="/dashboard/seller/owner" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 group">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center transition-transform group-active:scale-90"><UserCircle className="w-5 h-5" /></div>
                        Owner Dashboard
                      </Link>
                      <Link href="/dashboard/seller/agent" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 group">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center transition-transform group-active:scale-90"><Briefcase className="w-5 h-5" /></div>
                        Agent Dashboard
                      </Link>
                      <Link href="/dashboard/seller/developer" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 group">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center transition-transform group-active:scale-90"><Building2 className="w-5 h-5" /></div>
                        Developer Dashboard
                      </Link>
                      <Link href="/post" className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 text-primary transition-all font-bold group">
                        <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 transition-transform group-active:scale-90"><PlusCircle className="w-5 h-5" /></div>
                        Post Property (Free)
                      </Link>
                    </div>
                  </div>

                  {/* Ecosystem Tools */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-2">Intelligence & Tools</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Services', link: '/services', icon: Landmark, color: 'bg-blue-50 text-blue-600' },
                        { label: 'Insights', link: '/insights', icon: TrendingUp, color: 'bg-orange-50 text-orange-600' },
                        { label: 'Valuation', link: '/ai-valuation', icon: Calculator, color: 'bg-green-50 text-green-600' },
                        { label: 'Support', link: '/grievance', icon: HelpCircle, color: 'bg-red-50 text-red-600' }
                      ].map((item) => (
                        <Link key={item.label} href={item.link} className="flex flex-col items-center justify-center p-5 rounded-2xl border bg-white hover:bg-slate-50 transition-all text-center gap-2 group">
                          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-active:scale-90", item.color)}>
                            <item.icon className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-tight">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>

              <div className="p-8 bg-slate-50 border-t shrink-0 flex items-center justify-between">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">© 2024 PropNavX AI</p>
                <div className="flex gap-4">
                  <Badge variant="outline" className="border-slate-200 text-slate-400 text-[8px] font-black uppercase">v2.1 Stable</Badge>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
