import { Card, Text } from 'react-native-paper';
import type { Note } from '../../types';

interface NoteCardProps {
    note: Note;
    onPress: () => void;
}

export default function NoteCard({ note, onPress }: NoteCardProps) {
    return (
        <Card onPress={onPress}>
            <Card.Title title={note.title} />

            <Card.Content>
                <Text variant="bodyMedium" numberOfLines={2}>
                    {note.content}
                </Text>
                <Text variant="bodySmall">
                    {note.createdAt.toLocaleDateString('es-ES')}
                </Text>
            </Card.Content>
        </Card>
    );
}