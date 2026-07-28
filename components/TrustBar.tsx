'use client';

import { Box, Container, SimpleGrid, Group, Stack, Text, ThemeIcon } from '@mantine/core';

const trustTiles = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    label: 'Verified Sellers',
    descriptor: 'Every seller passes identity verification',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    label: 'Fast & Safe Delivery',
    descriptor: 'Tracked from dispatch to your door',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    label: 'Secure Payments',
    descriptor: 'End-to-end encrypted transactions',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
    label: '24/7 Support',
    descriptor: "We're here whenever you need us",
  },
];

export function TrustBar() {
  return (
    <Box component="section" bg="var(--bg-card)" py="xl" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <Container size="lg">
        <SimpleGrid cols={{ base: 2, md: 4 }} spacing="lg">
          {trustTiles.map((tile) => (
            <Group key={tile.label} gap="sm" align="center" wrap="nowrap">
              <ThemeIcon variant="light" color="africlayForest" size="xl" radius="md">
                {tile.icon}
              </ThemeIcon>
              <Stack gap={2}>
                <Text fw={700} c="var(--text-primary)" size="sm">
                  {tile.label}
                </Text>
                <Text c="var(--text-secondary)" size="xs">
                  {tile.descriptor}
                </Text>
              </Stack>
            </Group>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
