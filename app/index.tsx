import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { spacing } from '../constants/theme';

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text
        variant="headlineLarge"
        style={{
          color: theme.colors.primary,
          fontWeight: 'bold',
        }}
      >
        NoteFlow
      </Text>

      <Text variant="bodyLarge">
        Bienvenido a tu espacio de notas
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
    gap: spacing.sm,
  },
});