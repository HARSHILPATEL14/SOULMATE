import { Star, BadgeCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const testimonials = [
  {
    name: "Aanya Sharma",
    role: "Fashion Stylist, Mumbai",
    avatar: "AS",
    content: "SoleMate's AR try-on feature completely changed how I shop for shoes online. I styled 3 wedding collections using only virtual try-ons — every pair fit perfectly. No returns, no hassle.",
    rating: 5,
    verified: true,
  },
  {
    name: "Rohit Malhotra",
    role: "Marathon Runner, Delhi",
    avatar: "RM",
    content: "As a competitive runner, getting the right shoe is everything. The 3D preview let me examine the sole, cushioning angle, and fit before buying. My Ultraboost arrived and it was exactly what I saw on screen.",
    rating: 5,
    verified: true,
  },
  {
    name: "Kavya Nair",
    role: "Product Manager, Bengaluru",
    avatar: "KN",
    content: "I was skeptical about buying formal shoes online — but the AR preview was so realistic I could see the leather texture and stitching details. Ordered Bata Heritage loafers and they're flawless.",
    rating: 5,
    verified: true,
  },
];

export function Testimonials() {
  const [sectionRef, isSectionVisible] = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isSectionVisible ? "visible" : ""}`}>
          <p className="text-accent text-sm font-semibold italic mb-3">"Walk a mile in confidence."</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trusted by <span className="text-gradient-accent">20 Lakh+</span> Shoppers
          </h2>
          <p className="text-lg text-muted-foreground">
            Real reviews from verified customers across India who found their perfect fit.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 reveal ${isSectionVisible ? "visible" : ""} reveal-delay-${index + 1}`}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed text-sm">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                    {testimonial.verified && (
                      <BadgeCheck className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
