// theme.js - all colours in one place so the whole app looks consistent.
// Colour meaning (as required by the brief): water = blue, calories = red, steps = green.

import { MD3LightTheme } from 'react-native-paper';

export const colors = {
  primary: '#00796B',     // teal - app bars, main buttons
  background: '#F2F4F5',  // light grey screen background
  card: '#FFFFFF',
  text: '#212121',
  subText: '#757575',
  error: '#D32F2F',
  steps: '#43A047',       // green
  calories: '#E53935',    // red
  water: '#1E88E5',       // blue
};

export const paperTheme = {
  ...MD3LightTheme,
  roundness: 12,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.water,
    background: colors.background,
    surface: colors.card,
    error: colors.error,
  },
};
