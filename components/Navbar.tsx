'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Box,
  Container,
  Group,
  Anchor,
  Button,
  Burger,
  Drawer,
  Stack,
  Title,
  Text,
  useMantineColorScheme,
  ActionIcon,
} from '@mantine/core';
import { useDisclosure, useHeadroom } from '@mantine/hooks';
import { APP_STORE_URL } from '@/lib/constants';

export function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const pinned = useHeadroom({ fixedAt: 120 });
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'For Buyers', href: '/buyers' },
    { label: 'For Sellers', href: '/sellers' },
    { label: 'About', href: '/about' },
  ];

  return (
    <>
      <Box
        component="header"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: 'rgba(43, 43, 43, 0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          transform: `translateY(${pinned ? 0 : -100}%)`,
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        <Container size="lg" h={72}>
          <Group justify="space-between" align="center" h="100%">
            {/* Left: Brand logo & Title */}
            <Anchor component={Link} href="/" underline="never" style={{ textDecoration: 'none' }}>
              <Group gap="xs" align="center">
                <Box style={{ width: 36, height: 36, position: 'relative', borderRadius: 8, overflow: 'hidden' }}>
                  <Image
                    src="/logo.jpg"
                    alt="AfriClay Market Logo"
                    fill
                    sizes="36px"
                    style={{ objectFit: 'contain' }}
                    priority
                  />
                </Box>
                <Title
                  order={3}
                  c="#C65D3A"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    letterSpacing: '-0.02em',
                  }}
                >
                  AFRICLAY MARKET
                </Title>
              </Group>
            </Anchor>

            {/* Centre: Desktop navigation links */}
            <Group gap="xl" visibleFrom="md">
              {navLinks.map((link) => (
                <Anchor
                  component={Link}
                  key={link.label}
                  href={link.href}
                  c="white"
                  style={{
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    fontWeight: 600,
                    transition: 'color 150ms ease',
                  }}
                  className="nav-link-hover"
                  underline="never"
                >
                  {link.label}
                </Anchor>
              ))}
            </Group>

            {/* Right: Desktop CTA Button & Theme toggle */}
            <Group visibleFrom="md" gap="md">
              <ActionIcon
                variant="subtle"
                color={isDark ? 'yellow' : 'gray'}
                onClick={() => setColorScheme(isDark ? 'light' : 'dark')}
                size="lg"
                radius="xl"
                aria-label="Toggle color scheme"
                style={{
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)'
                }}
              >
                {isDark ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                )}
              </ActionIcon>
              <Button
                component="a"
                href={APP_STORE_URL}
                target="_blank"
                variant="filled"
                color="africlayClay"
                size="sm"
              >
                Download the App
              </Button>
            </Group>

            {/* Right: Mobile hamburger menu toggle */}
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              size="sm"
              color="white"
              aria-label="Toggle navigation"
            />
          </Group>
        </Container>
      </Box>

      {/* Mobile Drawer Menu */}
      <Drawer
        opened={opened}
        onClose={close}
        position="top"
        size="100%"
        padding="xl"
        hiddenFrom="md"
        styles={{
          content: { backgroundColor: '#2B2B2B', color: 'white' },
          header: { backgroundColor: '#2B2B2B', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' },
        }}
      >
        <Stack gap="xl" mt="xl">
          {navLinks.map((link) => (
            <Anchor
              component={Link}
              key={link.label}
              href={link.href}
              onClick={close}
              c="white"
              size="lg"
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
              }}
              underline="never"
            >
              {link.label}
            </Anchor>
          ))}
          <Group justify="space-between" align="center" mt="md" w="100%">
            <Text size="sm" fw={600} c="white">Theme Mode</Text>
            <ActionIcon
              variant="subtle"
              color={isDark ? 'yellow' : 'gray'}
              onClick={() => setColorScheme(isDark ? 'light' : 'dark')}
              size="lg"
              radius="xl"
              aria-label="Toggle color scheme"
              style={{
                border: '1px solid var(--border-color)',
                backgroundColor: 'rgba(255, 255, 255, 0.03)'
              }}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </ActionIcon>
          </Group>
          <Button
            component="a"
            href={APP_STORE_URL}
            target="_blank"
            onClick={close}
            variant="filled"
            color="africlayClay"
            size="md"
            mt="xs"
            fullWidth
          >
            Download the App
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
