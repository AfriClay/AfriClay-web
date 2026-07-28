'use client';

import { Box, Container, Title, Text, Stack, Grid, Button, Group } from '@mantine/core';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { SocialProofSection } from '@/components/SocialProofSection';
import { DownloadSection } from '@/components/DownloadSection';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants';

export default function BuyersPage() {
  return (
    <>
      {/* Buyers Hero Section */}
      <Box
        component="section"
        bg="var(--bg-page)"
        style={{
          paddingTop: 140,
          paddingBottom: 80,
        }}
      >
        <Container size="lg">
          <Grid align="center" gap={{ base: 'xl', md: 50 }}>
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="lg">
                <Text
                  style={{ textTransform: 'uppercase', letterSpacing: '0.12em' }}
                  c="#C65D3A"
                  size="xs"
                  fw={700}
                >
                  For Buyers
                </Text>
                <Title
                  order={1}
                  c="var(--text-primary)"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    lineHeight: 1.15,
                  }}
                >
                  Authentic African Treasures, Shipped Directly to You.
                </Title>
                <Text size="lg" c="var(--text-secondary)" style={{ lineHeight: 1.6 }}>
                  Discover unique textiles, hand-crafted art, organic beauty products, and fresh agricultural goods.
                  Every seller is fully verified, and every transaction is secured.
                </Text>
                <Group gap="md">
                  <Button
                    component="a"
                    href={APP_STORE_URL}
                    target="_blank"
                    color="africlayClay"
                    size="md"
                    radius="xl"
                  >
                    Start Shopping
                  </Button>
                  <Button
                    component="a"
                    href="#how-it-works"
                    variant="outline"
                    color="africlayClay"
                    size="md"
                    radius="xl"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    How it Works
                  </Button>
                </Group>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Box
                style={{
                  borderRadius: 24,
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-card)',
                  padding: 40,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                }}
              >
                <Stack gap="md">
                  <Title order={3} c="var(--text-primary)" style={{ fontFamily: 'var(--font-display), Space Grotesk, sans-serif' }}>
                    Why Shop on AfriClay Market?
                  </Title>
                  <Stack gap="xs">
                    <Text fw={700} c="#C65D3A" size="sm">✓ 100% Verified Sellers</Text>
                    <Text size="xs" c="var(--text-secondary)">Every seller undergoes verification to ensure product authenticity.</Text>
                  </Stack>
                  <Stack gap="xs">
                    <Text fw={700} c="#C65D3A" size="sm">✓ Secure Payments</Text>
                    <Text size="xs" c="var(--text-secondary)">Integrated payment methods support M-Pesa, card, and bank transfers safely.</Text>
                  </Stack>
                  <Stack gap="xs">
                    <Text fw={700} c="#C65D3A" size="sm">✓ Live Delivery Tracking</Text>
                    <Text size="xs" c="var(--text-secondary)">Follow your package milestone-by-milestone from origin to destination.</Text>
                  </Stack>
                </Stack>
              </Box>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* How it Works (pre-selected to buyers) */}
      <HowItWorksSection defaultTab="buyers" />

      {/* Social Proof & Reviews (filtered to buyers) */}
      <SocialProofSection filter="buyers" />

      {/* Download Section */}
      <DownloadSection />
    </>
  );
}
