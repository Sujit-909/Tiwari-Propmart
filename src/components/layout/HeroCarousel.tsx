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
import { Badge } from "@/components/ui/badge";
import { Sparkles, ShieldCheck, ArrowRight, PlayCircle, Globe, LayoutGrid, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const SLIDES = [
  {
    id: "brand",
    headline: "Zero Fake Listings. Zero Spam Calls. Full Trust.",
    subtext: "India’s smartest real estate platform with AI matching, verified properties, and seamless site visits—no upsell, no tricks.",
    primaryCTA: "Explore Properties",
    primaryLink: "/search",
    secondaryCTA: "How It Works",
    secondaryLink: "#",
    trustLine: "Built for transparency. Designed for real decisions.",
    highlights: [],
    image: "https://picsum.photos/seed/p1x1/1920/1080",
    imageHint: "futuristic indian real estate user browsing",
    icon: Sparkles
  },
  {
    id: "buyer",
    headline: "Find Real Homes. Not Fake Listings.",
    subtext: "Search verified properties with AI-powered matching, explore in 360°, and book site visits instantly—no spam calls, no surprises.",
    primaryCTA: "Search Verified Homes",
    primaryLink: "/search",
    secondaryCTA: "Book Site Visit",
    secondaryLink: "/scheduled-visits",
    trustLine: "Every listing is verified. Every interaction is secure.",
    highlights: ["Verified Listings Only", "AI Smart Matching", "360° Virtual Tours"],
    image: "https://picsum.photos/seed/p1x2/1920/1080",
    imageHint: "indian couple apartment",
    icon: ShieldCheck
  },
  {
    id: "seller",
    headline: "Stop Paying for Fake Leads. Get Real Buyers.",
    subtext: "List your property with verified buyer leads, full visibility, and zero upsell traps—built for real outcomes.",
    primaryCTA: "List Your Property",
    primaryLink: "/post",
    secondaryCTA: "View Pricing",
    secondaryLink: "/services",
    trustLine: "No hidden boosts. No fake leads. Just real results.",
    highlights: ["Verified Buyer Leads", "No Fake Enquiries", "Smart Pricing Insights"],
    image: "https://picsum.photos/seed/p1x3/1920/1080",
    imageHint: "indian agent dashboard",
    icon: PlayCircle
  },
  {
    id: "nri",
    headline: "Invest in India. Without Being in India.",
    subtext: "Explore verified properties, track price trends, manage documents, and book site visits remotely—100% digital and secure.",
    primaryCTA: "Explore Investments",
    primaryLink: "/search",
    secondaryCTA: "Manage Documents",
    secondaryLink: "/legal-check",
    trustLine: "No fake listings. No dependency. Full control.",
    highlights: ["Verified Listings", "Document Vault", "Price Prediction"],
    image: "https://picsum.photos/seed/p1x4/1920/1080",
    imageHint: "nri professional browsing",
    icon: Globe
  },
  {
    id: "services",
    headline: "Everything You Need. Beyond Just Listings.",
    subtext: "From property search to legal verification, home loans, moving, and management—get complete support in one platform.",
    primaryCTA: "Explore Services",
    primaryLink: "/services",
    secondaryCTA: "Start Your Journey",
    secondaryLink: "/lifestyle-quiz",
    trustLine: "End-to-end solutions. One trusted platform.",
    highlights: ["Legal Verification", "Home Loans", "Packers & Movers"],
    image: "https://picsum.photos/seed/p1x5/1920/1080",
    imageHint: "home service icons",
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
    <div className="relative w-full h-[95vh] overflow-hidden">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full h-full"
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent className="h-[95vh] ml-0">
          {SLIDES.map((slide, index) => (
            <CarouselItem key={slide.id} className="relative h-full w-full pl-0">
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  fill
                  alt={slide.headline}
                  data-ai-hint={slide.imageHint}
                  priority={index === 0}
                  className="object-cover"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
              </div>

              {/* Content Overlay */}
              <div className="container relative z-10 h-full flex flex-col justify-center px-4 md:px-8">
                <div className="max-w-3xl animate-in fade-in slide-in-from-left-6 duration-1000">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-8">
                    <slide.icon className="w-4 h-4 text-accent" />
                    <span>PropNavX Premium</span>
                  </div>

                  <h1 className="text-5xl md:text-7xl font-black font-headline text-white mb-6 leading-[1.1] tracking-tight">
                    {slide.headline}
                  </h1>

                  <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl font-light leading-relaxed">
                    {slide.subtext}
                  </p>

                  {slide.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-4 mb-10">
                      {slide.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-sm">
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                          <span className="text-xs font-bold text-white uppercase tracking-tighter">{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-5 mb-12">
                    <Link href={slide.primaryLink}>
                      <Button className="h-16 px-10 text-xl font-black rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30 transition-transform hover:scale-[1.02] active:scale-95">
                        {slide.primaryCTA}
                      </Button>
                    </Link>
                    <Link href={slide.secondaryLink}>
                      <Button variant="outline" className="h-16 px-10 text-xl font-black rounded-2xl border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-md">
                        {slide.secondaryCTA}
                      </Button>
                    </Link>
                  </div>

                  <div className="flex items-center gap-2 text-white/50 text-sm font-medium italic border-l-2 border-accent pl-4">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    {slide.trustLine}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-black/20 backdrop-blur-xl p-3 rounded-2xl border border-white/10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => api?.scrollTo(i)}
            className={`transition-all duration-500 rounded-full ${
              current === i ? "w-10 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
