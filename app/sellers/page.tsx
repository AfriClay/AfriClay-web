'use client';

import { Box } from '@mantine/core';
import { SellerCTASection } from '@/components/SellerCTASection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { SocialProofSection } from '@/components/SocialProofSection';
import { DownloadSection } from '@/components/DownloadSection';

export default function SellersPage() {
  return (
    <>
      {/* Seller Hero Wrapper (Offset Navbar height 72px) */}
      <Box style={{ paddingTop: 72 }}>
        <SellerCTASection />
      </Box>

      {/* How it Works (pre-selected to sellers) */}
      <HowItWorksSection defaultTab="sellers" />

      {/* Social Proof & Reviews (filtered to sellers) */}
      <SocialProofSection filter="sellers" />

      {/* Download Section */}
      <DownloadSection />
    </>
  );
}
