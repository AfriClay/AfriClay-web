import { createTheme, MantineColorsTuple } from '@mantine/core';

const africlayClay: MantineColorsTuple = [
  '#fff4e6',
  '#ffe8cc',
  '#ffd09b',
  '#ffb765',
  '#ff9f38',
  '#E87722',
  '#d06310',
  '#b04f08',
  '#8f3d06',
  '#6e2d04',
];

const africlayForest: MantineColorsTuple = [
  '#e8f5e9',
  '#c8e6c9',
  '#a5d6a7',
  '#81c784',
  '#66bb6a',
  '#2D7A2D',
  '#256625',
  '#1e521e',
  '#173f17',
  '#102c10',
];

export const theme = createTheme({
  primaryColor: 'africlayClay',
  colors: {
    africlayClay,
    africlayForest,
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
