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
  { emoji: '🌱', name: 'Agriculture', color: 'green', descriptor: 'Farm-fresh, field-to-door' },
  { emoji: '👗', name: 'Fashion', color: 'orange', descriptor: "Wear Africa's finest" },
  { emoji: '🎨', name: 'Crafts', color: 'grape', descriptor: 'Handmade with heritage' },
  { emoji: '🌿', name: 'Beauty', color: 'teal', descriptor: 'Natural. African. Powerful.' },
  { emoji: '🏠', name: 'Home', color: 'blue', descriptor: 'African design, global quality' },
  { emoji: '📦', name: 'Wholesale', color: 'yellow', descriptor: 'Bulk orders for businesses' },
];

export function CategoriesSection() {
  const { ref, style } = useFadeIn(0.15);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <Box id="categories" component="section" bg="#0D0D0D" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Title
            order={2}
            c="white"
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
                  bg="#1A1A1A"
                  withBorder
                  p="lg"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    borderColor: isHovered ? '#E87722' : 'rgba(255,255,255,0.05)',
                    cursor: 'pointer',
                    transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                    transition: 'border-color 200ms ease, transform 200ms ease',
                  }}
                >
                  <Stack align="center" gap="xs" ta="center">
                    <ThemeIcon size="xl" radius="lg" color={cat.color} variant="light">
                      <Text size="lg">{cat.emoji}</Text>
                    </ThemeIcon>
                    <Text fw={700} c="white" size="sm">
                      {cat.name}
                    </Text>
                    <Text c="#CCCCCC" size="xs">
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
