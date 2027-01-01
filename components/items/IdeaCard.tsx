import { View, StyleSheet } from 'react-native';
import { Card, Chip } from 'react-native-paper';
import type { IdeaNote } from '../../types';
import { spacing } from '../../constants/theme';

interface IdeaCardProps {
    idea: IdeaNote;
    onPress: () => void;
}

export default function IdeaCard({ idea, onPress }: IdeaCardProps) {
    return (
        <Card
            onPress={onPress}
            style={{ backgroundColor: idea.color }}
        >
            <Card.Title title={idea.title} />

            <Card.Content>
                <View style={styles.tags}>
                    {idea.tags.map((tag, index) => (
                        <Chip key={index}>{tag}</Chip>
                    ))}
                </View>
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
});