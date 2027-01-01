import { Tabs } from 'expo-router';
import { useTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
    const theme = useTheme();

    return (
        <Tabs
            screenOptions={{
               headerShown: false, 
                tabBarActiveTintColor: theme.colors.primary,
                tabBarStyle: {
                    backgroundColor: theme.colors.surface,
                },
                headerStyle: {
                    backgroundColor: theme.colors.surface,
                },
                headerTintColor: theme.colors.onSurface,
            }}
        >
            <Tabs.Screen
                name="notas"
                options={{
                    title: 'Notas',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="document-text-outline"
                            size={size}
                            color={typeof color === 'string' ? color : theme.colors.primary}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="checklists"
                options={{
                    title: 'Tareas',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="checkbox-outline"
                            size={size}
                            color={typeof color === 'string' ? color : theme.colors.primary}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="ideas"
                options={{
                    title: 'Ideas',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="bulb-outline"
                            size={size}
                          color={typeof color === 'string' ? color : theme.colors.primary}  
                        />
                    ),
                }}
            />
        </Tabs>
    );
}