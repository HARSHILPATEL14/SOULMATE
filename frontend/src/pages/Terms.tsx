import { Layout } from "@/components/layout/Layout";

export default function Terms() {
  return (
    <Layout>
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-center">
              Terms & Conditions
            </h1>
            <p className="text-muted-foreground text-center mb-4">
              Last updated: January 22, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8 text-foreground">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using SoleMate's website, mobile application, AR virtual try-on, and AI shoe recommendation services (collectively, the "Services"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our Services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Use of Services</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You agree to use our Services only for lawful purposes and in accordance with these Terms. You agree not to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Use the Services in any way that violates applicable laws or regulations</li>
                  <li>Attempt to gain unauthorized access to our systems or user accounts</li>
                  <li>Interfere with or disrupt the integrity or performance of the Services</li>
                  <li>Use automated systems to access the Services without our permission</li>
                  <li>Resell or redistribute the Services without authorization</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Account Registration</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To access certain features, you may need to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You must provide accurate and complete information when creating an account.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. AR Virtual Try-On & AI Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our AR virtual try-on and AI size prediction services are provided for informational purposes to assist your purchasing decisions. While we strive for accuracy, these technologies may not be 100% accurate. We recommend reviewing our return policy if a product doesn't meet your expectations.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Orders and Payments</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All orders are subject to availability and confirmation. Prices are subject to change without notice. We reserve the right to refuse or cancel any order for any reason. Payment must be made at the time of order placement.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Shipping and Returns</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We offer free returns within 30 days of delivery for unworn items in original packaging. Shipping times and costs vary by location. For international orders, customers are responsible for any customs duties or import taxes.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on SoleMate, including text, graphics, logos, images, and software, is the property of SoleMate or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To the maximum extent permitted by law, SoleMate shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Services. Our total liability shall not exceed the amount you paid for the products or services in question.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of the Services after changes constitutes acceptance of the modified Terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms, please contact us at legal@solemate.com or write to us at 123 Tech Park, Bengaluru, Karnataka 560001.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
