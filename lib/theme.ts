import { createTheme, MantineColorsTuple } from '@mantine/core';

const africlayClay: MantineColorsTuple = [
  '#fbf0eb',
  '#f5d5c9',
  '#eea78e',
  '#e67a53',
  '#dc5422',
  '#C65D3A',
  '#a2492b',
  '#7f371f',
  '#5c2514',
  '#3d1509',
];

const africlayForest: MantineColorsTuple = [
  '#e8f3ec',
  '#c5dfcd',
  '#9bc6a9',
  '#70ac84',
  '#469260',
  '#1F6F43',
  '#185634',
  '#124027',
  '#0c2b1a',
  '#06170d',
];

const africlayGold: MantineColorsTuple = [
  '#fbf7e8',
  '#f3e9bc',
  '#edd98e',
  '#e7c85e',
  '#dfb72f',
  '#D4A017',
  '#aa7f0f',
  '#826008',
  '#5a4103',
  '#342500',
];

export const theme = createTheme({
  primaryColor: 'africlayClay',
  colors: {
    africlayClay,
    africlayForest,
    africlayGold,
  },
  fontFamily: 'var(--font-body), Inter, sans-serif',
  headings: {
    fontFamily: 'var(--font-display), Space Grotesk, sans-serif',
    fontWeight: '700',
  },
  defaultRadius: 'md',
  components: {
    Button: {
      defaultProps: { radius: 'xl' },
    },
    Card: {
      defaultProps: { radius: 'lg' },
    },
  },
});
