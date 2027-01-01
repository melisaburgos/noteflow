# Fundamentos de React Native

## 1. React Native frente al desarrollo nativo

React Native permite desarrollar aplicaciones móviles para
Android e iOS utilizando React, JavaScript y TypeScript.

A diferencia del desarrollo nativo tradicional, que utiliza
Kotlin o Java para Android y Swift para iOS, React Native
permite compartir gran parte del código entre plataformas.

En dispositivos móviles utiliza componentes nativos reales
como View, Text e Image, en lugar de renderizar HTML
dentro de un WebView.

## 2. Hilos de ejecución

React Native distribuye el trabajo entre diferentes hilos.

- JavaScript Thread: ejecuta la lógica de negocio y gran
  parte del trabajo de React.
- UI Thread: gestiona las vistas nativas y las operaciones
  relacionadas con la interfaz.

Bloquear el hilo de JavaScript puede provocar retrasos
en las interacciones y actualizaciones de la interfaz.

## 3. Metro Bundler

Metro es el empaquetador de JavaScript utilizado por
React Native.

Se encarga de resolver dependencias, transformar el código
y generar los paquetes necesarios para ejecutar la aplicación.

Durante el desarrollo permite recibir cambios de código
rápidamente mediante Fast Refresh.

## 4. Expo Go y Development Build

Expo Go permite probar aplicaciones rápidamente sin
compilar una aplicación nativa propia.

Sin embargo, dispone de un conjunto limitado de
bibliotecas nativas preinstaladas.

Development Build permite incorporar dependencias nativas
personalizadas y probar configuraciones más cercanas a
las de una aplicación de producción.

En NoteFlow utilizamos inicialmente Expo Go para
comprobar la configuración y el funcionamiento básico.

## 5. Validación inicial

Se ha comprobado correctamente la ejecución de NoteFlow en:

- Google Chrome mediante React Native Web.
- Emulador de Android 16 mediante Expo Go.

## Referencias

- https://reactnative.dev/docs/intro-react-native-components
- https://reactnative.dev/architecture/threading-model
- https://metrobundler.dev/docs/concepts/
- https://docs.expo.dev/develop/development-builds/faq/

## Revisión de dependencias

Se ha comprobado el código mediante `npx tsc --noEmit`,
sin detectar errores de TypeScript.

La auditoría de npm ha identificado tres avisos de
seguridad moderados relacionados con la dependencia
transitiva minimatch.

No se ha aplicado una actualización forzada porque
implicaría cambiar a una versión anterior de Expo.

Se revisarán estos avisos antes de publicar la aplicación.

## 7. Sistemas de diseño

Un sistema de diseño permite mantener la coherencia visual
de una aplicación mediante componentes reutilizables,
paletas de colores, tipografías y espaciados comunes.

### Comparativa de librerías UI

| Característica | Gluestack UI | React Native Paper |
|---|---|---|
| Diseño | Altamente personalizable | Material Design 3 |
| Estilos | Basados en Tailwind CSS | Temas configurables |
| Compatibilidad con Expo | Sí | Sí |
| Modo claro y oscuro | Sí | Sí |
| Curva de aprendizaje | Mayor | Menor |
| Configuración inicial | Más elaborada | Más sencilla |

### Justificación de la elección

Se ha seleccionado React Native Paper por su integración
con React Native y Expo, su facilidad de configuración
y la disponibilidad de componentes reutilizables basados
en Material Design 3.

Esta elección permite consolidar los conocimientos de
React Native antes de incorporar sistemas de diseño
más complejos como Gluestack UI.

### Implementación en NoteFlow

- Instalación de React Native Paper 5.15.5.
- Configuración de PaperProvider en app/_layout.tsx.
- Creación de constants/theme.ts.
- Centralización de colores, tipografía y espaciados.
- Implementación de los temas claro y oscuro.
- Detección automática de la apariencia mediante
  useColorScheme().
- Instalación de expo-system-ui.

### Validación

Se ha comprobado correctamente el funcionamiento
de los temas claro y oscuro tanto en el emulador
Android como en Google Chrome.

### Referencias

- https://gluestack.io/ui
- https://reactnativepaper.com/
- https://oss.callstack.com/react-native-paper/docs/guides/theming
- https://docs.expo.dev/develop/user-interface/color-themes/

## Navegación con Expo Router: Tabs, Stack y Modal

### Tabs (navegación por pestañas)

Permite cambiar entre las secciones principales de una aplicación
mediante una barra de navegación inferior.

En NoteFlow se utiliza para acceder a Notas, Tareas e Ideas.
Cada pestaña dispone de un icono descriptivo de @expo/vector-icons.

### Stack (navegación por pila)

Permite abrir pantallas sucesivas y regresar a la pantalla anterior.

En NoteFlow se utiliza para acceder al detalle de una nota,
una tarea o una idea mediante rutas dinámicas [id].tsx.

El identificador se obtiene mediante useLocalSearchParams.

### Modal (navegación modal)

Permite presentar una pantalla sobre la navegación actual
para realizar una acción específica.

En NoteFlow se utiliza la ruta nueva-note.tsx para preparar
la creación de nuevo contenido, sin abandonar el listado.

Se configura mediante presentation: 'modal' en el Stack principal.

### Justificación

La combinación de Tabs, Stack y Modal permite organizar
la navegación de forma intuitiva, mantener separadas las
secciones principales y facilitar el acceso a los detalles
y a la creación de contenido.

La navegación se ha comprobado en el emulador de Android.
El diseño utiliza los colores y espaciados del tema centralizado.

## Modelado de datos con TypeScript

### Interfaces y herencia

Las interfaces permiten definir la estructura de los datos
y detectar incompatibilidades de tipos durante el desarrollo.

En NoteFlow, la interfaz BaseNote contiene las propiedades
comunes: id, title, createdAt y updatedAt.

Las interfaces Note, ChecklistNote e IdeaNote utilizan
extends para heredar estas propiedades y añadir sus
características específicas.

ChecklistItem representa cada elemento de una lista de tareas.

### Tipos de unión (Union Types)

El tipo AnyNote permite representar cualquiera de los tres
tipos de contenido mediante el operador de unión:

```typescript
type AnyNote = Note | ChecklistNote | IdeaNote;
```

Esto permite reutilizar funciones que trabajan con distintos
tipos de notas sin duplicar código.

### Type Guards

Los Type Guards permiten identificar el tipo de un objeto
en tiempo de ejecución mediante la comprobación de propiedades.

```typescript
function isChecklistNote(note: AnyNote): note is ChecklistNote {
    return 'items' in note;
}
```

Si la comprobación devuelve true, TypeScript permite tratar
el objeto como ChecklistNote dentro de esa condición.

En NoteFlow se utilizan las propiedades content, items y tags
para distinguir los tres tipos de contenido según el modelo definido.

### Justificación

Este modelado permite mantener un código organizado,
reutilizable y tipado, facilitando la futura implementación
del estado global con Zustand y la persistencia de datos.

## Gestión de estado

### useState

Es un hook de React que permite gestionar el estado local
de un componente. Es adecuado para formularios, botones
y otros datos que no necesitan compartirse entre pantallas.

### Context API

Permite compartir datos entre componentes sin tener que
pasarlos manualmente mediante props.

Utiliza un Provider para proporcionar el estado a los
componentes que lo necesitan.

### Zustand

Es una librería de gestión de estado global que permite
compartir datos entre diferentes pantallas sin necesidad
de configurar un Provider propio.

Permite seleccionar partes concretas del estado para
reducir renderizaciones innecesarias.

### Comparación

| Característica | useState | Context API | Zustand |
|---|---|---|---|
| Estado local | Sí | No es su objetivo | No es su objetivo |
| Estado compartido | Limitado | Sí | Sí |
| Requiere Provider propio | No | Sí | No |
| Dependencia externa | No | No | Sí |

### Implementación en NoteFlow

Se ha creado store/notesStore.ts para centralizar el estado
de las notas, listas de tareas e ideas.

Se han implementado las funciones addNote, deleteNote y
toggleChecklistItem, respetando la inmutabilidad del estado
mediante los operadores de propagación, filter y map.

Se ha elegido Zustand por su sencillez y facilidad de
integración con TypeScript.

Actualmente los datos se mantienen en memoria.
La persistencia se implementará posteriormente con AsyncStorage.

## Rendimiento en listas

### FlatList y FlashList

FlatList es un componente de React Native que permite
representar listas de datos mediante virtualización.

FlashList es una biblioteca desarrollada por Shopify
que optimiza la representación de listas mediante
el reciclaje de componentes.

### Reciclaje de componentes

El reciclaje consiste en reutilizar los componentes
que dejan de estar visibles cuando el usuario se
desplaza por una lista.

En lugar de crear nuevos componentes continuamente,
FlashList reutiliza los existentes con nuevos datos.

Sus principales ventajas son:

- Menor consumo de memoria.
- Mayor fluidez durante el desplazamiento.
- Reducción de espacios en blanco durante el scroll.
- Mejor rendimiento potencial en listas extensas.

### Implementación en NoteFlow

Se ha instalado FlashList en su versión 2.3.3.

En versiones anteriores se utilizaba la propiedad
estimatedItemSize para estimar el tamaño de los elementos.
En la versión 2 este cálculo se realiza automáticamente.

Se han creado tres componentes reutilizables:

- NoteCard: título, contenido y fecha.
- ChecklistCard: título, contador y barra de progreso.
- IdeaCard: título, etiquetas y color de fondo.

Las tres pantallas utilizan FlashList para representar
los datos obtenidos del estado global de Zustand.

Se ha comprobado la visualización de las tarjetas
con datos temporales en el emulador Android.

### Referencia

https://shopify.github.io/flash-list/docs/v2-migration/

## Formularios y validación con Zod

### Formularios adaptativos

Se ha implementado un único formulario reutilizable en
`app/nueva-nota.tsx`, que adapta sus campos según el tipo
de elemento recibido mediante Expo Router:

- Notas: título y contenido.
- Tareas: título y campos dinámicos para añadir
  y eliminar tareas.
- Ideas: título, etiquetas y selector de colores.

### Validación con Zod

Se han definido esquemas de validación en
`schemas/noteSchemas.ts`.

El método `safeParse()` permite comprobar los datos
antes de guardarlos y mostrar los mensajes de error
debajo de los campos mediante HelperText.

### Gestión del teclado

Se utiliza KeyboardAvoidingView para evitar que el
teclado oculte los campos del formulario.

- iOS: padding.
- Android: height.

### Gestión del estado

Se han incorporado las funciones addChecklist y addIdea
al store de Zustand, manteniendo las funciones existentes.

Los datos se almacenan actualmente en memoria.
La persistencia mediante AsyncStorage se implementará
en la siguiente tarea.

### Compatibilidad de dependencias

Se han ajustado las versiones de React Native Worklets
y React Native Reanimated a las recomendadas por Expo
para resolver una incompatibilidad entre JavaScript
y la parte nativa de la aplicación.

## Persistencia de datos con AsyncStorage

### ¿Qué es AsyncStorage?

AsyncStorage es un sistema de almacenamiento local,
asíncrono y persistente que permite conservar los datos
aunque se cierre o se reinicie la aplicación.

### Integración con Zustand

Se ha incorporado el middleware persist al store de
Zustand utilizando createJSONStorage y AsyncStorage,
con la clave de almacenamiento noteflow-storage.

De esta forma, las notas, tareas e ideas se guardan
automáticamente en el dispositivo.

### Serialización de fechas

Al almacenar objetos Date en formato JSON, estos se
convierten en cadenas de texto.

Se utiliza la función reviver para recuperar createdAt
y updatedAt como objetos Date y mantener el correcto
funcionamiento de las tarjetas.

### Rehidratación del store

La rehidratación es el proceso mediante el cual Zustand
recupera los datos almacenados en AsyncStorage y
restaura el estado de la aplicación.

Como este proceso es asíncrono, se podría mostrar un
indicador de carga mediante ActivityIndicator de React
Native Paper hasta que persist.hasHydrated() indique
que la recuperación ha finalizado.

Para actualizar la interfaz al finalizar la rehidratación,
se utilizaría onFinishHydration junto con un estado
reactivo.

### Limitaciones de AsyncStorage

- No proporciona cifrado de los datos.
- Tiene limitaciones de capacidad de almacenamiento.
- Los datos se almacenan localmente en el dispositivo.
- No sincroniza información entre dispositivos.
- No debe utilizarse para almacenar contraseñas.

### Pruebas realizadas

- Creación y almacenamiento de notas, tareas e ideas.
- Recarga de la aplicación en el emulador Android.
- Cierre y reapertura de la aplicación.
- Recuperación de los datos almacenados.
- Comprobación del formato de las fechas.
- Verificación de TypeScript sin errores.