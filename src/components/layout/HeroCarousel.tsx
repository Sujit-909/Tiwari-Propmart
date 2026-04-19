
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
import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const AUTOPLAY_DELAY = 6000;

const SLIDES = [
  {
    id: "brand",
    headline: "Zero Fake Listings. Zero Spam Calls. Full Trust.",
    subtext: "India’s smartest real estate platform with AI matching and verified properties.",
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
    subtext: "Search verified properties with AI-powered matching and book site visits instantly.",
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
    subtext: "List your property with verified buyer leads and zero upsell traps.",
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
    subtext: "Explore verified properties and manage documents remotely—100% digital.",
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
    subtext: "From property search to legal verification, home loans, and management.",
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
    <div className="relative w-full h-full group bg-background">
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
                {/* Refined subtle top-down overlay for legibility without bottom shadow */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent" />
              </div>

              <div className="container relative z-10 h-full flex flex-col justify-start pt-20 md:pt-24 px-4 md:px-20">
                <div className="max-w-2xl animate-in fade-in slide-in-from-left-4 duration-1000">
                  <h1 className="text-xl md:text-3xl lg:text-4xl font-black font-headline text-white mb-2 leading-[1.1] tracking-tight">
                    {slide.headline}
                  </h1>

                  <p className="text-xs md:text-sm lg:text-base text-white/90 mb-6 max-w-lg font-light leading-relaxed">
                    {slide.subtext}
                  </p>

                  {/* Minimalist Dot Navigation - Integrated near text */}
                  <div className="flex gap-2 mb-6 pointer-events-auto">
                    {SLIDES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => handleNavClick(i)}
                        className={cn(
                          "transition-all duration-500 rounded-full",
                          current === i 
                            ? "w-6 h-1.5 bg-primary" 
                            : "w-1.5 h-1.5 bg-white/40 hover:bg-white/60"
                        )}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4 pointer-events-auto">
                    <Link href={slide.primaryLink}>
                      <Button className="h-10 px-5 text-[10px] font-black uppercase tracking-widest rounded-lg bg-primary border-none text-white shadow-xl">
                        {slide.primaryCTA}
                      </Button>
                    </Link>
                    <Link href={slide.secondaryLink}>
                      <Button variant="outline" className="h-10 px-5 text-[10px] font-black uppercase tracking-widest rounded-lg border-2 border-primary/30 text-white bg-primary/20 backdrop-blur-md">
                        {slide.secondaryCTA}
                      </Button>
                    </Link>
                  </div>

                  <div className="flex items-center gap-2 text-white/70 text-[10px] font-bold italic border-l-2 border-accent pl-3 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                    {slide.trustLine}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
