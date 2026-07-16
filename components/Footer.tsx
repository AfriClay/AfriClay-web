'use client';

import Image from 'next/image';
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
    <Box component="footer" bg="#0D0D0D" py={60} style={{ borderTop: '1px solid #222' }}>
      <Container size="lg">
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl" mb={40}>
          {/* Column 1: Brand */}
          <Stack gap="sm">
            <Group gap="xs" align="center">
              <Box style={{ width: 32, height: 32, position: 'relative', borderRadius: 6, overflow: 'hidden' }}>
                <Image src="/logo.jpg" alt="Africlay Logo" fill sizes="32px" style={{ objectFit: 'contain' }} />
              </Box>
              <Title
                order={4}
                c="#E87722"
                style={{
                  fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                  letterSpacing: '-0.02em',
                }}
              >
                AFRICLAY
              </Title>
            </Group>

            <Text c="#CCCCCC" size="sm">
              Connecting Africa to the World
            </Text>

            <Group gap="xs" mt="sm">
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="Instagram">
                <Text size="xs" fw={700}>Ig</Text>
              </ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="X (Twitter)">
                <Text size="xs" fw={700}>X</Text>
              </ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="Facebook">
                <Text size="xs" fw={700}>Fb</Text>
              </ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" size="md" aria-label="LinkedIn">
                <Text size="xs" fw={700}>In</Text>
              </ActionIcon>
            </Group>
          </Stack>

          {/* Column 2: Platform Links */}
          <Stack gap="xs">
            <Text fw={700} c="white" mb="xs" size="sm">
              Platform
            </Text>
            <Anchor href="#how-it-works" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              For Buyers
            </Anchor>
            <Anchor href="#sellers" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              For Sellers
            </Anchor>
            <Anchor href="#download" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Download the App
            </Anchor>
          </Stack>

          {/* Column 3: Company */}
          <Stack gap="xs">
            <Text fw={700} c="white" mb="xs" size="sm">
              Company
            </Text>
            <Anchor href="#about" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              About
            </Anchor>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Blog &amp; Stories
            </Anchor>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Careers
            </Anchor>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Contact
            </Anchor>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Press Kit
            </Anchor>
          </Stack>

          {/* Column 4: Legal */}
          <Stack gap="xs">
            <Text fw={700} c="white" mb="xs" size="sm">
              Legal
            </Text>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Privacy Policy
            </Anchor>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Terms of Service
            </Anchor>
            <Anchor href="#" c="#CCCCCC" size="sm" underline="never" className="footer-link">
              Cookie Policy
            </Anchor>
          </Stack>
        </SimpleGrid>

        <Divider color="#222222" mb="lg" />

        {/* Bottom Bar */}
        <Group justify="space-between" align="center" wrap="wrap" gap="sm">
          <Text c="#666666" size="xs">
            © 2026 Africlay. All rights reserved.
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
