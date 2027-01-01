import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { spacing } from '../constants/theme';

export default function NuevaNotaScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <Text variant="headlineMedium">
                Nueva nota
            </Text>

            <Button
                mode="contained"
                onPress={() => router.back()}
            >
                Cancelar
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