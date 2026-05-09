import { Layout } from "@/components/layout/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

const faqCategories = [
  {
    name: "AR & Virtual Try-On",
    faqs: [
      {
        question: "How does the AR virtual shoe try-on work?",
        answer: "Our AR technology uses your smartphone or computer camera to detect your feet in real-time. Simply point your camera at your feet, and you'll see the selected shoes rendered in 3D on your feet. You can walk around, rotate your feet, and view the shoes from different angles—just like trying them on in a store.",
      },
      {
        question: "Do I need to download an app for AR try-on?",
        answer: "No! Our AR virtual try-on works directly in your web browser. There's no need to download any app. Just enable camera access when prompted, and you're ready to try on shoes virtually.",
      },
      {
        question: "Which devices support AR try-on?",
        answer: "Our AR try-on works on most modern smartphones (iPhone 8 and newer, most Android phones from 2019 onwards) and computers with webcams. For the best experience, we recommend using a smartphone in good lighting conditions.",
      },
      {
        question: "How accurate are the colors in AR try-on?",
        answer: "We use high-fidelity 3D models that closely match the actual product colors. However, colors may vary slightly depending on your screen settings and lighting conditions. We recommend trying on shoes in natural light for the most accurate representation.",
      },
    ],
  },
  {
    name: "AI Recommendations & Sizing",
    faqs: [
      {
        question: "How does AI shoe recommendation work?",
        answer: "Our AI analyzes multiple factors including your foot measurements, past purchases, browsing history, style preferences, and intended use (running, formal, casual, etc.). It then matches these with our extensive database of shoes to suggest options that will fit well and match your taste.",
      },
      {
        question: "How accurate is the size prediction?",
        answer: "Our AI-powered size prediction has a 98% accuracy rate. We analyze your foot measurements against brand-specific sizing data from thousands of shoes. We'll also show you a confidence score so you know how certain we are about the fit.",
      },
      {
        question: "How do I measure my feet for size prediction?",
        answer: "You have two options: 1) Use our AR foot scanner—just point your camera at your feet and we'll capture precise measurements, or 2) Follow our simple guide to measure your feet manually and enter the measurements. Both methods work great!",
      },
      {
        question: "Do shoe sizes vary between brands?",
        answer: "Yes, sizing can vary significantly between brands. That's why our AI takes brand-specific sizing into account. A size 10 in one brand might fit differently than in another, and our system accounts for these variations.",
      },
    ],
  },
  {
    name: "Orders & Shipping",
    faqs: [
      {
        question: "What are the shipping options?",
        answer: "We offer standard shipping (5-7 business days), express shipping (2-3 business days), and next-day delivery in select areas. Shipping is free on orders over $100. International shipping is available to most countries.",
      },
      {
        question: "What is your return policy?",
        answer: "We offer free returns within 30 days of delivery. If the shoes don't fit or you're not satisfied, simply initiate a return through your account. We'll provide a prepaid shipping label and process your refund once we receive the items.",
      },
      {
        question: "How can I track my order?",
        answer: "Once your order ships, you'll receive a tracking number via email. You can also track your order in real-time through your SoleMate account under 'My Orders'.",
      },
    ],
  },
  {
    name: "Account & Privacy",
    faqs: [
      {
        question: "Is my foot measurement data secure?",
        answer: "Absolutely. All your data, including foot measurements, is encrypted and stored securely. We never share your personal data with third parties. You can delete your measurement data at any time from your account settings.",
      },
      {
        question: "How do I create an account?",
        answer: "You can create an account by clicking 'Sign Up' and entering your email address. You can also sign up with Google or Apple for faster access. An account is required to save favorites and track orders, but you can browse and use AR try-on without one.",
      },
      {
        question: "Can I delete my account and data?",
        answer: "Yes. You can request account deletion from your account settings. This will permanently delete all your data, including order history, foot measurements, and preferences within 30 days.",
      },
    ],
  },
];

export default function FAQ() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Frequently Asked <span className="text-gradient-hero">Questions</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about AR virtual try-on, AI shoe recommendations, and smart shoe shopping with SoleMate.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {faqCategories.map((category) => (
            <div key={category.name} className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{category.name}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${category.name}-${index}`}
                    className="bg-card rounded-2xl px-6 border-none shadow-soft"
                  >
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our support team is here to help. Reach out and we'll get back to you within 24 hours.
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">
              <MessageCircle className="w-5 h-5" />
              Contact Support
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
