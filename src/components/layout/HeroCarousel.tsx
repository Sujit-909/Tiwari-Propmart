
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
import { Sparkles, ShieldCheck, Globe, LayoutGrid, Building2, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const AUTOPLAY_DELAY = 8000;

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
    icon: Shield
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
    Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: true })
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
      {/* MOBILE NAVIGATION - Top Horizontal Scroll with Timer Dots */}
      <div className="lg:hidden absolute top-4 left-0 right-0 z-30 px-4">
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => handleNavClick(i)}
              className={cn(
                "flex items-center gap-3 px-5 py-2.5 rounded-full whitespace-nowrap text-[11px] font-black uppercase tracking-wider transition-all border",
                current === i 
                  ? "bg-primary border-primary text-white shadow-lg" 
                  : "bg-black/60 backdrop-blur-md border-white/10 text-white/70"
              )}
            >
              <div className="relative w-4 h-4 shrink-0">
                <svg className="w-4 h-4 rotate-[-90deg]">
                  <circle
                    cx="8"
                    cy="8"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="transparent"
                    className="opacity-20"
                  />
                  {current === i && (
                    <circle
                      cx="8"
                      cy="8"
                      r="7"
                      stroke="white"
                      strokeWidth="2"
                      fill="transparent"
                      strokeDasharray="44"
                      strokeDashoffset="44"
                      className="animate-timer-fill"
                    />
                  )}
                </svg>
              </div>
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

              <div className="container relative z-10 h-full flex flex-col justify-start pt-32 md:pt-48 px-4 md:px-20 lg:pl-[24rem]">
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

      {/* DESKTOP NAVIGATION - Left Side Pillar with Scroll Timer Dots */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col bg-black/50 backdrop-blur-2xl rounded-[3.5rem] border border-white/10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] w-80 p-3">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => handleNavClick(i)}
            className={cn(
              "group flex items-center gap-5 px-6 py-5 transition-all duration-500 text-left rounded-[3rem] mb-1 last:mb-0",
              current === i 
                ? "bg-primary text-white shadow-2xl" 
                : "text-white/60 hover:text-white hover:bg-white/5"
            )}
          >
            {/* Scroll Timer Dot Design */}
            <div className="relative w-12 h-12 shrink-0">
              {/* SVG Timer Ring */}
              <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                <circle
                  cx="24"
                  cy="24"
                  r="22"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="transparent"
                  className="opacity-10"
                />
                {current === i && (
                  <circle
                    cx="24"
                    cy="24"
                    r="22"
                    stroke="white"
                    strokeWidth="3"
                    fill="transparent"
                    strokeDasharray="138"
                    strokeDashoffset="138"
                    className="animate-timer-fill"
                  />
                )}
              </svg>
              {/* Centered Icon */}
              <div className={cn(
                "absolute inset-0 flex items-center justify-center transition-all duration-500",
                current === i ? "scale-110" : "opacity-80"
              )}>
                <slide.icon className="w-5 h-5" />
              </div>
            </div>

            <div className="flex flex-col overflow-hidden">
              <span className="text-[13px] font-black uppercase tracking-[0.1em] truncate">
                {slide.label}
              </span>
              <span className={cn(
                "text-[9px] font-bold uppercase tracking-tighter opacity-0 transition-all duration-500",
                current === i ? "opacity-60 translate-x-0" : "-translate-x-2"
              )}>
                Active Journey
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Styles for the timer fill animation */}
      <style jsx global>{`
        @keyframes timer-fill {
          from { stroke-dashoffset: 138; }
          to { stroke-dashoffset: 0; }
        }
        .animate-timer-fill {
          animation: timer-fill ${AUTOPLAY_DELAY}ms linear forwards;
        }
        @keyframes timer-fill-sm {
          from { stroke-dashoffset: 44; }
          to { stroke-dashoffset: 0; }
        }
        .lg\\:hidden .animate-timer-fill {
          animation: timer-fill-sm ${AUTOPLAY_DELAY}ms linear forwards;
        }
      `}</style>
    </div>
  );
}
