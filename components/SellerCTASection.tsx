'use client';

import {
  Box,
  Container,
  Grid,
  Stack,
  Text,
  Title,
  Group,
  Badge,
  Button,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';

export function SellerCTASection() {
  const { ref, style } = useFadeIn(0.15);

  return (
    <Box id="sellers" component="section" bg="var(--bg-card)" py={80} style={{ borderTop: '1px solid var(--border-color)' }}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Grid align="center" gap={{ base: 'xl', md: 50 }}>
            {/* Left Column */}
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="lg" justify="center">
                <Text
                  style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  c="#C65D3A"
                  size="xs"
                  fw={700}
                >
                  Sell on AfriClay Market
                </Text>

                <Title
                  order={2}
                  c="var(--text-primary)"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    lineHeight: 1.15,
                  }}
                >
                  Grow Your Business. Reach More Buyers. Across Africa and Beyond.
                </Title>

                <Text c="var(--text-secondary)" size="md" style={{ lineHeight: 1.65 }}>
                  Create your free storefront, list your products, and start receiving orders from buyers across
                  Africa. Your earnings go straight to your AfriClay Market Wallet — withdraw anytime to your local bank
                  or mobile money account.
                </Text>

                <Group gap="sm" wrap="wrap">
                  <Badge variant="outline" color="africlayClay" size="lg" radius="xl">
                    Free to Join
                  </Badge>
                  <Badge variant="outline" color="africlayClay" size="lg" radius="xl">
                    Easy Setup
                  </Badge>
                  <Badge variant="outline" color="africlayClay" size="lg" radius="xl">
                    Fast Payouts
                  </Badge>
                </Group>

                <Box pt="sm">
                  <Button color="africlayClay" size="lg" radius="xl">
                    Start Selling →
                  </Button>
                </Box>
              </Stack>
            </Grid.Col>

            {/* Right Column: Seller Dashboard Phone Mockup */}
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Box
                bg="var(--bg-page)"
                p="xl"
                style={{
                  borderRadius: 24,
                  minHeight: 320,
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Stack align="center" gap="md" w="100%" ta="center">
                  <Box bg="var(--bg-card)" p="lg" w="100%" style={{ borderRadius: 16, border: '1px solid var(--border-color)' }}>
                    <Group justify="space-between" mb="xs">
                      <Text size="xs" c="#888">STOREFRONT BALANCE</Text>
                      <Badge size="xs" color="africlayForest">Active</Badge>
                    </Group>
                    <Text size="xl" fw={700} c="#C65D3A">
                      $4,820.50 USD
                    </Text>
                    <Text size="xs" c="#1F6F43" mt={4}>
                      +18.4% this week
                    </Text>
                  </Box>
                  <Text size="xs" c="#888">
                    {/* Seller managing storefront on phone */}
                  </Text>
                </Stack>
              </Box>
            </Grid.Col>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
