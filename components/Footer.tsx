'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Anchor,
  Group,
  ActionIcon,
  Divider,
  Button,
} from '@mantine/core';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants';

export function Footer() {
  return (
    <Box component="footer" bg="var(--bg-page)" py={60} style={{ borderTop: '1px solid var(--border-color)' }}>
      <Container size="lg">
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl" mb={40}>
          {/* Column 1: Brand */}
          <Stack gap="sm">
            <Group gap="xs" align="center">
              <Box style={{ width: 32, height: 32, position: 'relative', borderRadius: 6, overflow: 'hidden' }}>
                <Image src="/logo.jpg" alt="AfriClay Market Logo" fill sizes="32px" style={{ objectFit: 'contain' }} />
              </Box>
              <Title
                order={4}
                c="#C65D3A"
                style={{
                  fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                  letterSpacing: '-0.02em',
                }}
              >
                AFRICLAY MARKET
              </Title>
            </Group>

            <Text c="var(--text-secondary)" size="sm">
              Connecting Africa to the World
            </Text>

            <Group gap="xs" mt="sm">
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="X (Twitter)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </ActionIcon>
            </Group>
          </Stack>

          {/* Column 2: Platform Links */}
          <Stack gap="xs">
            <Text fw={700} c="var(--text-primary)" mb="xs" size="sm">
              Platform
            </Text>
            <Anchor component={Link} href="/buyers" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              For Buyers
            </Anchor>
            <Anchor component={Link} href="/sellers" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              For Sellers
            </Anchor>
            <Anchor component={Link} href="/" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Download the App
            </Anchor>
          </Stack>

          {/* Column 3: Company */}
          <Stack gap="xs">
            <Text fw={700} c="var(--text-primary)" mb="xs" size="sm">
              Company
            </Text>
            <Anchor component={Link} href="/about" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              About
            </Anchor>
            <Anchor href="#" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Blog &amp; Stories
            </Anchor>
            <Anchor href="#" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Careers
            </Anchor>
            <Anchor component={Link} href="/contact" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Contact
            </Anchor>
            <Anchor href="#" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Press Kit
            </Anchor>
          </Stack>

          {/* Column 4: Legal */}
          <Stack gap="xs">
            <Text fw={700} c="var(--text-primary)" mb="xs" size="sm">
              Legal
            </Text>
            <Anchor href="#" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Privacy Policy
            </Anchor>
            <Anchor href="#" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Terms of Service
            </Anchor>
            <Anchor href="#" c="var(--text-secondary)" size="sm" underline="never" className="footer-link">
              Cookie Policy
            </Anchor>
          </Stack>
        </SimpleGrid>

        <Divider color="var(--border-color)" mb="lg" />

        {/* Bottom Bar */}
        <Group justify="space-between" align="center" wrap="wrap" gap="sm">
          <Text c="var(--text-secondary)" size="xs">
            © 2026 AfriClay Market. All rights reserved.
          </Text>

          <Group gap="xs">
            <Button
              component="a"
              href={APP_STORE_URL}
              target="_blank"
              variant="subtle"
              color="gray"
              size="xs"
            >
              App Store
            </Button>
            <Button
              component="a"
              href={PLAY_STORE_URL}
              target="_blank"
              variant="subtle"
              color="gray"
              size="xs"
            >
              Google Play
            </Button>
          </Group>
        </Group>
      </Container>
    </Box>
  );
}
