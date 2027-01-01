import { View, StyleSheet } from 'react-native';
import { Text, useTheme, Button } from 'react-native-paper';
import { spacing } from '../../../constants/theme';
import { useRouter } from 'expo-router';

export default function NotasScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <View style={[
                 styles.container,
            { backgroundColor: theme.colors.background },
        ]}>
            <Text variant="headlineMedium">Mis notas</Text>
           <Button
    mode="contained"
    onPress={() => router.push('/notas/1')}
>
    Abrir nota de prueba
</Button> 
<Button
    mode="contained"
    onPress={() => router.push('/nueva-note')}
>
    Nueva nota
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