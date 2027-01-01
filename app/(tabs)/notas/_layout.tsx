import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function NotasLayout() {
    const theme = useTheme();

    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: theme.colors.surface,
                },
                headerTintColor: theme.colors.onSurface,
            }}
        >
            <Stack.Screen
                name="index"
                options={{ title: 'Notas' }}
            />

            <Stack.Screen
                name="[id]"
                options={{ title: 'Detalle de nota' }}
            />
        </Stack>
    );
}