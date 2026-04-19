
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
import { Sparkles, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const AUTOPLAY_DELAY = 8000;

const SLIDES = [
  {
    id: "brand",
    headline: "Zero Fake Listings. Zero Spam Calls. Full Trust.",
    subtext: "India’s smartest real estate platform with AI matching and verified properties—no upsell, no tricks.",
    primaryCTA: "Explore Properties",
    primaryLink: "/search",
    secondaryCTA: "How It Works",
    secondaryLink: "#",
    trustLine: "Built for transparency. Designed for real decisions.",
    image: "https://picsum.photos/seed/p1x1/1920/1080"
  },
  {
    id: "buyer",
    headline: "Find Real Homes. Not Fake Listings.",
    subtext: "Search verified properties with AI-powered matching, explore in 360°, and book site visits instantly.",
    primaryCTA: "Search Verified Homes",
    primaryLink: "/search",
    secondaryCTA: "Book Site Visit",
    secondaryLink: "/scheduled-visits",
    trustLine: "Every listing is verified. Every interaction is secure.",
    image: "https://picsum.photos/seed/p1x2/1920/1080"
  },
  {
    id: "seller",
    headline: "Stop Paying for Fake Leads. Get Real Buyers.",
    subtext: "List your property with verified buyer leads and zero upsell traps—built for real outcomes.",
    primaryCTA: "List Your Property",
    primaryLink: "/post",
    secondaryCTA: "View Pricing",
    secondaryLink: "/services",
    trustLine: "No hidden boosts. No fake leads. Just real results.",
    image: "https://picsum.photos/seed/p1x3/1920/1080"
  },
  {
    id: "nri",
    headline: "Invest in India. Without Being in India.",
    subtext: "Explore verified properties, track price trends, and manage documents remotely—100% digital and secure.",
    primaryCTA: "Explore Investments",
    primaryLink: "/search",
    secondaryCTA: "Manage Documents",
    secondaryLink: "/legal-check",
    trustLine: "No fake listings. No dependency. Full control.",
    image: "https://picsum.photos/seed/p1x4/1920/1080"
  },
  {
    id: "services",
    headline: "Everything You Need. Beyond Just Listings.",
    subtext: "From property search to legal verification, home loans, and management—get complete support.",
    primaryCTA: "Explore Services",
    primaryLink: "/services",
    secondaryCTA: "Start Your Journey",
    secondaryLink: "/lifestyle-quiz",
    trustLine: "End-to-end solutions. One trusted platform.",
    image: "https://picsum.photos/seed/p1x5/1920/1080"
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

              <div className="container relative z-10 h-full flex flex-col justify-start pt-32 md:pt-48 px-4 md:px-20">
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

      {/* MINIMALIST PROGRESS INDICATORS - Bottom Row */}
      <div className="absolute bottom-8 left-0 right-0 z-30 container px-4 md:px-20">
        <div className="flex gap-3 max-w-xl">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => handleNavClick(i)}
              className="group relative h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden transition-all hover:h-2"
              aria-label={`Go to slide ${i + 1}`}
            >
              {/* Progress Background */}
              <div 
                className={cn(
                  "absolute inset-0 bg-primary/40 transition-opacity duration-300",
                  current === i ? "opacity-100" : "opacity-0"
                )} 
              />
              {/* Animated Timer Fill */}
              {current === i && (
                <div 
                  className="absolute inset-y-0 left-0 bg-primary animate-progress-timer"
                  style={{ animationDuration: `${AUTOPLAY_DELAY}ms` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes progress-timer {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress-timer {
          animation-name: progress-timer;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
}
