'use client';

import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Title,
  Text,
  Card,
  Group,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';

const stats = [
  { value: '50,000+', label: 'Products from across Africa' },
  { value: '5,000+', label: 'Verified sellers' },
  { value: '4.8 ★', label: 'Average seller rating' },
  { value: '30 min', label: 'Average dispatch time' },
];

const testimonials = [
  {
    name: 'Amara Diallo, Seller — Zuri Collection',
    country: 'Kenya',
    quote:
      '"AfriClay Market helped me reach buyers in Uganda and London that I never could have found on my own. My sales tripled in three months."',
    initials: 'AD',
    type: 'seller',
  },
  {
    name: 'Kwame Asante, Buyer',
    country: 'Ghana',
    quote:
      '"I ordered genuine kente fabric and it arrived in perfect condition, faster than I expected. Checkout was seamless with mobile money."',
    initials: 'KA',
    type: 'buyer',
  },
  {
    name: 'Fatima Al-Rashid, Seller — AfriFarm',
    country: 'Nigeria',
    quote:
      '"Getting paid into my AfriClay Market Wallet and withdrawing to my bank account takes one tap. That alone changed how I run my business."',
    initials: 'FA',
    type: 'seller',
  },
  {
    name: 'Chioma Okoye, Buyer',
    country: 'Nigeria',
    quote:
      '"Finding high-quality, authentic home decor from creators in Senegal was incredibly easy. AfriClay Market is now my go-to for unique pieces."',
    initials: 'CO',
    type: 'buyer',
  },
  {
    name: 'Moussa Diop, Seller — Diop Artistry',
    country: 'Senegal',
    quote:
      '"The cross-border shipping network handles everything. I just package the artwork and print the label. AfriClay Market does the rest."',
    initials: 'MD',
    type: 'seller',
  },
];

export function SocialProofSection({ filter = 'all' }: { filter?: 'buyers' | 'sellers' | 'all' }) {
  const { ref, style } = useFadeIn(0.15);

  const filteredTestimonials = testimonials.filter(
    (t) => filter === 'all' || (filter === 'buyers' && t.type === 'buyer') || (filter === 'sellers' && t.type === 'seller')
  );

  return (
    <Box component="section" bg="var(--bg-section-alt)" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          {/* Sub-section 1: Key Platform Metrics */}
          <SimpleGrid cols={{ base: 2, md: 4 }} spacing="xl" mb={80}>
            {stats.map((stat) => {
              const hasStar = stat.value.includes('★');
              const displayValue = hasStar ? stat.value.replace('★', '').trim() : stat.value;
              return (
                <Stack key={stat.label} align="center" gap={4}>
                  <Title
                    order={2}
                    c="#C65D3A"
                    style={{
                      fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                      fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    }}
                  >
                    {displayValue}
                    {hasStar && (
                      <span style={{ color: '#D4A017', marginLeft: '4px' }}>★</span>
                    )}
                  </Title>
                  <Text c="var(--text-primary)" size="sm" ta="center" fw={500}>
                    {stat.label}
                  </Text>
                </Stack>
              );
            })}
          </SimpleGrid>

          {/* Sub-section 2: Testimonials */}
          <Title
            order={3}
            ta="center"
            c="var(--text-primary)"
            mb="xl"
            style={{
              fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
              fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            }}
          >
            {filter === 'sellers' 
              ? 'Sellers Across Africa Trust AfriClay Market.' 
              : filter === 'buyers'
              ? 'Buyers Across the World Trust AfriClay Market.'
              : 'Sellers and Buyers Across Africa Trust AfriClay Market.'}
          </Title>

          <SimpleGrid cols={{ base: 1, sm: Math.min(3, filteredTestimonials.length) }} spacing="lg">
            {filteredTestimonials.map((t) => (
              <Card key={t.name} bg="var(--bg-card)" shadow="sm" radius="lg" p="xl" style={{ border: '1px solid var(--border-color)' }}>
                <Group gap="sm" mb="md" wrap="nowrap">
                  <Box
                    w={48}
                    h={48}
                    bg="var(--bg-section-alt)"
                    style={{
                      borderRadius: '50%',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      border: '1.5px solid var(--border-color)',
                    }}
                  >
                    <Center h="100%">
                      <Text fw={700} c="var(--text-primary)" size="sm">
                        {t.initials}
                      </Text>
                    </Center>
                  </Box>
                  <Stack gap={2}>
                    <Text fw={700} c="var(--text-primary)" size="sm">
                      {t.name}
                    </Text>
                    <Text c="var(--text-secondary)" size="xs">
                      {t.country}
                    </Text>
                  </Stack>
                </Group>
                <Text c="var(--text-secondary)" size="sm" style={{ fontStyle: 'italic', lineHeight: 1.6 }}>
                  {t.quote}
                </Text>
              </Card>
            ))}
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
}
