# NoteFlow - Instrucciones para GitHub Copilot

## Contexto del proyecto

NoteFlow es una aplicación móvil de gestión de notas dirigida
a estudiantes, profesionales y usuarios que necesitan organizar
información, ideas y apuntes.

## Tecnologías

- React Native.
- TypeScript.
- Git y GitHub para el control de versiones.
- Markdown para la documentación técnica.

No incorporar nuevas tecnologías sin justificación y aprobación.

## Funcionalidades principales

- Crear, visualizar, editar y eliminar notas.
- Buscar notas por título o contenido.
- Organizar notas mediante categorías.
- Almacenar información de forma persistente.
- Diseñar una interfaz intuitiva y adaptable.

## Convenciones de código

- Utilizar TypeScript con tipado estricto.
- Evitar el uso innecesario de any.
- Utilizar componentes funcionales y hooks de React.
- Utilizar PascalCase para los componentes.
- Utilizar camelCase para variables y funciones.
- Emplear nombres descriptivos y coherentes.
- Evitar la duplicación de código.
- Mantener funciones pequeñas y reutilizables.

## Arquitectura y estructura de carpetas

Separar las responsabilidades mediante una estructura organizada:

- components/: componentes reutilizables.
- screens/: pantallas de la aplicación.
- hooks/: hooks personalizados.
- services/: lógica de acceso a datos.
- types/: interfaces y tipos de TypeScript.
- utils/: funciones auxiliares.
- docs/: documentación del proyecto.

Respetar la estructura existente y no modificarla sin autorización.

## Seguridad y persistencia

- Validar los datos introducidos por el usuario.
- Gestionar correctamente los errores.
- No incluir contraseñas, tokens ni claves API en el código.
- No utilizar LocalStorage, ya que es una aplicación móvil.
- Respetar el mecanismo de persistencia que se defina.
- No eliminar datos existentes sin autorización.

## Diseño y accesibilidad

- Utilizar componentes compatibles con React Native.
- Evitar elementos HTML propios del desarrollo web.
- Mantener una interfaz coherente y adaptable.
- Incorporar etiquetas de accesibilidad cuando corresponda.
- Gestionar los estados de carga, error y ausencia de datos.

## Instrucciones para la inteligencia artificial

- Consultar README.md y docs/idea.md antes de generar código.
- Respetar los requisitos de cada actividad.
- Explicar los cambios y su finalidad.
- No inventar funcionalidades ni dependencias.
- No modificar archivos ajenos a la tarea actual.
- No implementar funcionalidades futuras sin autorización.
- Trabajar sobre la rama correspondiente a cada actividad.
- No realizar cambios directamente en main.
- Proponer pruebas para validar las funcionalidades.
- Mantener actualizada la documentación técnica.
