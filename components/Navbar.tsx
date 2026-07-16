'use client';

import { useState } from 'react';
import Image from 'next/image';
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
} from '@mantine/core';
import { useDisclosure, useHeadroom } from '@mantine/hooks';
import { APP_STORE_URL } from '@/lib/constants';

export function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const pinned = useHeadroom({ fixedAt: 120 });

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'For Buyers', href: '#how-it-works' },
    { label: 'For Sellers', href: '#sellers' },
    { label: 'About', href: '#about' },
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
          backgroundColor: 'rgba(13, 13, 13, 0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #222',
          transform: `translateY(${pinned ? 0 : -100}%)`,
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        <Container size="lg" h={72}>
          <Group justify="space-between" align="center" h="100%">
            {/* Left: Brand logo & Title */}
            <Anchor href="#hero" underline="never" style={{ textDecoration: 'none' }}>
              <Group gap="xs" align="center">
                <Box style={{ width: 36, height: 36, position: 'relative', borderRadius: 8, overflow: 'hidden' }}>
                  <Image
                    src="/logo.jpg"
                    alt="Africlay Logo"
                    fill
                    sizes="36px"
                    style={{ objectFit: 'contain' }}
                    priority
                  />
                </Box>
                <Title
                  order={3}
                  c="#E87722"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    letterSpacing: '-0.02em',
                  }}
                >
                  AFRICLAY
                </Title>
              </Group>
            </Anchor>

            {/* Centre: Desktop navigation links */}
            <Group gap="xl" visibleFrom="md">
              {navLinks.map((link) => (
                <Anchor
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

            {/* Right: Desktop CTA Button */}
            <Group visibleFrom="md">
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
          content: { backgroundColor: '#0D0D0D', color: 'white' },
          header: { backgroundColor: '#0D0D0D', borderBottom: '1px solid #222' },
        }}
      >
        <Stack gap="xl" mt="xl">
          {navLinks.map((link) => (
            <Anchor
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
          <Button
            component="a"
            href={APP_STORE_URL}
            target="_blank"
            onClick={close}
            variant="filled"
            color="africlayClay"
            size="md"
            mt="md"
            fullWidth
          >
            Download the App
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
