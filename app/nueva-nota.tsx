import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import {
  Button,
  TextInput,
  HelperText,
  useTheme,
  Text,
  Chip,
} from "react-native-paper";
import { useRouter, useLocalSearchParams, Stack } from "expo-router";
import { spacing } from "../constants/theme";
import {
  noteSchema,
  checklistSchema,
  ideaSchema,
} from "../schemas/noteSchemas";
import { useNotesStore } from "../store/notesStore";

export default function NuevaNotaScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type?: string }>();

  const noteType = type === "checklist" || type === "idea" ? type : "note";

  const addNote = useNotesStore((state) => state.addNote);
  const addChecklist = useNotesStore((state) => state.addChecklist);
  const addIdea = useNotesStore((state) => state.addIdea);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [items, setItems] = useState<string[]>([""]);
  const [tags, setTags] = useState("");
  const [color, setColor] = useState("#E8DDF8");

  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const showErrors = (
    issues: readonly {
      path: readonly PropertyKey[];
      message: string;
    }[],
  ) => {
    setErrors(
      Object.fromEntries(
        issues.map((issue) => [issue.path.join("."), issue.message]),
      ),
    );
  };

  const handleSave = () => {
    const now = new Date();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const baseNote = {
      id,
      createdAt: now,
      updatedAt: now,
    };

    if (noteType === "checklist") {
      const result = checklistSchema.safeParse({
        title,
        items,
      });

      if (!result.success) {
        showErrors(result.error.issues);
        return;
      }

      addChecklist({
        ...baseNote,
        title: result.data.title,
        items: result.data.items.map((text, index) => ({
          id: `${id}-${index}`,
          text,
          isCompleted: false,
        })),
      });
    } else if (noteType === "idea") {
      const result = ideaSchema.safeParse({
        title,
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        color,
      });

      if (!result.success) {
        showErrors(result.error.issues);
        return;
      }

      addIdea({
        ...baseNote,
        ...result.data,
      });
    } else {
      const result = noteSchema.safeParse({
        title,
        content,
      });

      if (!result.success) {
        showErrors(result.error.issues);
        return;
      }

      addNote({
        ...baseNote,
        ...result.data,
      });
    }

    setErrors({});
    router.back();
  };
  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen
        options={{
          title:
            noteType === "checklist"
              ? "Nueva tarea"
              : noteType === "idea"
                ? "Nueva idea"
                : "Nueva nota",
        }}
      />

      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          label="Título"
          mode="outlined"
          value={title}
          onChangeText={setTitle}
          error={!!errors.title}
        />

        <HelperText type="error" visible={!!errors.title}>
          {errors.title}
        </HelperText>

        {noteType === "note" && (
          <>
            <TextInput
              label="Contenido"
              mode="outlined"
              value={content}
              onChangeText={setContent}
              multiline
              style={{ height: 120 }}
              error={!!errors.content}
            />

            <HelperText type="error" visible={!!errors.content}>
              {errors.content}
            </HelperText>
          </>
        )}

        {noteType === "checklist" && (
          <>
            {items.map((item, index) => (
              <View key={index}>
                <TextInput
                  label={`Tarea ${index + 1}`}
                  mode="outlined"
                  value={item}
                  onChangeText={(text) =>
                    setItems((previous) =>
                      previous.map((value, i) => (i === index ? text : value)),
                    )
                  }
                  error={!!errors[`items.${index}`]}
                />

                <HelperText type="error" visible={!!errors[`items.${index}`]}>
                  {errors[`items.${index}`]}
                </HelperText>
              </View>
            ))}

            <HelperText type="error" visible={!!errors.items}>
              {errors.items}
            </HelperText>

            <Button
              mode="outlined"
              icon="plus"
              onPress={() => setItems([...items, ""])}
            >
              Añadir tarea
            </Button>

            {items.length > 1 && (
              <Button
                onPress={() => {
                  setItems((previous) => previous.slice(0, -1));
                  setErrors({});
                }}
              >
                Eliminar última tarea
              </Button>
            )}
          </>
        )}

        {noteType === "idea" && (
          <>
            <TextInput
              label="Etiquetas"
              mode="outlined"
              value={tags}
              onChangeText={setTags}
              placeholder="Estudios, DAM, Programación"
              error={!!errors.tags}
            />

            <HelperText type="error" visible={!!errors.tags}>
              {errors.tags}
            </HelperText>

            <Text variant="titleMedium">Seleccionar color</Text>

            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: spacing.sm,
              }}
            >
              {[
                { name: "Lila", hex: "#E8DDF8" },
                { name: "Rosa", hex: "#F5CFD8" },
                { name: "Verde", hex: "#C6E5D2" },
                { name: "Amarillo", hex: "#F6E5AF" },
              ].map((option) => (
                <Chip
                  key={option.hex}
                  selected={color === option.hex}
                  onPress={() => setColor(option.hex)}
                  style={{ backgroundColor: option.hex }}
                  textStyle={{ color: "#252125" }}
                >
                  {option.name}
                </Chip>
              ))}
            </View>

            <HelperText type="error" visible={!!errors.color}>
              {errors.color}
            </HelperText>
          </>
        )}

        <Button mode="contained" onPress={handleSave}>
          Guardar
        </Button>

        <Button mode="outlined" onPress={() => router.back()}>
          Cancelar
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: spacing.md,
    gap: spacing.sm,
  },
});
