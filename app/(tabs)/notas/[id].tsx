import { useLocalSearchParams } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { spacing } from '../../../constants/theme';

export default function NotaDetalleScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const theme = useTheme();

    return (
        <View
        style={[
            styles.container,
            { backgroundColor: theme.colors.background},
        ]}
        >
            <Text variant="headlineMedium">
              Detalle de nota
              </Text>

              <Text variant= "bodyLarge">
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