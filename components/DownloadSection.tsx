'use client';

import {
  Box,
  Container,
  Stack,
  Text,
  Title,
  Group,
  Button,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants';

function QRCodeSVG() {
  return (
    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#2B2B2B" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <path d="M14 14h3v3h-3z" />
      <path d="M18 18h3v3h-3z" />
      <path d="M14 20h2" />
      <path d="M20 14v2" />
    </svg>
  );
}

export function DownloadSection() {
  const { ref, style } = useFadeIn(0.15);

  return (
    <Box
      id="download"
      component="section"
      style={{ background: 'linear-gradient(135deg, #C65D3A, #1F6F43)' }}
      py={100}
    >
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Stack align="center" gap="lg" style={{ maxWidth: 600, margin: '0 auto' }}>
            <Text
              style={{ textTransform: 'uppercase', letterSpacing: '0.12em' }}
              c="white"
              size="xs"
              fw={700}
            >
              Get the App
            </Text>

            <Title
              order={2}
              c="white"
              ta="center"
              style={{
                fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                lineHeight: 1.15,
              }}
            >
              Africa’s Marketplace Is in Your Pocket
            </Title>

            <Text c="rgba(255,255,255,0.9)" ta="center" size="lg" style={{ lineHeight: 1.6 }}>
              Download AfriClay Market and start browsing thousands of authentic African products today. Free to download.
              Free to join.
            </Text>

            <Group justify="center" gap="md" wrap="wrap">
              <Button
                component="a"
                href={APP_STORE_URL}
                target="_blank"
                variant="white"
                color="dark"
                size="lg"
                radius="xl"
              >
                Download on the App Store
              </Button>
              <Button
                component="a"
                href={PLAY_STORE_URL}
                target="_blank"
                variant="outline"
                color="white"
                size="lg"
                radius="xl"
                style={{ borderColor: 'rgba(255,255,255,0.6)' }}
              >
                Get it on Google Play
              </Button>
            </Group>

            {/* QR Code Placeholder block */}
            <Stack align="center" gap={6} mt="xs">
              <Box
                w={80}
                h={80}
                bg="white"
                style={{
                  borderRadius: 12,
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Center>
                  <QRCodeSVG />
                </Center>
                {/* QR code: universal app download link */}
              </Box>
              <Text size="xs" c="white" fw={600}>
                Scan to download
              </Text>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
