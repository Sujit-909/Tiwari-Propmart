
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Sparkles, ShieldCheck, Globe, LayoutGrid, Building2, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    id: "brand",
    label: "PropNavX",
    headline: "Zero Fake Listings. Zero Spam Calls. Full Trust.",
    subtext: "India’s smartest real estate platform with AI matching and verified properties—no upsell, no tricks.",
    primaryCTA: "Explore Properties",
    primaryLink: "/search",
    secondaryCTA: "How It Works",
    secondaryLink: "#",
    trustLine: "Built for transparency. Designed for real decisions.",
    image: "https://picsum.photos/seed/p1x1/1920/1080",
    icon: Sparkles
  },
  {
    id: "buyer",
    label: "For Buyers",
    headline: "Find Real Homes. Not Fake Listings.",
    subtext: "Search verified properties with AI-powered matching, explore in 360°, and book site visits instantly.",
    primaryCTA: "Search Verified Homes",
    primaryLink: "/search",
    secondaryCTA: "Book Site Visit",
    secondaryLink: "/scheduled-visits",
    trustLine: "Every listing is verified. Every interaction is secure.",
    image: "https://picsum.photos/seed/p1x2/1920/1080",
    icon: ShieldCheck
  },
  {
    id: "seller",
    label: "For Sellers",
    headline: "Stop Paying for Fake Leads. Get Real Buyers.",
    subtext: "List your property with verified buyer leads and zero upsell traps—built for real outcomes.",
    primaryCTA: "List Your Property",
    primaryLink: "/post",
    secondaryCTA: "View Pricing",
    secondaryLink: "/services",
    trustLine: "No hidden boosts. No fake leads. Just real results.",
    image: "https://picsum.photos/seed/p1x3/1920/1080",
    icon: Building2
  },
  {
    id: "nri",
    label: "For NRIs",
    headline: "Invest in India. Without Being in India.",
    subtext: "Explore verified properties, track price trends, and manage documents remotely—100% digital and secure.",
    primaryCTA: "Explore Investments",
    primaryLink: "/search",
    secondaryCTA: "Manage Documents",
    secondaryLink: "/legal-check",
    trustLine: "No fake listings. No dependency. Full control.",
    image: "https://picsum.photos/seed/p1x4/1920/1080",
    icon: Globe
  },
  {
    id: "services",
    label: "Services",
    headline: "Everything You Need. Beyond Just Listings.",
    subtext: "From property search to legal verification, home loans, and management—get complete support.",
    primaryCTA: "Explore Services",
    primaryLink: "/services",
    secondaryCTA: "Start Your Journey",
    secondaryLink: "/lifestyle-quiz",
    trustLine: "End-to-end solutions. One trusted platform.",
    image: "https://picsum.photos/seed/p1x5/1920/1080",
    icon: LayoutGrid
  }
];

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 8000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const handleNavClick = (index: number) => {
    api?.scrollTo(index);
  };

  return (
    <div className="relative w-full h-full group bg-slate-900">
      {/* MOBILE NAVIGATION - Top Horizontal Scroll */}
      <div className="lg:hidden absolute top-4 left-0 right-0 z-30 px-4">
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => handleNavClick(i)}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap text-[11px] font-black uppercase tracking-wider transition-all border",
                current === i 
                  ? "bg-primary border-primary text-white shadow-lg" 
                  : "bg-black/40 backdrop-blur-md border-white/10 text-white/70"
              )}
            >
              <slide.icon className="w-3.5 h-3.5" />
              {slide.label}
            </button>
          ))}
        </div>
      </div>

      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full h-full"
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent className="h-full ml-0">
          {SLIDES.map((slide, index) => (
            <CarouselItem key={slide.id} className="relative h-full w-full pl-0">
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  fill
                  alt={slide.headline}
                  priority={index === 0}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              </div>

              <div className="container relative z-10 h-full flex flex-col justify-start pt-32 md:pt-40 px-4 md:px-20 lg:pl-[22rem]">
                <div className="max-w-3xl animate-in fade-in slide-in-from-left-6 duration-1000">
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-black font-headline text-white mb-6 leading-tight tracking-tight drop-shadow-2xl">
                    {slide.headline}
                  </h1>

                  <p className="text-base md:text-lg lg:text-xl text-white/80 mb-8 max-w-2xl font-light leading-relaxed drop-shadow-lg">
                    {slide.subtext}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-8">
                    <Link href={slide.primaryLink}>
                      <Button className="h-12 md:h-14 px-8 text-sm font-black uppercase tracking-widest rounded-xl bg-primary hover:bg-primary/90 shadow-2xl transition-transform hover:scale-[1.02]">
                        {slide.primaryCTA}
                      </Button>
                    </Link>
                    <Link href={slide.secondaryLink}>
                      <Button variant="outline" className="h-12 md:h-14 px-8 text-sm font-black uppercase tracking-widest rounded-xl border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-md">
                        {slide.secondaryCTA}
                      </Button>
                    </Link>
                  </div>

                  <div className="flex items-center gap-2 text-white/60 text-xs font-medium italic border-l-2 border-accent pl-4">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    {slide.trustLine}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* DESKTOP NAVIGATION - Left Side Pillar */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col overflow-hidden bg-black/40 backdrop-blur-2xl rounded-[3rem] border border-white/10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] w-72 p-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => handleNavClick(i)}
            className={cn(
              "group flex items-center gap-5 px-6 py-5 transition-all duration-500 text-left rounded-[2.5rem] mb-1 last:mb-0",
              current === i 
                ? "bg-primary text-white shadow-xl" 
                : "text-white/60 hover:text-white hover:bg-white/5"
            )}
          >
            <div className={cn(
              "w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500 shrink-0",
              current === i ? "bg-white/20 scale-110" : "bg-white/10 group-hover:bg-white/20"
            )}>
              <slide.icon className={cn("w-5 h-5", current === i ? "animate-pulse" : "")} />
            </div>
            <div className="flex flex-col">
              <span className="text-[13px] font-black uppercase tracking-[0.1em] whitespace-nowrap">
                {slide.label}
              </span>
              <span className={cn(
                "text-[9px] font-bold uppercase tracking-tighter opacity-0 transition-all duration-500",
                current === i ? "opacity-60 translate-x-0" : "-translate-x-2"
              )}>
                Active Segment
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5 z-30">
        <div 
          className="h-full bg-primary transition-all duration-300 ease-linear" 
          style={{ width: `${((current + 1) / SLIDES.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
