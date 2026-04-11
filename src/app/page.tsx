
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Building2, 
  Home, 
  Target, 
  Eye, 
  ShieldAlert, 
  SearchCheck,
  Cpu
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Smart Real Estate. Powered by Navneet Group</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-headline text-white mb-6 leading-tight max-w-5xl mx-auto">
            Find Smarter. <span className="text-accent">Live Better.</span>
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Navneet Group ensures transparency, authenticity, and intelligent property solutions. Powered by AI-driven insights, verified listings, and a legacy of trust.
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
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">35L+</div>
              <div className="text-sm text-muted-foreground">Verified Listings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">850+</div>
              <div className="text-sm text-muted-foreground">Cities Across India</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">2.1Cr+</div>
              <div className="text-sm text-muted-foreground">Trusted Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-headline text-primary mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Transparency Commitment</div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-none shadow-xl bg-primary text-white p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-2">
                  Our Vision 🌟
                </h2>
                <p className="text-xl text-white/80 leading-relaxed">
                  To redefine real estate by creating a transparent, intelligent, and trust-driven ecosystem where every property decision is informed, secure, and seamless.
                </p>
              </div>
            </Card>

            <Card className="border-none shadow-xl bg-white p-10">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-headline mb-6 flex items-center gap-2">
                Our Mission 🎯
              </h2>
              <ul className="space-y-4">
                {[
                  "Eliminate fake listings and build a fully verified property marketplace",
                  "Empower users with AI-driven insights and data-backed decisions",
                  "Simplify the property journey from search to closure",
                  "Connect buyers, sellers, and professionals on a single integrated platform",
                  "Deliver a secure, efficient, and technology-first experience"
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 py-1.5 px-4 bg-primary/5 text-primary border-primary/20">
              Why Choose Us
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4">Our Key <span className="text-primary">Differentiators</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We leverage cutting-edge technology to bring unparalleled value to the Indian real estate market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-2xl transition-all p-8">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Cpu className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">🧠 Intelligence First</h3>
              <p className="text-muted-foreground mb-4">AI-powered property scoring, price trends, and demand insights based on real-time behavior.</p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-primary" /> Smart behavior-based picks</li>
                <li className="flex items-center gap-2"><TrendingUp className="w-3.5 h-3.5 text-primary" /> Predictive price trends</li>
              </ul>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-2xl transition-all p-8">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">🔐 Trust & Transparency</h3>
              <p className="text-muted-foreground mb-4">Verified listings and sellers with advanced document validation and risk scoring.</p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center gap-2"><ShieldAlert className="w-3.5 h-3.5 text-green-600" /> Fraud identification</li>
                <li className="flex items-center gap-2"><SearchCheck className="w-3.5 h-3.5 text-green-600" /> Document validation</li>
              </ul>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-2xl transition-all p-8">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">🔍 Advanced Search</h3>
              <p className="text-muted-foreground mb-4">AI-based natural language and map search with deep filters for precise results.</p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li className="flex items-center gap-2"><Zap className="w-3.5 h-3.5 text-orange-600" /> Conversational queries</li>
                <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-orange-600" /> Map-based discovery</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Handpicked <span className="text-primary">Featured Properties</span></h2>
            <p className="text-muted-foreground">Curated by our AI and verified by Navneet Group for authenticity.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all bg-white">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/prop${i}/800/600`} 
                    alt="Property" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm">FOR SALE</span>
                    <span className="bg-primary px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm">VERIFIED</span>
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
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Premium 3BHK by Navneet Group</h3>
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
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold font-headline">
                  Navneet<span className="text-accent">Group</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                PropVerse AI, a Navneet Group initiative, is India's most advanced real estate ecosystem, leveraging artificial intelligence to deliver transparent and smart property solutions.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Platform</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/search" className="hover:text-white transition-colors">Buy Property</Link></li>
                <li><Link href="/search?type=rent" className="hover:text-white transition-colors">Rent Home</Link></li>
                <li><Link href="/new-projects" className="hover:text-white transition-colors">New Projects</Link></li>
                <li><Link href="/commercial" className="hover:text-white transition-colors">Commercial Space</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">AI Solutions</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/ai-valuation" className="hover:text-white transition-colors">Price Predictor</Link></li>
                <li><Link href="/legal-check" className="hover:text-white transition-colors">Legal Health Report</Link></li>
                <li><Link href="/interior-ai" className="hover:text-white transition-colors">Interior Design AI</Link></li>
                <li><Link href="/lifestyle-quiz" className="hover:text-white transition-colors">Lifestyle Matcher</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-4">Join the legacy of trust. Get curated AI picks and market trends.</p>
              <div className="flex gap-2">
                <Input className="bg-slate-800 border-slate-700 text-white" placeholder="Email Address" />
                <Button className="bg-accent hover:bg-accent/90">Join</Button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
            <p>© 2024 Navneet Group Real Estate. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
