import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Scan, Brain, Footprints, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useAR } from "@/contexts/ARContext";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function HeroSection() {
  const { openAR } = useAR();
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-foreground">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-black/50" />

      {/* Hero image (right side, faded) */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-3/5">
        <img
          src="/images.jpg"
          alt="Premium footwear collection"
          className="w-full h-full object-cover opacity-40 lg:opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-accent/6 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl animate-slide-up">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/80 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            AR-Powered Shopping Experience
          </div>

          {/* Headline — Apple-style large typography */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6">
            Step Into
            <br />
            <span className="text-gradient-hero">The Future.</span>
          </h1>

          {/* Sensory marketing tagline */}
          <p className="text-base sm:text-lg text-accent font-medium italic mb-4">
            "Feel the comfort. See the style. Own the moment."
          </p>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
            Try before you buy with augmented reality. See every shoe on your feet
            in real-time — no guessing, no returns, just the perfect fit.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <Button
              variant="hero"
              size="lg"
              className="text-base px-8 py-6 rounded-2xl hover:scale-105 transition-transform"
              onClick={() => openAR()}
            >
              Try AR Now
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 py-6 rounded-2xl border-white/20 text-white hover:bg-white/10 hover:scale-105 transition-transform"
              onClick={() => setShowHowItWorks(true)}
            >
              <Play className="w-5 h-5" />
              See How It Works
            </Button>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-12">
            <div>
              <p className="text-4xl font-bold text-white">98%</p>
              <p className="text-sm text-white/40 mt-1">Size Accuracy</p>
            </div>
            <div className="w-px bg-white/10 hidden sm:block" />
            <div>
              <p className="text-4xl font-bold text-white">20L+</p>
              <p className="text-sm text-white/40 mt-1">Happy Customers</p>
            </div>
            <div className="w-px bg-white/10 hidden sm:block" />
            <div>
              <p className="text-4xl font-bold text-white">50%</p>
              <p className="text-sm text-white/40 mt-1">Fewer Returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating feature badges */}
      <div className="hidden lg:block absolute right-12 top-1/3 animate-float">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 shadow-2xl border border-white/10 hover:scale-105 transition-transform cursor-default">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl gradient-hero flex items-center justify-center">
              <Scan className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">AR Try-On</p>
              <p className="text-xs text-white/50">Live on your feet</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute right-32 bottom-1/4 animate-float" style={{ animationDelay: "1.5s" }}>
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 shadow-2xl border border-white/10 hover:scale-105 transition-transform cursor-default">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl gradient-accent flex items-center justify-center">
              <Brain className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">AI Sizing</p>
              <p className="text-xs text-white/50">Perfect match</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse-slow">
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1">
          <div className="w-1 h-2 rounded-full bg-white/40 animate-float" style={{ animationDuration: "1.5s" }} />
        </div>
      </div>

      {/* How It Works Preview Modal (shows dummy picture, not redirect) */}
      {showHowItWorks && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowHowItWorks(false)} />
          <div className="relative max-w-2xl w-full mx-4 bg-card rounded-3xl overflow-hidden shadow-2xl animate-scale-in">
            <button
              onClick={() => setShowHowItWorks(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Preview image */}
            <div className="aspect-video bg-foreground flex items-center justify-center relative overflow-hidden">
              <img src="/images/hero-shoe.jpg" alt="How AR Try-On Works" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="w-20 h-20 rounded-full gradient-hero flex items-center justify-center mb-4">
                  <Footprints className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">How AR Try-On Works</h3>
                <p className="text-white/60 text-sm">Browse → Try AR → Buy with Confidence</p>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { step: "01", title: "Browse", desc: "Find your style" },
                  { step: "02", title: "Try AR", desc: "See it in 3D" },
                  { step: "03", title: "Buy", desc: "Free delivery" },
                ].map((s) => (
                  <div key={s.step} className="text-center">
                    <span className="text-2xl font-bold text-gradient-hero">{s.step}</span>
                    <p className="font-semibold text-foreground text-sm mt-1">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="hero" className="flex-1" asChild>
                  <Link to="/how-it-works" onClick={() => setShowHowItWorks(false)}>
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => { setShowHowItWorks(false); openAR(); }}>
                  Try AR Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
