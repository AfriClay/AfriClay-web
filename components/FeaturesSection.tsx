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
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    title: 'Mobile-First App',
    copy: 'Built for Android-first environments. Lightweight, battery-efficient, and super fast on 3G and 4G networks across Africa.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="12" y1="10" x2="12" y2="10" />
        <path d="M16 8h2v2h-2zM2 10h4M22 14h-4v2h4z" />
      </svg>
    ),
    title: 'AfriClay Market Wallet',
    copy: 'Top up seamlessly with M-Pesa, Airtel Money, or cards. Sellers receive automated payouts immediately upon confirmed delivery.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Live Delivery Tracking',
    copy: 'End-to-end milestone visibility. Track your shipment in real-time from farm/workshop dispatch straight to your door.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 11 2 2 4-4" />
      </svg>
    ),
    title: 'Verified Sellers',
    copy: 'Every single vendor undergoes mandatory business and identity verification. Seller trust ratings and order history are always public.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: 'Cross-Border Delivery',
    copy: 'Frictionless international shipping connecting African nations seamlessly, as well as global diaspora buyers worldwide.',
  },
];

function StaggeredCard({
  feature,
  index,
}: {
  feature: typeof features[number];
  index: number;
}) {
  const { ref, entry } = useIntersection({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (entry?.isIntersecting) {
      const delay = index * 100;
      const timer = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(timer);
    }
  }, [entry, index, reducedMotion]);

  const style = reducedMotion
    ? { borderColor: 'var(--border-color)' }
    : {
        borderColor: 'var(--border-color)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      };

  return (
    <Card ref={ref} style={style} bg="var(--bg-card)" p="xl" radius="lg" withBorder>
      <ThemeIcon size="lg" variant="light" color="africlayClay" mb="md" radius="md">
        {feature.icon}
      </ThemeIcon>
      <Text fw={700} c="var(--text-primary)" size="md" mb="xs">
        {feature.title}
      </Text>
      <Text c="var(--text-secondary)" size="sm" style={{ lineHeight: 1.6 }}>
        {feature.copy}
      </Text>
    </Card>
  );
}

export function FeaturesSection() {
  return (
    <Box id="features" component="section" bg="var(--bg-page)" py={80}>
      <Container size="lg">
        <Title
          order={2}
          c="var(--text-primary)"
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
