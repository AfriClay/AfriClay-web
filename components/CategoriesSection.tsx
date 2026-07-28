'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Title,
  SimpleGrid,
  Card,
  ThemeIcon,
  Text,
  Stack,
  Button,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';

const categories = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22V12" />
        <path d="M12 12c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5H12Z" />
        <path d="M12 12c0-2.8-2.2-5-5-5s-5 2.2-5 5 2.2 5 5 5h7Z" />
      </svg>
    ),
    name: 'Agriculture',
    color: 'green',
    descriptor: 'Farm-fresh, field-to-door',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.38 3.46 16 7.83V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7.83L3.62 3.46a2 2 0 0 1-.34-2.12C3.76.6 4.6 0 5.56 0h12.88c.96 0 1.8.6 2.28 1.34a2 2 0 0 1-.34 2.12z" />
      </svg>
    ),
    name: 'Fashion',
    color: 'orange',
    descriptor: "Wear Africa's finest",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.3429 19.4935 6.08277 19.5 6.6433 19.1171C7.20384 18.7342 7.37804 17.9719 7.15923 17.3054C7.05417 16.9854 7 16.6493 7 16.3C7 14.4775 8.47754 13 10.3 13H11.7C12.418 13 13 12.418 13 11.7V10.3C13 8.47754 14.4775 7 16.3 7C16.6493 7 16.9854 7.05417 17.3054 7.15923C17.9719 7.37804 18.7342 7.20384 19.1171 6.6433C19.5 6.08277 19.4935 5.3429 19 4.85857C17.1962 3.09032 14.7255 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
      </svg>
    ),
    name: 'Crafts',
    color: 'grape',
    descriptor: 'Handmade with heritage',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7Z" />
      </svg>
    ),
    name: 'Beauty',
    color: 'teal',
    descriptor: 'Natural. African. Powerful.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    name: 'Home',
    color: 'blue',
    descriptor: 'African design, global quality',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    name: 'Wholesale',
    color: 'yellow',
    descriptor: 'Bulk orders for businesses',
  },
];

export function CategoriesSection() {
  const { ref, style } = useFadeIn(0.15);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <Box id="categories" component="section" bg="var(--bg-page)" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Title
            order={2}
            c="var(--text-primary)"
            ta="center"
            style={{
              fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            }}
          >
            Every Corner of Africa, in One Place.
          </Title>

          <SimpleGrid cols={{ base: 2, sm: 3, lg: 6 }} spacing="md" mt="xl">
            {categories.map((cat, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <Card
                  key={cat.name}
                  bg="var(--bg-card)"
                  withBorder
                  p="lg"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    borderColor: isHovered ? '#C65D3A' : 'var(--border-color)',
                    cursor: 'pointer',
                    transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                    transition: 'border-color 200ms ease, transform 200ms ease',
                  }}
                >
                  <Stack align="center" gap="xs" ta="center">
                    <ThemeIcon size="xl" radius="lg" color={cat.color} variant="light">
                      {cat.icon}
                    </ThemeIcon>
                    <Text fw={700} c="var(--text-primary)" size="sm">
                      {cat.name}
                    </Text>
                    <Text c="var(--text-secondary)" size="xs">
                      {cat.descriptor}
                    </Text>
                  </Stack>
                </Card>
              );
            })}
          </SimpleGrid>

          <Center mt="xl">
            <Button variant="outline" color="africlayClay" size="md">
              Explore all categories →
            </Button>
          </Center>
        </Box>
      </Container>
    </Box>
  );
}
