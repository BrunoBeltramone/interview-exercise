# Interview Exercise — React + TypeScript

Ejercicio técnico para evaluar conocimientos de React, TypeScript y Git.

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

## Ejercicio

El proyecto está configurado y compila correctamente. Tu tarea es completar los `TODO` que encontrarás en los siguientes archivos:

### `src/components/ExampleComponent.tsx`

| # | Tarea |
|---|-------|
| TODO 1 | Agregar `useEffect` al import de `'react'` |
| TODO 2 | Agregar estado `count` con `useState` |
| TODO 3 | Agregar un `useEffect` que loguee `"enabled changed"` cuando `enabled` cambie |
| TODO 4 | Mostrar el valor del contador en pantalla |
| TODO 5 | Agregar un botón que incremente `count` en 1 |
| TODO 6 | Mostrar si el componente está habilitado o no |

### `src/App.tsx`

| # | Tarea |
|---|-------|
| TODO | Reemplazar el valor fijo de `enabled` por un estado con `useState` |
| TODO | Agregar un botón que alterne el valor de `enabled` entre `true` y `false` |

---

## Criterios de evaluación

- El proyecto debe compilar sin errores de TypeScript.
- El contador debe incrementarse correctamente al hacer clic en el botón.
- Al alternar `enabled` desde `App.tsx`, el `useEffect` en `ExampleComponent` debe dispararse y loguear en consola.
- Las props deben estar correctamente tipadas con la interfaz `ExampleProps`.
- El array de dependencias del `useEffect` debe estar correctamente definido.

---

## Estructura del proyecto

```
src/
  components/
    ExampleComponent.tsx   ← completar TODOs aquí
    ExampleComponent.css
  App.tsx                  ← completar TODOs aquí
  App.css
  main.tsx
  index.css
```
