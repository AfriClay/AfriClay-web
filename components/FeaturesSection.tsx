'use client';

import {
  Box,
  Container,
  Title,
  SimpleGrid,
  Card,
  ThemeIcon,
  Text,
} from '@mantine/core';
import { useIntersection, useReducedMotion } from '@mantine/hooks';
import { useEffect, useState } from 'react';

const features = [
  {
    icon: '📱',
    title: 'Mobile-First App',
    copy: 'Built for Android-first environments. Lightweight, battery-efficient, and super fast on 3G and 4G networks across Africa.',
  },
  {
    icon: '💰',
    title: 'Africlay Wallet',
    copy: 'Top up seamlessly with M-Pesa, Airtel Money, or cards. Sellers receive automated payouts immediately upon confirmed delivery.',
  },
  {
    icon: '🚚',
    title: 'Live Delivery Tracking',
    copy: 'End-to-end milestone visibility. Track your shipment in real-time from farm/workshop dispatch straight to your door.',
  },
  {
    icon: '✅',
    title: 'Verified Sellers',
    copy: 'Every single vendor undergoes mandatory business and identity verification. Seller trust ratings and order history are always public.',
  },
  {
    icon: '🌍',
    title: 'Cross-Border Delivery',
    copy: 'Frictionless international shipping connecting African nations seamlessly, as well as global diaspora buyers worldwide.',
  },
  {
    icon: '⭐',
    title: 'Ratings & Reviews',
    copy: '100% verified authentic customer feedback. Only real buyers who completed a transaction can leave star ratings and seller reviews.',
  },
];

function StaggeredCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const reducedMotion = useReducedMotion();
  const { ref, entry } = useIntersection({ threshold: 0.15 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (entry?.isIntersecting) {
      if (reducedMotion) {
        setVisible(true);
      } else {
        const timer = setTimeout(() => {
          setVisible(true);
        }, 50 * index);
        return () => clearTimeout(timer);
      }
    }
  }, [entry, index, reducedMotion]);

  const style = reducedMotion
    ? { borderColor: '#222' }
    : {
        borderColor: '#222',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      };

  return (
    <Card ref={ref} style={style} bg="#1A1A1A" p="xl" radius="lg" withBorder>
      <ThemeIcon size="lg" variant="light" color="africlayClay" mb="md" radius="md">
        <Text size="md">{feature.icon}</Text>
      </ThemeIcon>
      <Text fw={700} c="white" size="md" mb="xs">
        {feature.title}
      </Text>
      <Text c="#CCCCCC" size="sm" style={{ lineHeight: 1.6 }}>
        {feature.copy}
      </Text>
    </Card>
  );
}

export function FeaturesSection() {
  return (
    <Box id="features" component="section" bg="#0D0D0D" py={80}>
      <Container size="lg">
        <Title
          order={2}
          c="white"
          ta="center"
          style={{
            fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
          }}
        >
          Built for Africa. Built for You.
        </Title>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg" mt="xl">
          {features.map((feature, idx) => (
            <StaggeredCard key={feature.title} feature={feature} index={idx} />
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
