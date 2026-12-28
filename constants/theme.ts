import { Background } from 'expo-router/build/react-navigation/index.js';
import { Surface } from 'react-native-paper';
import {
    MD3LightTheme,
    MD3DarkTheme,
    configureFonts,
} from 'react-native-paper';

// Espaciados base
export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
};
// Escala tipográfica
export const typography = {
    caption: 12,
    small: 14,
    body: 16,
    subtitle: 20,
    title: 24,
    heading: 32,
};
const fonts = configureFonts({
  config: {
    bodySmall: { fontSize: typography.caption },
    bodyMedium: { fontSize: typography.small },
    bodyLarge: { fontSize: typography.body },
    titleMedium: { fontSize: typography.subtitle },
    titleLarge: { fontSize: typography.title },
    headlineLarge: { fontSize: typography.heading },
  },
});

// Tema claro
export const lightTheme = {
    ...MD3LightTheme,
    roundness: 12,
    fonts,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#6750A4' ,
        secondary: '#625B71',
        Background: '#F8F7FC',
        Surface: 'FFFFFF',
        onSurface: '#1D1B20',
        onBackground: '#1D1B20',
    },
};
// Tema oscuro
export const darkTheme = {
    ...MD3DarkTheme,
    roundness: 12,
    fonts,
    colors: {
        ...MD3DarkTheme.colors,
        primary: '#D0BCFF',
        secondary: '#CCC2DC',
        background: '#141218',
        Surface: '#211F26',
        onSurface: '#E6E1E5',
        onBackground: '#E6E1E5',
    },
};
