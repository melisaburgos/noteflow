import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { spacing } from '../../../constants/theme';
import { useNotesStore } from '../../../store/notesStore';
import NoteCard from '../../../components/items/NoteCard';

export default function NotasScreen() {
    const theme = useTheme();
    const router = useRouter();

    const notes = useNotesStore((state) => state.notes);

    return (
        <View style={[
            styles.container,
            { backgroundColor: theme.colors.background },
        ]}>
            <Text variant="headlineMedium">Mis notas</Text>

            <View style={styles.list}>
                <FlashList
                    data={notes}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <NoteCard
                            note={item}
                            onPress={() => router.push(`/notas/${item.id}`)}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{ height: spacing.md }} />
                    )}
                    ListEmptyComponent={
                        <Text>Todavía no tienes notas.</Text>
                    }
                />
            </View>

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
        padding: spacing.md,
        gap: spacing.md,
    },
    list: {
        flex: 1,
    },
});