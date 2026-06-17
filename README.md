# Interview Exercise — React + TypeScript

Ejercicio técnico para evaluar conocimientos de React, TypeScript, Git y conceptos generales de desarrollo.

---

## Requisitos previos

- Node.js v18 o superior
- npm v9 o superior

---

## Setup inicial

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd interview-exercise
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el proyecto

```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`.

---

## Git — Crear tu rama de trabajo

Antes de empezar, creá una rama con tu nombre:

```bash
git checkout -b feature/interview-<tu-nombre>
```

Ejemplo:

```bash
git checkout -b feature/interview-juan
```

Una vez resuelto el ejercicio, commitear los cambios:

```bash
git add .
git commit -m "solve interview exercise"
```

---

## Ejercicio práctico — React

El proyecto está configurado y compila correctamente. Tu tarea es completar los `TODO` que encontrarás en los siguientes archivos:

### `src/components/ExampleComponent.tsx`

| # | Tarea |
|---|-------|
| TODO 1 | Crear una interfaz para las props del componente y recibir un booleano (`enabled`) |
| TODO 2 | Agregar un `useEffect` que haga `console.log` cada vez que la prop `enabled` cambie |
| TODO 3 | Mostrar un texto que indique si el componente está habilitado o no (ej: `"Estado: habilitado"` / `"Estado: deshabilitado"`) |

### `src/App.tsx`

| # | Tarea |
|---|-------|
| TODO | Reemplazar el valor fijo de `enabled` por un estado con `useState` |
| TODO | Enviar el estado como prop al componente `<ExampleComponent enabled={enabled} />` |
| TODO | Agregar un botón que alterne el valor de `enabled` entre `true` y `false` |

Al hacer clic en el botón, verificá en la consola del navegador que el `useEffect` de `ExampleComponent` se dispare cada vez que `enabled` cambie.

---

## Ejercicio teórico — Preguntas

Respondé las preguntas del archivo `src/Questions.txt`. Podés escribir tus respuestas directamente en ese archivo o en un documento aparte.

### Pregunta 1 — Performance

```ts
await getUser();
await getBalance();
await getTransactions();
await getCards();
```

La Home tarda 10 segundos. ¿Cómo investigarías el problema?

### Pregunta 2 — React Native / Expo

¿Qué diferencia hay entre una variable `EXPO_PUBLIC` y una variable de entorno normal?  
¿Qué es un OTA?

### Pregunta 3 — Seguridad

Tenemos una wallet autocustodia y necesitamos guardar la seed phrase.  
¿Cómo la almacenarías?

---

## Criterios de evaluación

### Práctico

- El proyecto debe compilar sin errores de TypeScript.
- Las props deben estar correctamente tipadas con una interfaz (ej: `ExampleProps`).
- Al alternar `enabled` desde `App.tsx`, el `useEffect` en `ExampleComponent` debe dispararse y loguear en consola.
- El array de dependencias del `useEffect` debe estar correctamente definido.
- El estado visual del componente debe reflejar el valor de la prop `enabled`.

### Teórico

- Capacidad de razonar sobre performance y paralelismo de requests.
- Conocimiento de variables de entorno en Expo y actualizaciones OTA.
- Criterio de seguridad para el almacenamiento de datos sensibles en dispositivos móviles.

---

## Estructura del proyecto

```
src/
  components/
    ExampleComponent.tsx   ← completar TODOs aquí
    ExampleComponent.css
  App.tsx                  ← completar TODOs aquí
  App.css
  Questions.txt            ← responder preguntas teóricas
  main.tsx
  index.css
```
