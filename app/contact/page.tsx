import type { Metadata } from 'next';
import { Box } from '@mantine/core';
import { ContactSection } from '@/components/ContactSection';
import { NewsletterSection } from '@/components/NewsletterSection';

export const metadata: Metadata = {
  title: 'Contact Us — AfriClay Market',
  description: 'Get in touch with AfriClay Market. Contact us via email, phone, or send us a message through our form.',
  keywords: ['Contact AfriClay', 'AfriClay support', 'AfriClay email', 'AfriClay phone', 'AfriClay contact'],
};

export default function ContactPage() {
  return (
    <>
      {/* Contact Hero Wrapper (Offset Navbar height 72px) */}
      <Box style={{ paddingTop: 72 }}>
        <ContactSection />
      </Box>

      {/* Newsletter Section */}
      <NewsletterSection />
    </>
  );
}
