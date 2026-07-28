'use client';

import {
  Box,
  Container,
  Title,
  Tabs,
  SimpleGrid,
  Stack,
  ThemeIcon,
  Text,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';

const buyerSteps = [
  {
    num: '1',
    title: 'Download & Sign Up',
    desc: 'Create your account in under 60 seconds using your phone number or email address.',
  },
  {
    num: '2',
    title: 'Browse & Order',
    desc: 'Discover thousands of verified African products across agriculture, crafts, fashion, and beauty.',
  },
  {
    num: '3',
    title: 'Pay & Track',
    desc: 'Checkout securely using M-Pesa, Mobile Money, or Cards. Follow real-time tracked delivery to your door.',
  },
];

const sellerSteps = [
  {
    num: '1',
    title: 'Create Your Storefront',
    desc: 'Register your business on AfriClay Market and complete identity verification in simple guided steps.',
  },
  {
    num: '2',
    title: 'List Your Products',
    desc: 'Upload product photos, set inventory numbers, and set prices with zero hidden monthly fees.',
  },
  {
    num: '3',
    title: 'Sell & Get Paid',
    desc: 'Receive customer orders, ship via our logistics network, and withdraw funds directly to your bank or mobile wallet.',
  },
];

export function HowItWorksSection({ defaultTab = 'buyers' }: { defaultTab?: 'buyers' | 'sellers' }) {
  const { ref, style } = useFadeIn(0.15);

  return (
    <Box id="how-it-works" component="section" bg="var(--bg-section-alt)" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Title
            order={2}
            ta="center"
            c="var(--text-primary)"
            style={{
              fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            }}
          >
            Simple to Use. Wherever You Are in Africa.
          </Title>

          <Tabs defaultValue={defaultTab} variant="outline" color="africlayClay" mt="xl">
            <Center mb="xl">
              <Tabs.List style={{ backgroundColor: 'var(--bg-card)', padding: 4, borderRadius: 30, border: '1px solid var(--border-color)' }}>
                <Tabs.Tab value="buyers" style={{ fontWeight: 700, borderRadius: 24, padding: '10px 24px' }}>
                  For Buyers
                </Tabs.Tab>
                <Tabs.Tab value="sellers" style={{ fontWeight: 700, borderRadius: 24, padding: '10px 24px' }}>
                  For Sellers
                </Tabs.Tab>
              </Tabs.List>
            </Center>

            {/* Buyers Panel */}
            <Tabs.Panel value="buyers">
              <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
                {buyerSteps.map((step) => (
                  <Stack key={step.num} align="center" gap="md" ta="center">
                    <ThemeIcon size={54} radius="xl" color="africlayClay" variant="filled">
                      <Text fw={700} size="lg" c="white">
                        {step.num}
                      </Text>
                    </ThemeIcon>
                    <Text fw={700} size="lg" c="var(--text-primary)">
                      {step.title}
                    </Text>
                    <Text c="var(--text-secondary)" size="sm" style={{ lineHeight: 1.6 }}>
                      {step.desc}
                    </Text>
                  </Stack>
                ))}
              </SimpleGrid>
            </Tabs.Panel>

            {/* Sellers Panel */}
            <Tabs.Panel value="sellers">
              <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
                {sellerSteps.map((step) => (
                  <Stack key={step.num} align="center" gap="md" ta="center">
                    <ThemeIcon size={54} radius="xl" color="africlayForest" variant="filled">
                      <Text fw={700} size="lg" c="white">
                        {step.num}
                      </Text>
                    </ThemeIcon>
                    <Text fw={700} size="lg" c="var(--text-primary)">
                      {step.title}
                    </Text>
                    <Text c="var(--text-secondary)" size="sm" style={{ lineHeight: 1.6 }}>
                      {step.desc}
                    </Text>
                  </Stack>
                ))}
              </SimpleGrid>
            </Tabs.Panel>
          </Tabs>
        </Box>
      </Container>
    </Box>
  );
}
