import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function CTASection() {
  const [sectionRef, isSectionVisible] = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`max-w-4xl mx-auto text-center reveal ${isSectionVisible ? "visible" : ""}`}>
          <p className="text-accent text-sm font-semibold italic mb-4">"Every step tells a story. Make yours unforgettable."</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to Experience the Future of{" "}
            <span className="text-gradient-hero">Shoe Shopping</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join 20 Lakh+ happy shoppers who found their perfect fit with AR virtual try-on. 
            Free delivery and easy returns across India.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" className="hover:scale-105 transition-transform" asChild>
              <Link to="/products">
                Start Shopping
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="hover:scale-105 transition-transform" asChild>
              <Link to="/features">
                Explore Features
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
