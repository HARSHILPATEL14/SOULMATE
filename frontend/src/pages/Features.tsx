import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Scan, Brain, Ruler, RotateCcw, Smartphone, ShieldCheck, Sparkles, Zap, Globe, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const mainFeatures = [
  {
    icon: Scan,
    title: "AR Virtual Try-On",
    description: "See exactly how shoes look on your feet in real-time using our advanced augmented reality technology. No app download required—works right in your browser.",
    highlights: ["Real-time rendering", "Browser-based AR", "Multiple angles", "True-to-life colors"],
    gradient: "gradient-hero",
  },
  {
    icon: Brain,
    title: "AI Shoe Recommendations",
    description: "Our machine learning algorithms analyze your preferences, purchase history, and style to suggest shoes you'll love. The more you shop, the smarter it gets.",
    highlights: ["Personalized picks", "Style matching", "Occasion-based", "Learning algorithm"],
    gradient: "gradient-accent",
  },
  {
    icon: Ruler,
    title: "Perfect Size Prediction",
    description: "Upload a photo of your foot or use our AR scanner to get accurate measurements. Our AI cross-references with brand sizing data for 98% accuracy.",
    highlights: ["98% accuracy rate", "Brand-specific sizing", "Width measurement", "Arch analysis"],
    gradient: "gradient-hero",
  },
];

const additionalFeatures = [
  {
    icon: RotateCcw,
    title: "Reduced Returns",
    description: "Buy with confidence. Our technology reduces return rates by up to 50%.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First",
    description: "Optimized for shopping on the go with a seamless mobile experience.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "Enterprise-grade security protects your data and transactions.",
  },
  {
    icon: Sparkles,
    title: "Smart Search",
    description: "Find exactly what you're looking for with AI-powered search.",
  },
  {
    icon: Zap,
    title: "Fast Checkout",
    description: "One-click checkout with saved preferences and payment methods.",
  },
  {
    icon: Globe,
    title: "Global Shipping",
    description: "Shop from anywhere with worldwide delivery options.",
  },
  {
    icon: Heart,
    title: "Wishlist & Alerts",
    description: "Save favorites and get notified when prices drop.",
  },
];

export default function Features() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Cutting-Edge Features for <span className="text-gradient-hero">Smart Shoe Shopping</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover how our AR virtual try-on and AI recommendations are transforming the way millions shop for shoes online.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {mainFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`w-16 h-16 rounded-2xl ${feature.gradient} flex items-center justify-center mb-6`}>
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{feature.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6">{feature.description}</p>
                  <ul className="grid grid-cols-2 gap-3">
                    {feature.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 text-foreground">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${feature.gradient} rounded-3xl p-8 aspect-square flex items-center justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <feature.icon className="w-32 h-32 text-primary-foreground opacity-50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">And So Much More</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every feature is designed to make your shoe shopping experience seamless and enjoyable.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature) => (
              <div key={feature.title} className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all duration-300">
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Experience These Features?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start shopping with AR try-on and AI recommendations today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <Link to="/products">
                Explore Shoes <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/how-it-works">See How It Works</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
