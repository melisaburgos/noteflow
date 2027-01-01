import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { spacing } from '../../../constants/theme';
import { useNotesStore } from '../../../store/notesStore';
import IdeaCard from '../../../components/items/IdeaCard';

export default function IdeasScreen() {
    const theme = useTheme();
    const router = useRouter();

    const ideas = useNotesStore((state) => state.ideas);

    return (
        <View style={[
            styles.container,
            { backgroundColor: theme.colors.background },
        ]}>
            <Text variant="headlineMedium">Mis ideas</Text>

            <View style={styles.list}>
                <FlashList
                    data={ideas}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <IdeaCard
                            idea={item}
                            onPress={() => router.push(`/ideas/${item.id}`)}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{ height: spacing.md }} />
                    )}
                    ListEmptyComponent={
                        <Text>Todavía no tienes ideas.</Text>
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