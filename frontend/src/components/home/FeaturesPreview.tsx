import { Scan, Brain, Ruler, RotateCcw, Smartphone, ShieldCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const features = [
  {
    icon: Scan,
    title: "AR Virtual Try-On",
    description: "See how any shoe looks in stunning 3D. Rotate, zoom, and examine every angle before you buy.",
    tagline: "See it. Feel it. Believe it.",
    gradient: "gradient-hero",
  },
  {
    icon: Brain,
    title: "AI Recommendations",
    description: "Get personalized suggestions based on your style, preferences, and browsing patterns.",
    tagline: "Your style, understood.",
    gradient: "gradient-accent",
  },
  {
    icon: Ruler,
    title: "98% Size Accuracy",
    description: "Our AI analyzes foot measurements across brands for near-perfect size predictions.",
    tagline: "The perfect fit, every time.",
    gradient: "gradient-hero",
  },
  {
    icon: RotateCcw,
    title: "50% Fewer Returns",
    description: "Shop with confidence. Our AR technology dramatically reduces wrong-size purchases.",
    tagline: "Buy once. Love forever.",
    gradient: "gradient-accent",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    description: "No app download needed. Our AR runs seamlessly on any modern browser.",
    tagline: "Your phone is the fitting room.",
    gradient: "gradient-hero",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Trusted",
    description: "Enterprise-grade security. UPI, cards, and COD with buyer protection on every order.",
    tagline: "Shop without a worry.",
    gradient: "gradient-accent",
  },
];

export function FeaturesPreview() {
  const [sectionRef, isSectionVisible] = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isSectionVisible ? "visible" : ""}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="text-gradient-hero">SoleMate</span>?
          </h2>
          <p className="text-lg text-muted-foreground">
            The smartest way to shop for shoes — powered by AR and AI technology.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 reveal ${isSectionVisible ? "visible" : ""} reveal-delay-${index + 1}`}
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-accent text-xs font-semibold italic mb-3">{feature.tagline}</p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
