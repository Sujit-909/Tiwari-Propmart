
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Sparkles, TrendingUp, ShieldCheck, Zap, ArrowRight, Building2, Home } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Powering India's Real Estate with Intelligence</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-headline text-white mb-6 leading-tight max-w-4xl mx-auto">
            Find Your Dream Home with <span className="text-accent">AI Precision</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            PropVerse AI parses your conversational queries and matches you with properties that fit your unique lifestyle.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-2 rounded-2xl shadow-2xl">
              <Tabs defaultValue="buy" className="w-full">
                <TabsList className="bg-transparent border-b rounded-none w-full justify-start gap-8 px-6 pb-2">
                  <TabsTrigger value="buy" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0">Buy</TabsTrigger>
                  <TabsTrigger value="rent" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0">Rent</TabsTrigger>
                  <TabsTrigger value="commercial" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0">Commercial</TabsTrigger>
                  <TabsTrigger value="new-projects" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none text-base px-0">New Projects</TabsTrigger>
                </TabsList>
                <div className="p-4 flex flex-col md:flex-row gap-4 items-center">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input 
                      className="pl-12 h-14 text-lg border-none focus-visible:ring-0 placeholder:text-muted-foreground/60" 
                      placeholder="Try '3BHK near Bandra Kurla Complex under 5Cr with parking'" 
                    />
                  </div>
                  <Button className="h-14 px-10 text-lg rounded-xl font-semibold shadow-lg shadow-primary/20 w-full md:w-auto">
                    AI Search
                  </Button>
                </div>
              </Tabs>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3 text-white/70 text-sm">
              <span>Popular:</span>
              <button className="hover:text-white transition-colors underline decoration-accent/50 underline-offset-4">Bandra West</button>
              <button className="hover:text-white transition-colors underline decoration-accent/50 underline-offset-4">Gachibowli</button>
              <button className="hover:text-white transition-colors underline decoration-accent/50 underline-offset-4">HSR Layout</button>
              <button className="hover:text-white transition-colors underline decoration-accent/50 underline-offset-4">Gurgaon Sec 45</button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">35L+</div>
              <div className="text-sm text-muted-foreground">Active Listings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">850+</div>
              <div className="text-sm text-muted-foreground">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">2.1Cr+</div>
              <div className="text-sm text-muted-foreground">Monthly Visitors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">98%</div>
              <div className="text-sm text-muted-foreground">AI Valuation Accuracy</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured AI Categories */}
      <section className="py-24">
        <div className="container px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Smart Tools for <span className="text-primary">Smarter Moves</span></h2>
              <p className="text-muted-foreground max-w-xl">Everything you need to navigate the Indian real estate market with confidence and data-driven insights.</p>
            </div>
            <Button variant="outline" className="hidden sm:flex items-center gap-2">
              View All Tools <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/ai-valuation" className="group">
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">AI Price Predictor</h3>
                  <p className="text-muted-foreground mb-6">Get real-time market valuations based on 200+ micro-signals including IGRS data and locality trends.</p>
                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all">
                    Evaluate Now <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/legal-check" className="group">
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Legal Health Report</h3>
                  <p className="text-muted-foreground mb-6">Instant due diligence: RERA status, encumbrance checks, and builder litigation history in seconds.</p>
                  <div className="flex items-center gap-2 text-accent font-semibold group-hover:gap-4 transition-all">
                    Run RERA Check <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/lifestyle-quiz" className="group">
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Lifestyle Matcher</h3>
                  <p className="text-muted-foreground mb-6">Find properties scored against your commute tolerance, school priorities, and neighborhood vibe.</p>
                  <div className="flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-4 transition-all">
                    Take the Quiz <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Handpicked <span className="text-primary">Featured Properties</span></h2>
            <p className="text-muted-foreground">Curated by our AI based on trending demand and value for money.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/prop${i}/800/600`} 
                    alt="Property" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint="luxury property"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm">FOR SALE</span>
                    <span className="bg-primary px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm">FEATURED</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-accent text-white px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1 shadow-lg">
                      <Sparkles className="w-4 h-4" /> 94% Match
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Bandra West, Mumbai
                  </div>
                  <h3 className="text-xl font-bold mb-2">Oberoi Enclave Luxury 3BHK</h3>
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> 1850 sq.ft</span>
                    <span className="flex items-center gap-1"><Home className="w-4 h-4" /> 3 BHK</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="text-2xl font-bold text-primary">₹ 4.85 Cr</div>
                    <Button variant="outline" size="sm">Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/search">
              <Button size="lg" className="rounded-full px-12 py-6 text-lg">
                Explore All Listings
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 mt-auto">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold font-headline">
                  PropVerse<span className="text-accent">AI</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                PropVerse AI is India's most advanced real estate ecosystem, leveraging artificial intelligence to simplify the journey of finding and buying property.
              </p>
              <div className="flex gap-4">
                {/* Social icons would go here */}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Platform</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/search" className="hover:text-white transition-colors">Buy Property</Link></li>
                <li><Link href="/search?type=rent" className="hover:text-white transition-colors">Rent Home</Link></li>
                <li><Link href="/new-projects" className="hover:text-white transition-colors">New Projects</Link></li>
                <li><Link href="/commercial" className="hover:text-white transition-colors">Commercial Space</Link></li>
                <li><Link href="/pg" className="hover:text-white transition-colors">PG & Co-living</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">AI Solutions</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/ai-valuation" className="hover:text-white transition-colors">Price Predictor</Link></li>
                <li><Link href="/legal-check" className="hover:text-white transition-colors">Legal Health Report</Link></li>
                <li><Link href="/interior-ai" className="hover:text-white transition-colors">Interior Design AI</Link></li>
                <li><Link href="/loans" className="hover:text-white transition-colors">Smart Loan Matcher</Link></li>
                <li><Link href="/nri" className="hover:text-white transition-colors">NRI Corner</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-4">Get the latest market insights and curated AI picks delivered to your inbox.</p>
              <div className="flex gap-2">
                <Input className="bg-slate-800 border-slate-700 text-white" placeholder="Email Address" />
                <Button className="bg-accent hover:bg-accent/90">Join</Button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
            <p>© 2024 PropVerse AI Technologies Private Limited. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
              <Link href="/sitemap" className="hover:text-white">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
