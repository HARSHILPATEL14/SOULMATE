import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesPreview } from "@/components/home/FeaturesPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { AppPromotion } from "@/components/home/AppPromotion";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturesPreview />
      <Testimonials />
      <AppPromotion />
      <CTASection />
    </Layout>
  );
};

export default Index;
