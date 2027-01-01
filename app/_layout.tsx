import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme } from '../constants/theme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.surface,
            },
          headerTintColor: theme.colors.onSurface,
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
       <Stack.Screen
  name="index"
  options={{ headerShown: false }}
/>

<Stack.Screen
  name="(tabs)"
  options={{ headerShown: false }}
/>
 <Stack.Screen
    name="nueva-nota"
    options={{
        presentation: 'modal',
        title: 'Nueva nota',
    }}
/>
      </Stack>
    </PaperProvider>
  );
}
