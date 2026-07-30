'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Stack,
  Title,
  Text,
  TextInput,
  Textarea,
  Select,
  Button,
  Group,
  Card,
  Accordion,
  Tooltip,
  ActionIcon,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useClipboard } from '@mantine/hooks';
import { useFadeIn } from '@/hooks/useFadeIn';

// Custom Premium SVG Icons
const IconMail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const IconPhone = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const IconWhatsApp = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.5 8.5 0 0 1-7.6-4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const IconMapPin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconClock = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconCopy = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
  </svg>
);

const IconCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export function ContactSection() {
  const { ref: headerRef, style: headerStyle } = useFadeIn(0.1);
  const { ref: bodyRef, style: bodyStyle } = useFadeIn(0.15);
  const { ref: faqRef, style: faqStyle } = useFadeIn(0.15);

  const emailClipboard = useClipboard({ timeout: 2000 });
  const phoneClipboard = useClipboard({ timeout: 2000 });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
    validate: {
      name: (value) => (value.trim().length > 0 ? null : 'Name is required'),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email address'),
      subject: (value) => (value ? null : 'Please select a subject'),
      message: (value) => (value.trim().length >= 10 ? null : 'Message must be at least 10 characters long'),
    },
  });

  const handleFormSubmit = async () => {
    const validation = form.validate();
    if (validation.hasErrors) return;

    setLoading(true);
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const contactEmail = 'africlaymarket@gmail.com';
  const contactPhone = '+254725506583';

  return (
    <Box component="section" bg="var(--bg-page)" py={80}>
      <Container size="lg">
        {/* Header Section */}
        <Box ref={headerRef} style={{ ...headerStyle, textAlign: 'center' }} mb={60}>
          <Text
            style={{ textTransform: 'uppercase', letterSpacing: '0.15em' }}
            c="#C65D3A"
            size="xs"
            fw={700}
            mb="xs"
          >
            Contact Us
          </Text>
          <Title
            order={1}
            c="var(--text-primary)"
            style={{
              fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
              fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
              lineHeight: 1.15,
              maxWidth: 700,
              margin: '0 auto 20px auto',
            }}
          >
            We&apos;re Here to Connect and Help
          </Title>
          <Text c="var(--text-secondary)" size="lg" style={{ maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Have questions about buying, selling, or partnering with AfriClay Market? Write to us, call us, or chat directly via WhatsApp.
          </Text>
        </Box>

        {/* Main Columns: Grid */}
        <Box ref={bodyRef} style={bodyStyle}>
          <Grid gap={{ base: 'xl', md: 50 }} align="stretch">
            {/* Left Column: Contact Cards */}
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap="md" h="100%">
                {/* Email Card */}
                <Card
                  withBorder
                  p="xl"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  className="contact-info-card"
                >
                  <Group align="flex-start" wrap="nowrap" gap="md">
                    <Box style={{ color: '#C65D3A', marginTop: 4 }}>
                      <IconMail />
                    </Box>
                    <Stack gap={4} style={{ flex: 1 }}>
                      <Text size="sm" c="var(--text-secondary)" fw={700}>
                        Email Us
                      </Text>
                      <Text
                        component="a"
                        href={`mailto:${contactEmail}`}
                        fw={600}
                        size="md"
                        c="var(--text-primary)"
                        style={{ textDecoration: 'none', wordBreak: 'break-all' }}
                      >
                        {contactEmail}
                      </Text>
                      <Text size="xs" c="var(--text-secondary)">
                        We respond to all emails within 24 hours.
                      </Text>
                    </Stack>
                    <Tooltip label={emailClipboard.copied ? 'Copied!' : 'Copy Email'} position="left" withArrow>
                      <ActionIcon
                        variant="light"
                        color={emailClipboard.copied ? 'teal' : 'gray'}
                        onClick={() => emailClipboard.copy(contactEmail)}
                        radius="md"
                        size="md"
                        aria-label="Copy Email"
                      >
                        {emailClipboard.copied ? <IconCheck /> : <IconCopy />}
                      </ActionIcon>
                    </Tooltip>
                  </Group>
                </Card>

                {/* Phone Card */}
                <Card
                  withBorder
                  p="xl"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  className="contact-info-card"
                >
                  <Group align="flex-start" wrap="nowrap" gap="md">
                    <Box style={{ color: '#C65D3A', marginTop: 4 }}>
                      <IconPhone />
                    </Box>
                    <Stack gap={4} style={{ flex: 1 }}>
                      <Text size="sm" c="var(--text-secondary)" fw={700}>
                        Call Official Line
                      </Text>
                      <Text
                        component="a"
                        href={`tel:${contactPhone}`}
                        fw={600}
                        size="md"
                        c="var(--text-primary)"
                        style={{ textDecoration: 'none' }}
                      >
                        {contactPhone}
                      </Text>
                      <Text size="xs" c="var(--text-secondary)">
                        Available Mon - Fri, 9:00 AM - 6:00 PM (EAT).
                      </Text>
                    </Stack>
                    <Tooltip label={phoneClipboard.copied ? 'Copied!' : 'Copy Phone'} position="left" withArrow>
                      <ActionIcon
                        variant="light"
                        color={phoneClipboard.copied ? 'teal' : 'gray'}
                        onClick={() => phoneClipboard.copy(contactPhone)}
                        radius="md"
                        size="md"
                        aria-label="Copy Phone"
                      >
                        {phoneClipboard.copied ? <IconCheck /> : <IconCopy />}
                      </ActionIcon>
                    </Tooltip>
                  </Group>
                </Card>

                {/* WhatsApp Card */}
                <Card
                  withBorder
                  p="xl"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  className="contact-info-card"
                >
                  <Group align="flex-start" wrap="nowrap" gap="md">
                    <Box style={{ color: '#1F6F43', marginTop: 4 }}>
                      <IconWhatsApp />
                    </Box>
                    <Stack gap={4} style={{ flex: 1 }}>
                      <Text size="sm" c="var(--text-secondary)" fw={700}>
                        WhatsApp Chat
                      </Text>
                      <Text size="sm" c="var(--text-secondary)">
                        Chat with our customer service team instantly for quick answers.
                      </Text>
                      <Box mt="xs">
                        <Button
                          component="a"
                          href={`https://wa.me/${contactPhone.replace('+', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          color="africlayForest"
                          size="xs"
                          radius="xl"
                          leftSection={<IconWhatsApp />}
                        >
                          Start WhatsApp Chat
                        </Button>
                      </Box>
                    </Stack>
                  </Group>
                </Card>

                {/* Office Details */}
                <Card
                  withBorder
                  p="xl"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    flex: 1,
                  }}
                >
                  <Stack gap="lg">
                    <Group align="flex-start" wrap="nowrap" gap="md">
                      <Box style={{ color: '#C65D3A', marginTop: 2 }}>
                        <IconMapPin />
                      </Box>
                      <Stack gap={2}>
                        <Text size="sm" c="var(--text-secondary)" fw={700}>
                          Nairobi Office
                        </Text>
                        <Text size="sm" c="var(--text-primary)" fw={600}>
                          Nairobi, Kenya
                        </Text>
                      </Stack>
                    </Group>

                    <Group align="flex-start" wrap="nowrap" gap="md">
                      <Box style={{ color: '#C65D3A', marginTop: 2 }}>
                        <IconClock />
                      </Box>
                      <Stack gap={2}>
                        <Text size="sm" c="var(--text-secondary)" fw={700}>
                          Business Hours
                        </Text>
                        <Text size="sm" c="var(--text-primary)" fw={600}>
                          Monday – Friday: 9:00 AM – 6:00 PM (EAT)
                        </Text>
                      </Stack>
                    </Group>
                  </Stack>
                </Card>
              </Stack>
            </Grid.Col>

            {/* Right Column: Contact Form */}
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Card
                withBorder
                p={{ base: 'lg', sm: 'xl' }}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {submitted ? (
                  <Stack align="center" gap="md" py={40} style={{ textAlign: 'center' }}>
                    <Box
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(31, 111, 67, 0.1)',
                        color: '#1F6F43',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </Box>
                    <Title order={3} c="var(--text-primary)" style={{ fontFamily: 'var(--font-display), Space Grotesk, sans-serif' }}>
                      Message Sent Successfully!
                    </Title>
                    <Text c="var(--text-secondary)" size="sm" style={{ maxWidth: 400, lineHeight: 1.6 }}>
                      Thank you for reaching out to AfriClay Market. A member of our support team will get in touch with you at <strong>{form.values.email}</strong> shortly.
                    </Text>
                    <Button
                      variant="outline"
                      color="africlayClay"
                      onClick={() => {
                        form.reset();
                        setSubmitted(false);
                      }}
                      mt="md"
                    >
                      Send Another Message
                    </Button>
                  </Stack>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); handleFormSubmit(); }}>
                    <Stack gap="md">
                      <Title order={3} c="var(--text-primary)" style={{ fontFamily: 'var(--font-display), Space Grotesk, sans-serif' }}>
                        Send us a Message
                      </Title>
                      <Text c="var(--text-secondary)" size="xs">
                        Fields marked with * are required. We never share your data.
                      </Text>

                      <Grid gap="md">
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            required
                            label="Full Name"
                            placeholder="Your full name"
                            autoComplete="name"
                            {...form.getInputProps('name')}
                            styles={{
                              input: {
                                backgroundColor: 'var(--bg-page)',
                                borderColor: form.errors.name ? '#C65D3A' : 'var(--border-color)',
                                color: 'var(--text-primary)',
                              },
                            }}
                          />
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            required
                            label="Email Address"
                            placeholder="your.email@example.com"
                            autoComplete="email"
                            {...form.getInputProps('email')}
                            styles={{
                              input: {
                                backgroundColor: 'var(--bg-page)',
                                borderColor: form.errors.email ? '#C65D3A' : 'var(--border-color)',
                                color: 'var(--text-primary)',
                              },
                            }}
                          />
                        </Grid.Col>
                      </Grid>

                      <Grid gap="md">
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            label="Phone Number"
                            placeholder="+254..."
                            autoComplete="tel"
                            {...form.getInputProps('phone')}
                            styles={{
                              input: {
                                backgroundColor: 'var(--bg-page)',
                                borderColor: 'var(--border-color)',
                                color: 'var(--text-primary)',
                              },
                            }}
                          />
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <Select
                            required
                            label="Inquiry Subject"
                            placeholder="Select subject"
                            data={[
                              { value: 'general', label: 'General Inquiry' },
                              { value: 'seller', label: 'Become a Seller' },
                              { value: 'buyer', label: 'Buyer Support' },
                              { value: 'partnership', label: 'Partnership & Collaboration' },
                              { value: 'other', label: 'Other' },
                            ]}
                            {...form.getInputProps('subject')}
                            styles={{
                              input: {
                                backgroundColor: 'var(--bg-page)',
                                borderColor: form.errors.subject ? '#C65D3A' : 'var(--border-color)',
                                color: 'var(--text-primary)',
                              },
                              dropdown: {
                                backgroundColor: 'var(--bg-card)',
                                borderColor: 'var(--border-color)',
                              },
                            }}
                          />
                        </Grid.Col>
                      </Grid>

                      <Textarea
                        required
                        label="Your Message"
                        placeholder="Please describe how we can assist you..."
                        minRows={4}
                        {...form.getInputProps('message')}
                        styles={{
                          input: {
                            backgroundColor: 'var(--bg-page)',
                            borderColor: form.errors.message ? '#C65D3A' : 'var(--border-color)',
                            color: 'var(--text-primary)',
                          },
                        }}
                      />

                      <Button
                        type="submit"
                        color="africlayClay"
                        loading={loading}
                        size="md"
                        radius="xl"
                        fullWidth
                        mt="xs"
                        style={{
                          height: 48,
                          transition: 'transform 0.1s ease',
                        }}
                        className="form-submit-button"
                      >
                        Submit Inquiry
                      </Button>
                    </Stack>
                  </form>
                )}
              </Card>
            </Grid.Col>
          </Grid>
        </Box>

        {/* FAQ Section */}
        <Box ref={faqRef} style={faqStyle} mt={100}>
          <Stack align="center" gap="xs" mb={40} style={{ textAlign: 'center' }}>
            <Title
              order={2}
              c="var(--text-primary)"
              style={{
                fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              }}
            >
              Frequently Asked Questions
            </Title>
            <Text c="var(--text-secondary)" size="sm" style={{ maxWidth: 500 }}>
              Quick answers to common questions about AfriClay Market.
            </Text>
          </Stack>

          <Card
            withBorder
            p="md"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
              maxWidth: 800,
              margin: '0 auto',
            }}
          >
            <Accordion
              variant="separated"
              styles={{
                item: {
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  marginBottom: '10px',
                  overflow: 'hidden',
                },
                control: {
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  padding: '16px 20px',
                  '&:hover': {
                    backgroundColor: 'rgba(198, 93, 58, 0.05)',
                  },
                },
                content: {
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  padding: '0 20px 20px 20px',
                  fontSize: '14px',
                },
              }}
            >
              <Accordion.Item value="become-seller">
                <Accordion.Control>How do I become a seller on AfriClay Market?</Accordion.Control>
                <Accordion.Panel>
                  To become a seller, click on the &quot;For Sellers&quot; page or download the AfriClay Market app from the App Store or Google Play. You can sign up as a merchant, submit verification documents (such as government ID, business license, and proof of address), and start uploading your products once approved.
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item value="shipping">
                <Accordion.Control>How is shipping and delivery handled?</Accordion.Control>
                <Accordion.Panel>
                  We partner with leading regional and international courier services to fulfill deliveries. Once a buyer places an order, the seller ships the item to our regional fulfillment hub, where it undergoes inspection before being dispatched to the destination. Full end-to-end milestone tracking is available in the app.
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item value="payments">
                <Accordion.Control>What payment methods are supported?</Accordion.Control>
                <Accordion.Panel>
                  AfriClay supports safe, secure payments including major Credit/Debit Cards (Visa, Mastercard), Mobile Money (M-Pesa, Orange Money, MTN Mobile Money), and local bank transfers. Funds are held securely in escrow and only released to sellers once the buyer confirms delivery.
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item value="support">
                <Accordion.Control>How do I get support for an ongoing order?</Accordion.Control>
                <Accordion.Panel>
                  For ongoing orders, we recommend checking your order status inside the app. If you need immediate assistance, you can start a chat with customer support directly from the order details page, click on the WhatsApp chat option above, or email our support team at africlaymarket@gmail.com with your Order ID.
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Card>
        </Box>
      </Container>

      {/* Custom Hover/Interactive CSS */}
      <style jsx global>{`
        .contact-info-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
        }
        .form-submit-button:active {
          transform: scale(0.98);
        }
      `}</style>
    </Box>
  );
}
