'use client';

import Image from 'next/image';
import {
  Box,
  Container,
  Grid,
  Stack,
  Text,
  Title,
  Anchor,
  SimpleGrid,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';

const photos = [
  { label: 'African Handwoven Textiles & Fashion', image: '/assets/fashion_category.png' },
  { label: 'Fresh Field Produce & Spices', image: '/assets/agriculture_category.png' },
  { label: 'Handcrafted Sculptures & Pottery', image: '/assets/crafts_category.png' },
  { label: 'Organic Shea Butter & Skincare', image: '/assets/beauty_category.png' },
];

export function AboutSection() {
  const { ref, style } = useFadeIn(0.15);

  return (
    <Box id="about" component="section" bg="var(--bg-section-alt)" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Grid align="center" gap={{ base: 'xl', md: 50 }}>
            {/* Left Column: Mission & Vision */}
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="md">
                <Text
                  style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  c="#C65D3A"
                  size="xs"
                  fw={700}
                >
                  Who We Are
                </Text>

                <Title
                  order={2}
                  c="var(--text-primary)"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    lineHeight: 1.15,
                  }}
                >
                  Africa Makes the Best Things in the World. We Make Sure the World Knows It.
                </Title>

                <Text c="var(--text-secondary)" size="md" style={{ lineHeight: 1.7 }}>
                  AfriClay Market was built on a single conviction: Africa produces incredible, world-class products —
                  from rich agricultural produce and handcrafted home decor to contemporary fashion and natural skincare.
                  Yet for decades, cross-border commerce across the continent remained fragmented and complex.
                </Text>

                <Text c="var(--text-secondary)" size="md" style={{ lineHeight: 1.7 }}>
                  We are bridging that gap. By empowering local producers with identity verification, integrated mobile wallet
                  payouts, and seamless cross-border fulfillment, AfriClay Market connects thousands of verified merchants directly
                  with customers across Africa and the global diaspora.
                </Text>

                <Box pt="xs">
                  <Anchor href="#how-it-works" c="#C65D3A" fw={600} style={{ textDecoration: 'none' }}>
                    Learn our story →
                  </Anchor>
                </Box>
              </Stack>
            </Grid.Col>

            {/* Right Column: 4 Product Showcase Grid Tiles */}
            <Grid.Col span={{ base: 12, md: 6 }}>
              <SimpleGrid cols={2} spacing="sm">
                {photos.map((photo, index) => (
                  <Box
                    key={index}
                    bg="var(--bg-card)"
                    style={{
                      borderRadius: 16,
                      aspectRatio: '1',
                      position: 'relative',
                      overflow: 'hidden',
                      border: '1px solid var(--border-color)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    }}
                  >
                    <Image
                      src={photo.image}
                      alt={photo.label}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <Box
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
                        padding: '24px 12px 12px 12px',
                      }}
                    >
                      <Text size="xs" fw={700} c="white" ta="center">
                        {photo.label}
                      </Text>
                    </Box>
                  </Box>
                ))}
              </SimpleGrid>
            </Grid.Col>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
