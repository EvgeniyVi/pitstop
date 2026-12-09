import { createTheme, MantineColorsTuple } from '@mantine/core';

const pitstopOrange: MantineColorsTuple = [
  '#fff0e9',
  '#ffe0d2',
  '#ffc0a4',
  '#ff9d72',
  '#ff8048',
  '#ff6d2d',
  '#ff5a1f', // основной акцент [6]
  '#e34912',
  '#ca3f0d',
  '#b13305',
];

const asphaltDark: MantineColorsTuple = [
  '#f1f3f5',
  '#d5d9e0',
  '#a6aebb',
  '#788294',
  '#525b6d',
  '#3a4150',
  '#252a34', // границы карточек
  '#15181e', // фон карточек (Paper)
  '#0d0f12', // фон страницы
  '#08090b',
];

export const pitstopTheme = createTheme({
  primaryColor: 'pitstopOrange',
  defaultRadius: 'md',
  colors: {
    pitstopOrange,
    dark: asphaltDark,
  },
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  fontFamilyMonospace: 'JetBrains Mono, ui-monospace, SFMono-Regular, monospace',
  components: {
    Paper: {
      defaultProps: {
        withBorder: true,
        bg: 'dark.7',
      },
    },
    Button: {
      defaultProps: {
        radius: 'md',
      },
    },
  },
});
