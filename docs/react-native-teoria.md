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