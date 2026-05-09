import { Layout } from "@/components/layout/Layout";
import { Star, BadgeCheck } from "lucide-react";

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
  {
    name: "Arjun Patel",
    role: "Fitness Trainer, Ahmedabad",
    avatar: "AP",
    content: "I recommend SoleMate to all my clients. The ability to see exactly how training shoes look in 3D before buying is invaluable. Saves time, money, and the hassle of returns.",
    rating: 5,
    verified: true,
  },
  {
    name: "Meera Krishnan",
    role: "Working Mother, Chennai",
    avatar: "MK",
    content: "Buying shoes for my kids used to mean endless store visits. Now I can check sizes at home and see shoes in AR before ordering. Fast delivery and the kids love seeing the 3D models!",
    rating: 5,
    verified: true,
  },
  {
    name: "Deepak Joshi",
    role: "Corporate Lawyer, Pune",
    avatar: "DJ",
    content: "I need professional footwear that looks sharp and fits perfectly. SoleMate's AI understood my style preferences from day one. The formal shoe recommendations are always on point.",
    rating: 5,
    verified: true,
  },
  {
    name: "Riya Bose",
    role: "Dance Teacher, Kolkata",
    avatar: "RB",
    content: "Finding the right dance shoes online was always hit or miss. With SoleMate's AR, I could see exactly how they'd look. The size prediction is spot-on for dance footwear too.",
    rating: 4,
    verified: true,
  },
  {
    name: "Siddharth Rao",
    role: "Trek Leader, Manali",
    avatar: "SR",
    content: "Hiking boots need to fit perfectly or you're in trouble on the trail. I was skeptical about buying online, but SoleMate's 3D preview gave me confidence. My Woodland Trackers fit like custom-made.",
    rating: 5,
    verified: true,
  },
  {
    name: "Anita Desai",
    role: "College Student, Jaipur",
    avatar: "AD",
    content: "On a student budget, I can't afford to buy wrong-size shoes. The AR try-on and price filters help me find affordable styles that actually fit. Campus Flash for ₹2,499 was a steal!",
    rating: 5,
    verified: true,
  },
];

export default function TestimonialsPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-foreground text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Loved by <span className="text-gradient-accent">20 Lakh+</span> Shoppers
            </h1>
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
              Real stories from verified customers across India who found their perfect fit with AR try-on.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-gradient-hero mb-1">4.9/5</p>
              <p className="text-muted-foreground text-sm">Average Rating</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-gradient-hero mb-1">20L+</p>
              <p className="text-muted-foreground text-sm">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-gradient-hero mb-1">5Cr+</p>
              <p className="text-muted-foreground text-sm">Virtual Try-Ons</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-gradient-hero mb-1">98%</p>
              <p className="text-muted-foreground text-sm">Would Recommend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                  {[...Array(5 - testimonial.rating)].map((_, i) => (
                    <Star key={`empty-${i}`} className="w-4 h-4 text-muted" />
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
    </Layout>
  );
}
