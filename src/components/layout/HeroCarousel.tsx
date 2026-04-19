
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
import { Sparkles, ShieldCheck, PlayCircle, Globe, LayoutGrid } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
    image: "https://picsum.photos/seed/p1x1/1920/1080",
    icon: Sparkles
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
    image: "https://picsum.photos/seed/p1x2/1920/1080",
    icon: ShieldCheck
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
    image: "https://picsum.photos/seed/p1x3/1920/1080",
    icon: PlayCircle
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
    image: "https://picsum.photos/seed/p1x4/1920/1080",
    icon: Globe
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

  return (
    <div className="relative w-full h-full group">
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
                {/* Advanced Gradient Overlay: Left-aligned and Bottom-heavy for search contrast */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              </div>

              <div className="container relative z-10 h-full flex flex-col justify-start pt-24 md:pt-32 px-4 md:px-8">
                <div className="max-w-3xl animate-in fade-in slide-in-from-left-6 duration-1000">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest mb-6">
                    <slide.icon className="w-3.5 h-3.5 text-accent" />
                    <span>PropNavX Premium Experience</span>
                  </div>

                  <h1 className="text-4xl md:text-6xl font-black font-headline text-white mb-4 leading-tight tracking-tight drop-shadow-2xl">
                    {slide.headline}
                  </h1>

                  <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl font-light leading-relaxed drop-shadow-lg">
                    {slide.subtext}
                  </p>

                  <div className="flex gap-4 mb-8">
                    <Link href={slide.primaryLink}>
                      <Button className="h-14 px-8 text-sm font-black uppercase tracking-widest rounded-xl bg-primary hover:bg-primary/90 shadow-2xl transition-transform hover:scale-[1.02]">
                        {slide.primaryCTA}
                      </Button>
                    </Link>
                    <Link href={slide.secondaryLink}>
                      <Button variant="outline" className="h-14 px-8 text-sm font-black uppercase tracking-widest rounded-xl border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-md">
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

      {/* Navigation Indicators */}
      <div className="absolute top-1/2 right-12 -translate-y-1/2 z-30 flex flex-col items-center gap-3 bg-black/20 backdrop-blur-xl p-3 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => api?.scrollTo(i)}
            className={`transition-all duration-500 rounded-full ${
              current === i ? "h-8 w-1.5 bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" : "h-1.5 w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
