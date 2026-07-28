import { HeroSection } from '@/components/HeroSection';
import { TrustBar } from '@/components/TrustBar';
import { CategoriesSection } from '@/components/CategoriesSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { DownloadSection } from '@/components/DownloadSection';
import { NewsletterSection } from '@/components/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <CategoriesSection />
      <FeaturesSection />
      <DownloadSection />
      <NewsletterSection />
    </>
  );
}
