import { View, StyleSheet } from 'react-native';
import { Text, useTheme, Button } from 'react-native-paper';
import { spacing } from '../../../constants/theme';
import { useRouter } from 'expo-router';

export default function ChecklistsScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <View style={[
            styles.container,
            { backgroundColor: theme.colors.background},
        ]}>
            <Text variant="headlineMedium">Mis tareas</Text>
            <Button
    mode="contained"
    onPress={() => router.push('/checklists/1')}
>
    Abrir tarea de prueba
</Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.md,
        gap: spacing.md,

    },
});