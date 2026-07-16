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
    <Box id="sellers" component="section" bg="#1A1A1A" py={80} style={{ borderTop: '1px solid #222' }}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Grid align="center" gap={{ base: 'xl', md: 50 }}>
            {/* Left Column */}
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="lg" justify="center">
                <Text
                  style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  c="#E87722"
                  size="xs"
                  fw={700}
                >
                  Sell on Africlay
                </Text>

                <Title
                  order={2}
                  c="white"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    lineHeight: 1.15,
                  }}
                >
                  Grow Your Business. Reach More Buyers. Across Africa and Beyond.
                </Title>

                <Text c="#CCCCCC" size="md" style={{ lineHeight: 1.65 }}>
                  Create your free storefront, list your products, and start receiving orders from buyers across
                  Africa. Your earnings go straight to your Africlay Wallet — withdraw anytime to your local bank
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
                bg="#0D0D0D"
                p="xl"
                style={{
                  borderRadius: 24,
                  minHeight: 320,
                  border: '1px solid #333',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Stack align="center" gap="md" w="100%" ta="center">
                  <Box bg="#1A1A1A" p="lg" w="100%" style={{ borderRadius: 16, border: '1px solid #222' }}>
                    <Group justify="space-between" mb="xs">
                      <Text size="xs" c="#888">STOREFRONT BALANCE</Text>
                      <Badge size="xs" color="africlayForest">Active</Badge>
                    </Group>
                    <Text size="xl" fw={700} c="#E87722">
                      $4,820.50 USD
                    </Text>
                    <Text size="xs" c="#2D7A2D" mt={4}>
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
