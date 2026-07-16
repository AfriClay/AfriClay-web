'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Stack,
  Title,
  Text,
  Group,
  TextInput,
  Button,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useFadeIn } from '@/hooks/useFadeIn';

export function NewsletterSection() {
  const { ref, style } = useFadeIn(0.15);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    initialValues: { email: '' },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v) ? null : 'Enter a valid email'),
    },
  });

  const handleSubmit = () => {
    const validation = form.validate();
    if (!validation.hasErrors) {
      setSubmitted(true);
    }
  };

  return (
    <Box id="newsletter" component="section" bg="#0D0D0D" py={80} style={{ borderTop: '1px solid #222' }}>
      <Container size="lg">
        <Box ref={ref} style={style}>
          <Stack style={{ maxWidth: 480, margin: '0 auto' }} align="center" gap="lg">
            <Title
              order={3}
              c="white"
              ta="center"
              style={{
                fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              }}
            >
              Be the First to Know
            </Title>

            <Text c="#CCCCCC" ta="center" size="md" style={{ lineHeight: 1.6 }}>
              Get early access updates, seller spotlights, and new product drops. No spam. Unsubscribe anytime.
            </Text>

            {submitted ? (
              <Text c="#2D7A2D" fw={700} size="lg" ta="center" pt="xs">
                You&apos;re on the list! ✓
              </Text>
            ) : (
              <Box w="100%">
                <Group gap="sm" wrap="nowrap">
                  <TextInput
                    placeholder="Your email address"
                    radius="xl"
                    size="md"
                    style={{ flex: 1 }}
                    {...form.getInputProps('email')}
                    styles={{
                      input: {
                        backgroundColor: '#1A1A1A',
                        borderColor: form.errors.email ? '#E87722' : '#333',
                        color: 'white',
                      },
                    }}
                  />
                  <Button
                    color="africlayClay"
                    radius="xl"
                    size="md"
                    onClick={handleSubmit}
                  >
                    Join the list
                  </Button>
                </Group>
              </Box>
            )}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
