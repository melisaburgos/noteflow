import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { spacing } from '../../../constants/theme';
import { useNotesStore } from '../../../store/notesStore';
import ChecklistCard from '../../../components/items/ChecklistCard';

export default function ChecklistsScreen() {
    const theme = useTheme();
    const router = useRouter();

    const checklists = useNotesStore((state) => state.checklists);

    return (
        <View style={[
            styles.container,
            { backgroundColor: theme.colors.background },
        ]}>
            <Text variant="headlineMedium">Mis tareas</Text>

            <View style={styles.list}>
                <FlashList
                    data={checklists}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ChecklistCard
                            checklist={item}
                            onPress={() => router.push(`/checklists/${item.id}`)}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{ height: spacing.md }} />
                    )}
                    ListEmptyComponent={
                        <Text>Todavía no tienes tareas.</Text>
                    }
                />
            </View>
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