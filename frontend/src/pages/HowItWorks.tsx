import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Scan, ShoppingBag, CheckCircle, ArrowRight, Smartphone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useAR } from "@/contexts/ARContext";
import shoe1 from "@/assets/shoe-1.jpg";
import shoe3 from "@/assets/shoe-3.jpg";
import shoe4 from "@/assets/shoe-4.jpg";

const steps = [
  {
    number: "01",
    icon: Smartphone,
    title: "Browse & Discover",
    description: "Explore our curated collection of premium shoes from India's top brands. Filter by style, price, or category to find what speaks to you.",
    image: shoe1,
    details: [
      "50+ trusted Indian & global brands",
      "Smart filters and AI search",
      "Real customer ratings & reviews",
      "New arrivals every week",
    ],
  },
  {
    number: "02",
    icon: Scan,
    title: "Try On with AR",
    description: "Tap 'Try AR' on any product to see a stunning 3D model of the shoe. Rotate, zoom, and explore every angle — right from your screen.",
    image: shoe3,
    details: [
      "Realistic 3D rendering",
      "Works on any device",
      "Rotate & zoom to see every detail",
      "No app download required",
    ],
  },
  {
    number: "03",
    icon: ShoppingBag,
    title: "Buy with Confidence",
    description: "Love what you see? Add to cart and checkout securely. With 98% size accuracy and free returns, there's nothing to worry about.",
    image: shoe4,
    details: [
      "UPI, Cards & COD accepted",
      "Free delivery across India",
      "Easy 7-day returns",
      "98% size accuracy guarantee",
    ],
  },
];

export default function HowItWorks() {
  const { openAR } = useAR();

  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-foreground text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Simple. Smart. Seamless.
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              How <span className="text-gradient-hero">AR Try-On</span> Works
            </h1>
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-8">
              Three simple steps to find your perfect shoe — powered by augmented reality so you 
              can see before you buy.
            </p>
            <Button variant="hero" size="lg" onClick={() => openAR()}>
              Experience AR Now <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-6xl font-bold text-gradient-hero opacity-60">{step.number}</span>
                    <div className="w-14 h-14 rounded-2xl gradient-hero flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{step.title}</h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{step.description}</p>
                  <ul className="space-y-3">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-3 text-foreground">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="rounded-3xl overflow-hidden shadow-elevated">
                    <img 
                      src={step.image}
                      alt={step.title}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                  {/* Decorative glow */}
                  <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-primary/10 blur-3xl" />
                  <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-accent/10 blur-3xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Find Your Perfect Fit?</h2>
          <p className="text-lg text-white/60 mb-8 max-w-2xl mx-auto">
            Join 20 Lakh+ shoppers who shop smarter with AR try-on. Free delivery and easy returns across India.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <Link to="/products">
                Start Shopping <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" asChild>
              <Link to="/features">Explore Features</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
