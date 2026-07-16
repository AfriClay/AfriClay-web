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
    country: '🇰🇪 Kenya',
    quote:
      '"Africlay helped me reach buyers in Uganda and London that I never could have found on my own. My sales tripled in three months."',
    avatarEmoji: '👩🏾‍🌾',
  },
  {
    name: 'Kwame Asante, Buyer',
    country: '🇬🇭 Ghana',
    quote:
      '"I ordered genuine kente fabric and it arrived in perfect condition, faster than I expected. Checkout was seamless with mobile money."',
    avatarEmoji: '👨🏾‍💼',
  },
  {
    name: 'Fatima Al-Rashid, Seller — AfriFarm',
    country: '🇳🇬 Nigeria',
    quote:
      '"Getting paid into my Africlay Wallet and withdrawing to my bank account takes one tap. That alone changed how I run my business."',
    avatarEmoji: '👩🏾‍💻',
  },
];

export function SocialProofSection() {
  const { ref, style } = useFadeIn(0.15);

  return (
    <Box component="section" bg="#F5F5F0" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          {/* Sub-section 1: Key Platform Metrics */}
          <SimpleGrid cols={{ base: 2, md: 4 }} spacing="xl" mb={80}>
            {stats.map((stat) => (
              <Stack key={stat.label} align="center" gap={4}>
                <Title
                  order={2}
                  c="#E87722"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                  }}
                >
                  {stat.value}
                </Title>
                <Text c="#333333" size="sm" ta="center" fw={500}>
                  {stat.label}
                </Text>
              </Stack>
            ))}
          </SimpleGrid>

          {/* Sub-section 2: Testimonials */}
          <Title
            order={3}
            ta="center"
            c="#1A1A1A"
            mb="xl"
            style={{
              fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
              fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            }}
          >
            Sellers and Buyers Across Africa Trust Africlay.
          </Title>

          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
            {testimonials.map((t) => (
              <Card key={t.name} bg="white" shadow="sm" radius="lg" p="xl" style={{ border: '1px solid #E5E5E0' }}>
                <Group gap="sm" mb="md" wrap="nowrap">
                  <Box
                    w={48}
                    h={48}
                    bg="#CCCCCC"
                    style={{
                      borderRadius: '50%',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Center h="100%">
                      <Text size="lg">{t.avatarEmoji}</Text>
                    </Center>
                    {/* Seller/buyer portrait */}
                  </Box>
                  <Stack gap={2}>
                    <Text fw={700} c="#1A1A1A" size="sm">
                      {t.name}
                    </Text>
                    <Text c="#888888" size="xs">
                      {t.country}
                    </Text>
                  </Stack>
                </Group>
                <Text c="#555555" size="sm" style={{ fontStyle: 'italic', lineHeight: 1.6 }}>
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
