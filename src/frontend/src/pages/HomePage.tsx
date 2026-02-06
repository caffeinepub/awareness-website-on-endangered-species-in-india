import { Link } from '@tanstack/react-router';
import { ArrowRight, Shield, Users, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-india-wildlife.dim_1600x900.png"
            alt="Indian wildlife landscape showcasing diverse fauna and natural habitats"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>
        <div className="relative z-10 container text-center px-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-balance animate-fade-in">
            Protecting India's Endangered Species
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Discover the magnificent wildlife of India and learn how we can work together to ensure their survival for generations to come.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base">
              <Link to="/species">
                Explore Species <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <Link to="/how-to-help">How to Help</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Why Conservation Matters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              India is home to incredible biodiversity, but many species face critical threats. Understanding these challenges is the first step toward making a difference.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Biodiversity Hotspot</CardTitle>
                <CardDescription>
                  India hosts 4 of the world's 36 biodiversity hotspots, containing unique species found nowhere else on Earth.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Community Impact</CardTitle>
                <CardDescription>
                  Wildlife conservation supports local communities through eco-tourism and sustainable livelihoods.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <Leaf className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Ecosystem Balance</CardTitle>
                <CardDescription>
                  Each species plays a vital role in maintaining healthy ecosystems that benefit all life, including humans.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Every Action Counts
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              From learning about endangered species to supporting conservation organizations, there are many ways you can make a positive impact on wildlife protection in India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="default">
                <Link to="/species">Discover Species</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/resources">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
