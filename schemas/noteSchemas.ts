import { z } from 'zod';

const titleSchema = z.string().trim().min(
    3,
    'El título debe tener al menos 3 caracteres'
);

export const noteSchema = z.object({
    title: titleSchema,
    content: z.string().trim().min(
        1,
        'El contenido no puede estar vacío'
    ),
});

export const checklistSchema = z.object({
    title: titleSchema,
    items: z.array(
        z.string().trim().min(1, 'La tarea no puede estar vacía')
    ).min(1, 'Añade al menos una tarea'),
});

export const ideaSchema = z.object({
    title: titleSchema,
    tags: z.array(
        z.string().trim().min(1, 'La etiqueta no puede estar vacía')
    ),
    color: z.string().regex(
        /^#[0-9A-Fa-f]{6}$/,
        'Selecciona un color válido'
    ),
});