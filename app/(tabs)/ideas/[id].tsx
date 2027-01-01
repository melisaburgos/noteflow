import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router';
import { spacing } from '../../../constants/theme';

export default function IdeaDetalleScreen() {
    const theme = useTheme();
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <Text variant="headlineMedium">
                Detalle de idea
            </Text>

            <Text variant="bodyLarge">
                Identificador: {id}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.md,
    },
});