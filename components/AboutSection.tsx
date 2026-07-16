'use client';

import {
  Box,
  Container,
  Grid,
  Stack,
  Text,
  Title,
  Anchor,
  SimpleGrid,
  Center,
} from '@mantine/core';
import { useFadeIn } from '@/hooks/useFadeIn';

const photos = [
  { label: 'African Handwoven Textiles & Fashion', emoji: '👗' },
  { label: 'Fresh Field Produce & Spices', emoji: '🌱' },
  { label: 'Handcrafted Sculptures & Pottery', emoji: '🎨' },
  { label: 'Organic Shea Butter & Skincare', emoji: '🌿' },
];

export function AboutSection() {
  const { ref, style } = useFadeIn(0.15);

  return (
    <Box id="about" component="section" bg="#F5F5F0" py={80}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Grid align="center" gap={{ base: 'xl', md: 50 }}>
            {/* Left Column: Mission & Vision */}
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="md">
                <Text
                  style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  c="#E87722"
                  size="xs"
                  fw={700}
                >
                  Who We Are
                </Text>

                <Title
                  order={2}
                  c="#1A1A1A"
                  style={{
                    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    lineHeight: 1.15,
                  }}
                >
                  Africa Makes the Best Things in the World. We Make Sure the World Knows It.
                </Title>

                <Text c="#333333" size="md" style={{ lineHeight: 1.7 }}>
                  Africlay was built on a single conviction: Africa produces incredible, world-class products —
                  from rich agricultural produce and handcrafted home decor to contemporary fashion and natural skincare.
                  Yet for decades, cross-border commerce across the continent remained fragmented and complex.
                </Text>

                <Text c="#333333" size="md" style={{ lineHeight: 1.7 }}>
                  We are bridging that gap. By empowering local producers with identity verification, integrated mobile wallet
                  payouts, and seamless cross-border fulfillment, Africlay connects thousands of verified merchants directly
                  with customers across Africa and the global diaspora.
                </Text>

                <Box pt="xs">
                  <Anchor href="#how-it-works" c="#E87722" fw={600} style={{ textDecoration: 'none' }}>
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
                    bg="#CCCCCC"
                    style={{
                      borderRadius: 16,
                      aspectRatio: '1',
                      position: 'relative',
                      overflow: 'hidden',
                      border: '1px solid rgba(0,0,0,0.08)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    }}
                  >
                    {/* Visual representation of African product category photos */}
                    <Center h="100%" p="md" bg="#EAEAE5">
                      <Stack gap="xs" align="center" ta="center">
                        <Text size="xl" style={{ fontSize: '2.5rem' }}>{photo.emoji}</Text>
                        <Text size="xs" fw={700} c="#333">
                          {photo.label}
                        </Text>
                      </Stack>
                    </Center>
                    {/* Product photo: {photo.label} */}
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
