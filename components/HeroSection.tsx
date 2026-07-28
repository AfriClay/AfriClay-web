'use client';

import {
  Box,
  Container,
  Grid,
  Stack,
  Badge,
  Title,
  Text,
  Group,
  Button,
  Anchor,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants';

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.66-.8 1.11-1.92.98-3.04-1 .04-2.2.67-2.91 1.49-.63.73-1.18 1.88-1.03 3 1.12.09 2.26-.59 2.96-1.45z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 01-.61-.926V2.74c0-.395.228-.752.609-.926zm11.3 11.3l2.846-2.846-12.75-7.362 9.904 10.208zm0 1.772L4.996 25.103l12.75-7.362-2.837-2.855zm2.146-2.146l3.659-2.112a.997.997 0 000-1.728l-3.66-2.112-2.846 2.846 2.847 2.846z" />
    </svg>
  );
}

export function HeroSection() {
  const { ref, style } = useFadeIn(0.1);

  return (
    <Box
      id="hero"
      component="section"
      bg="var(--bg-page)"
      style={{
        minHeight: '100vh',
        paddingTop: 100,
        paddingBottom: 60,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container size="lg" w="100%">
        <Grid align="center" gap={{ base: 'xl', md: 50 }}>
          {/* Left Column */}
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Box ref={ref} style={style}>
              <Stack gap="lg" justify="center">
                <Box>
                  <Badge
                    variant="outline"
                    color="africlayClay"
                    size="lg"
                    radius="xl"
                    style={{ textTransform: 'none', fontWeight: 600 }}
                  >
                    The Pan-African Marketplace
                  </Badge>
                </Box>

                <Title
                  order={1}
                  c="var(--text-primary)"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
                    lineHeight: 1.1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Authentic African Products.{' '}
                  <span style={{ color: '#C65D3A', display: 'block' }}>Delivered</span> to Your Door.
                </Title>

                <Text size="xl" c="var(--text-secondary)" style={{ maxWidth: 540, lineHeight: 1.6 }}>
                  Shop the best of Africa — from verified sellers across the continent. Agriculture, crafts,
                  fashion, beauty, and more, shipped straight to you.
                </Text>

                <Group gap="md" wrap="wrap" mt="sm">
                  <Button
                    component="a"
                    href={APP_STORE_URL}
                    target="_blank"
                    variant="outline"
                    color="white"
                    size="md"
                    radius="xl"
                    leftSection={<AppleIcon />}
                    style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                  >
                    Download on the App Store
                  </Button>
                  <Button
                    component="a"
                    href={PLAY_STORE_URL}
                    target="_blank"
                    variant="filled"
                    color="africlayForest"
                    size="md"
                    radius="xl"
                    leftSection={<PlayIcon />}
                  >
                    Get it on Google Play
                  </Button>
                </Group>

                <Box pt="xs">
                  <Anchor
                    href="#sellers"
                    c="#C65D3A"
                    fw={600}
                    style={{ fontSize: '15px', textDecoration: 'none' }}
                  >
                    Start Selling →
                  </Anchor>
                </Box>
              </Stack>
            </Box>
          </Grid.Col>

          {/* Right Column: Phone Mockup Frame */}
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Box
              bg="var(--bg-card)"
              style={{
                borderRadius: 28,
                minHeight: 480,
                border: '1px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
              }}
            >
              {/* Mockup Phone Content */}
              <Box
                w="100%"
                h="100%"
                style={{
                  borderRadius: 20,
                  backgroundColor: 'var(--bg-page)',
                  border: '8px solid var(--border-color)',
                  minHeight: 440,
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '16px',
                  justifyContent: 'space-between',
                }}
              >
                <Group justify="space-between" align="center" pb="xs" style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <Text size="xs" fw={700} c="#C65D3A">AfriClay Market App</Text>
                  <Badge size="xs" color="africlayForest">Live</Badge>
                </Group>

                <Stack gap="xs" my="auto" align="center">
                  <Center bg="var(--bg-card)" p="xl" style={{ borderRadius: 16, width: '100%' }}>
                    <Stack gap="4" align="center">
                      <Text size="xs" c="#C65D3A" fw={700}>VERIFIED AFRICAN SELLER</Text>
                      <Text size="sm" fw={700} c="var(--text-primary)">Zuri Crafts & Textiles</Text>
                      <Text size="xs" c="#888">Nairobi, Kenya • 4.9 <span style={{ color: '#D4A017' }}>★</span></Text>
                    </Stack>
                  </Center>
                  <Text size="xs" c="#888" ta="center">
                    {/* Phone mockup: AfriClay Market app home screen on a dark phone frame */}
                  </Text>
                </Stack>

                <Group justify="space-between" pt="xs" style={{ borderTop: '1px solid var(--border-color)' }}>
                  <Text size="xs" c="#888">M-Pesa / Card / Bank</Text>
                  <Text size="xs" c="#1F6F43" fw={700}>Express Delivery</Text>
                </Group>
              </Box>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
