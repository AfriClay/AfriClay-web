import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { TrustBar } from '@/components/TrustBar';
import { AboutSection } from '@/components/AboutSection';
import { CategoriesSection } from '@/components/CategoriesSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { DownloadSection } from '@/components/DownloadSection';
import { SocialProofSection } from '@/components/SocialProofSection';
import { SellerCTASection } from '@/components/SellerCTASection';
import { NewsletterSection } from '@/components/NewsletterSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrustBar />
      <AboutSection />
      <CategoriesSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DownloadSection />
      <SocialProofSection />
      <SellerCTASection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
