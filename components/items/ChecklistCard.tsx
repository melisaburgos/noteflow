import { Card, Text, ProgressBar, useTheme } from 'react-native-paper';
import type { ChecklistNote } from '../../types';

interface ChecklistCardProps {
    checklist: ChecklistNote;
    onPress: () => void;
}

export default function ChecklistCard({
    checklist,
    onPress,
}: ChecklistCardProps) {
    const theme = useTheme();

    const total = checklist.items.length;

    const completed = checklist.items.filter(
        (item) => item.isCompleted
    ).length;

    const progress = total > 0 ? completed / total : 0;

    return (
        <Card onPress={onPress}>
            <Card.Title title={checklist.title} />

            <Card.Content>
                <Text variant="bodyMedium">
                    {completed} de {total} tareas completadas
                </Text>

                <ProgressBar
                    progress={progress}
                    color={theme.colors.primary}
                />
            </Card.Content>
        </Card>
    );
}