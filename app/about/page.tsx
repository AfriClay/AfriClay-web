'use client';

import { Box } from '@mantine/core';
import { AboutSection } from '@/components/AboutSection';
import { NewsletterSection } from '@/components/NewsletterSection';

export default function AboutPage() {
  return (
    <>
      {/* About Hero Wrapper (Offset Navbar height 72px) */}
      <Box style={{ paddingTop: 72 }}>
        <AboutSection />
      </Box>

      {/* Newsletter Section */}
      <NewsletterSection />
    </>
  );
}
