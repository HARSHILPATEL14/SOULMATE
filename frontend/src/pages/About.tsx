import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Target, Users, Award, Lightbulb, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Happy Customers", value: "20L+" },
  { label: "Shoes Tried via AR", value: "5Cr+" },
  { label: "Indian Brands", value: "50+" },
  { label: "Size Accuracy", value: "98%" },
];

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We build cutting-edge AR and AI technology to revolutionize how India shops for footwear.",
  },
  {
    icon: Users,
    title: "Customer Obsessed",
    description: "Every feature starts with understanding what Indian shoppers need — from size accuracy to seamless delivery.",
  },
  {
    icon: Award,
    title: "Quality Matters",
    description: "We partner with trusted Indian and global brands to ensure authentic, high-quality footwear.",
  },
  {
    icon: Lightbulb,
    title: "Sustainable Shopping",
    description: "By reducing returns through AR try-on, we're lowering the environmental footprint of online shopping in India.",
  },
];

const team = [
  { name: "Patel Harshil", role: "CEO & Co-Founder", avatar: "PH" },
  { name: "Patel Vishwa", role: "CTO & Co-Founder", avatar: "PV" },
  { name: "Patel Henish", role: "Head of AI & ML", avatar: "PH" },
  { name: "Patadiya Smit", role: "Head of Design", avatar: "PS" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-foreground text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Revolutionizing How India <span className="text-gradient-hero">Shops for Shoes</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
              We're on a mission to make online shoe shopping as confident as trying shoes in-store —
              using cutting-edge AR and AI technology, built right here in India.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl sm:text-5xl font-bold text-gradient-hero mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SoleMate was born in 2022 in Bengaluru, from a frustration every Indian online shopper knows — buying shoes without trying them on. Returns are costly, time-consuming, and wasteful.
                </p>
                <p>
                  Our founders — a team of IIT graduates, AI researchers, and fashion-tech enthusiasts — set out to solve this problem for the Indian market. Using augmented reality for virtual try-on and artificial intelligence for size prediction, we created a platform that brings the fitting room to your living room.
                </p>
                <p>
                  Today, SoleMate is trusted by over 20 Lakh shoppers across India — from metro cities to tier-2 towns — who want the confidence of trying shoes before buying, without stepping into a store.
                </p>
              </div>
            </div>
            <div className="bg-card rounded-3xl p-8 shadow-elevated">
              <div className="aspect-video rounded-2xl gradient-hero flex items-center justify-center">
                <div className="text-center text-primary-foreground">
                  <p className="text-6xl font-bold mb-2">2022</p>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <p className="text-xl">Founded in Bengaluru, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at SoleMate.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center group">
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet the Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate team behind SoleMate's innovation, based in Bengaluru.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="w-24 h-24 rounded-full gradient-hero flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary-foreground group-hover:scale-105 transition-transform duration-300">
                  {member.avatar}
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Join the Revolution</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the future of shoe shopping — built in India, for India.
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/products">
              Start Shopping <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
