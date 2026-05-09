import { Button } from "@/components/ui/button";
import { Smartphone, CheckCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const benefits = [
  "AR shoe try-on in your pocket",
  "Instant AI size recommendations",
  "UPI, Cards & COD accepted",
  "Exclusive app-only deals & early access",
  "Free and fast delivery across India",
];

export function AppPromotion() {
  const [sectionRef, isSectionVisible] = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-24 gradient-dark text-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`reveal ${isSectionVisible ? "visible" : ""}`}>
            <p className="text-accent text-sm font-semibold italic mb-3">"Your next favorite pair is one tap away."</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Take Smart Shopping{" "}
              <span className="text-gradient-accent">Everywhere</span>
            </h2>
            <p className="text-lg text-background/70 mb-8">
              Download the SoleMate app for the full AR experience on the go — browse, try-on, 
              and buy from anywhere in India.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, i) => (
                <li key={benefit} className={`flex items-center gap-3 reveal ${isSectionVisible ? "visible" : ""} reveal-delay-${i + 1}`}>
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-background/90">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" className="hover:scale-105 transition-transform">
                <Smartphone className="w-5 h-5" />
                Google Play
              </Button>
              <Button variant="glass" size="lg" className="hover:scale-105 transition-transform">
                <Smartphone className="w-5 h-5" />
                App Store
              </Button>
            </div>
          </div>

          {/* Phone mockup */}
          <div className={`relative flex justify-center lg:justify-end reveal ${isSectionVisible ? "visible" : ""} reveal-delay-2`}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-150" />
              
              {/* Phone frame */}
              <div className="relative w-64 h-[500px] bg-foreground rounded-[3rem] p-3 shadow-2xl hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-2xl gradient-hero flex items-center justify-center mb-4">
                    <Smartphone className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <p className="text-foreground font-semibold">SoleMate</p>
                  <p className="text-muted-foreground text-sm">Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
