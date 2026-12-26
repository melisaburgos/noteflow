# NoteFlow - Configuración de herramientas de IA

## 1. Objetivo

El objetivo de esta actividad es proporcionar a las herramientas
de inteligencia artificial un contexto técnico persistente
del proyecto NoteFlow.

De esta manera, las herramientas podrán generar propuestas
de código coherentes con las tecnologías, la arquitectura,
las convenciones y los requisitos del proyecto.

## 2. Investigación de herramientas

### 2.1. Cursor

Cursor es un editor de código que integra inteligencia
artificial para generar, modificar y explicar código.

Permite establecer reglas específicas para cada proyecto.

Se ha creado el archivo `.cursorrules` en la raíz del
repositorio, siguiendo los requisitos de la actividad.

Aunque actualmente se recomienda utilizar `.cursor/rules/`,
se ha conservado el formato solicitado por el profesor.

### 2.2. Claude Code

Claude Code es un asistente de programación que puede
analizar archivos, explicar código y realizar modificaciones
en un proyecto.

Se ha creado el archivo `CLAUDE.md` para proporcionar
instrucciones persistentes sobre NoteFlow.

### 2.3. Gemini CLI

Gemini CLI permite utilizar inteligencia artificial desde
la terminal para analizar y desarrollar proyectos.

Se ha creado el archivo `GEMINI.md` para proporcionar
el contexto técnico y las convenciones del proyecto.

### 2.4. Codex

Codex es un asistente de desarrollo de software que permite
analizar, generar, modificar y revisar código.

Se ha creado el archivo `AGENTS.md` para definir las
instrucciones que debe seguir durante el desarrollo.

### 2.5. GitHub Copilot

GitHub Copilot es un asistente de programación integrado
en diferentes entornos de desarrollo.

Se ha creado el archivo `.github/copilot-instructions.md`
para establecer instrucciones personalizadas del repositorio.

## 3. Configuración aplicada

| Herramienta | Archivo |
|---|---|
| Cursor | .cursorrules |
| Claude Code | CLAUDE.md |
| Gemini CLI | GEMINI.md |
| Codex | AGENTS.md |
| GitHub Copilot | .github/copilot-instructions.md |

Todos los archivos comparten las mismas instrucciones
técnicas para evitar contradicciones entre herramientas.

## 4. Reglas para React Native y TypeScript

Las instrucciones establecidas incluyen:

- Utilizar React Native y TypeScript.
- Aplicar tipado estricto.
- Evitar el uso innecesario de any.
- Utilizar componentes funcionales y hooks.
- Utilizar PascalCase para componentes.
- Utilizar camelCase para variables y funciones.
- Crear componentes reutilizables.
- Separar la interfaz de la lógica de acceso a datos.
- Evitar elementos HTML propios del desarrollo web.
- Incorporar criterios de accesibilidad.
- Validar los datos introducidos por el usuario.
- Gestionar los errores correctamente.
- No utilizar LocalStorage.
- No instalar dependencias sin autorización.
- No exponer credenciales ni claves API.
- Respetar las funcionalidades definidas en docs/idea.md.

## 5. Justificación de las decisiones

Se ha decidido mantener instrucciones comunes para todas
las herramientas de inteligencia artificial con el objetivo
de garantizar la coherencia durante el desarrollo.

Esta configuración permite:

- Reducir la repetición de instrucciones.
- Mantener un estilo de código uniforme.
- Evitar propuestas incompatibles con React Native.
- Mejorar la organización y el mantenimiento del código.
- Reducir errores relacionados con la arquitectura.
- Facilitar la colaboración entre herramientas.
- Mantener el control humano sobre las decisiones técnicas.

La inteligencia artificial se utilizará como herramienta
de apoyo y aprendizaje, no como sustituto de la revisión
y validación del código.

## 6. Control de versiones

Los archivos de configuración se incorporan al repositorio
mediante una rama independiente asociada a la Issue
de configuración de herramientas de IA.

Los cambios se revisarán antes de integrarlos en main.

## 7. Validación de la configuración

Se han preparado los cinco archivos de instrucciones
persistentes en el repositorio.

La comprobación de que cada herramienta carga y respeta
sus instrucciones se realizará durante las pruebas de uso.

La creación de estos archivos no garantiza por sí sola
que todas las herramientas sigan siempre las reglas.

La estructura definitiva de la aplicación y el sistema
de persistencia se establecerán en las siguientes
actividades del proyecto.

## 8. Fuentes de documentación oficial

- Cursor:
  https://cursor.com/docs/context/rules

- Claude Code:
  https://code.claude.com/docs/en/overview

- Gemini CLI:
  https://geminicli.com/docs/cli/gemini-md/

- Codex:
  https://developers.openai.com/codex/guides/agents-md/

- GitHub Copilot:
  https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions

## 9. Conclusión

La configuración de instrucciones persistentes permite
establecer una base común de trabajo para las diferentes
herramientas de inteligencia artificial.

Con esta preparación, NoteFlow dispone de unas directrices
técnicas que ayudarán a mantener un desarrollo organizado,
coherente, seguro y adaptado a los requisitos del proyecto.

### 7.1. Prueba de Cursor / Grok Build

Se ha abierto el proyecto NoteFlow en el IDE y se ha
comprobado la presencia del archivo `.cursorrules`.

Se ha enviado un prompt para verificar el reconocimiento
automático de las instrucciones persistentes.

La prueba no ha podido completarse debido al límite
de uso de la cuenta gratuita.

La validación queda pendiente hasta que vuelva a estar
disponible el servicio de inteligencia artificial.

### 7.2. Prueba de GitHub Copilot

Se ha realizado una prueba desde Visual Studio Code
para comprobar el reconocimiento de las instrucciones
persistentes del proyecto NoteFlow.

GitHub Copilot ha identificado correctamente:

- El nombre y objetivo del proyecto.
- Las tecnologías React Native y TypeScript.
- Las convenciones PascalCase y camelCase.
- La estructura de carpetas propuesta.
- Las restricciones de seguridad y persistencia.
- La prohibición de utilizar LocalStorage.
- El archivo `.github/copilot-instructions.md`.

La herramienta ha indicado que reconoce automáticamente
el archivo de instrucciones, sin necesidad de adjuntarlo
manualmente.

El resultado de la prueba de reconocimiento del contexto
ha sido satisfactorio.

El cumplimiento de las reglas durante la generación de
código se comprobará en las siguientes fases del desarrollo.

## Validación de OpenAI Codex

**Fecha:** 26/12/2026.

Se instaló la extensión oficial de OpenAI Codex en Visual Studio Code y se inició sesión mediante una cuenta de ChatGPT.

Se realizó una prueba de reconocimiento de las instrucciones persistentes sin adjuntar manualmente el archivo `AGENTS.md`.

La herramienta identificó correctamente:

- El objetivo del proyecto NoteFlow.
- Las tecnologías seleccionadas.
- Las convenciones de nombres y estilo de código.
- La estructura de carpetas propuesta.
- Las restricciones de seguridad y persistencia.
- La metodología de trabajo mediante ramas de Git.

Codex indicó que reconoció automáticamente el archivo `AGENTS.md`, situado en la raíz del proyecto, y que completó el análisis sin generar código ni modificar archivos.

**Resultado:** validación satisfactoria de las instrucciones persistentes.

## Validación de Anthropic Claude

**Fecha:** 26/12/2026.

Se instaló la extensión oficial de Claude Code en Visual Studio Code. Sin embargo, la autenticación requiere una suscripción de pago o acceso mediante una API de pago.

Como alternativa gratuita, se creó un proyecto denominado NoteFlow en Claude.ai y se incorporó el contenido del archivo `CLAUDE.md` en las instrucciones persistentes del proyecto.

La herramienta identificó correctamente:

- El objetivo del proyecto.
- Las tecnologías seleccionadas.
- Las convenciones de nombres y estilo de código.
- La estructura de carpetas.
- Las restricciones de seguridad y persistencia.
- Las normas de trabajo y control de versiones.

**Resultado:** satisfactorio en la versión web.

**Limitaciones:** no se pudo validar la lectura automática del archivo `CLAUDE.md` desde Visual Studio Code debido a las restricciones del plan gratuito.

No se generó código durante la prueba.

## Validación de Gemini mediante Google Antigravity

**Fecha:** 26/12/2026.

Durante la configuración de Gemini Code Assist en Visual Studio Code, la autenticación se realizó correctamente. Sin embargo, la extensión indicó que ya no ofrecía soporte para cuentas individuales y recomendó migrar a Google Antigravity.

Como alternativa, se instaló Google Antigravity para macOS con Apple Silicon (M3), utilizando una cuenta personal de Google.

### Configuración realizada

- Vinculación con el repositorio local de NoteFlow.
- Selección de la rama correspondiente a la actividad T6.
- Configuración de permisos mediante la opción «Solicitar revisión».
- Validación del reconocimiento de las instrucciones del proyecto.

### Resultados obtenidos

- Reconocimiento automático de `GEMINI.md` y `AGENTS.md`, según la respuesta del asistente.
- Consulta de `README.md`, `docs/idea.md` y otros documentos técnicos.
- Identificación correcta de las tecnologías, arquitectura y convenciones de nombres.
- Reconocimiento de las restricciones de seguridad y persistencia.
- Identificación del flujo de trabajo mediante Git, GitHub Issues, ramas y Pull Requests.

### Conclusión

Google Antigravity constituye una alternativa funcional a Gemini Code Assist para trabajar con las instrucciones del proyecto NoteFlow.

La prueba se realizó con una solicitud exclusivamente de análisis, sin autorizar modificaciones de archivos, instalación de dependencias ni commits.