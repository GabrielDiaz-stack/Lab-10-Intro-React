# Lab-10-Intro-React

To-Do List construida con React + TypeScript y Vite.

## Cómo ejecutar

```bash
cd todo-app-list
npm install
npm run dev
```

Abrir la URL que muestra Vite (normalmente `http://localhost:5173`).

- `npm run build`: compila TypeScript y genera la versión de producción.
- `npm run preview`: sirve la versión compilada.

## Funcionalidades (Parte 1)

### Persistencia en `localStorage`

El hook `src/hooks/useTasks.ts` inicializa el estado leyendo la clave
`todo-app-list.tasks.v1` de `localStorage` y guarda el arreglo completo cada vez que cambia
mediante `useEffect`.

- La lectura está dentro de un `try/catch`: si el dato no existe, está corrupto o el navegador
  bloquea el almacenamiento, la app arranca con una lista vacía en vez de fallar.
- `normalizeTask` valida cada objeto guardado, descarta entradas inválidas y convierte los IDs
  numéricos de versiones anteriores a string. También elimina IDs duplicados para evitar keys
  repetidas en React.
- Los IDs nuevos se generan con `crypto.randomUUID()` (con fallback), así que no se repiten aunque
  se agreguen tareas en el mismo milisegundo.
- Todas las operaciones usan actualizadores funcionales (`setTasks(previous => ...)`) para no
  perder cambios cuando ocurren varias acciones seguidas.

### Edición de tareas

Cada item tiene un botón "Editar" que reemplaza el texto por un `TextField` con autofoco.
`Enter` guarda, `Escape` cancela y el botón de guardar queda deshabilitado si el texto está vacío.
El texto se recorta (`trim`) antes de guardarse. Las actualizaciones también se persisten solas
por el `useEffect` del hook.

## Integración avanzada (Parte 2, opción D): librería UI + animaciones

### Librería UI

Se integró **Material UI (MUI v9)** junto con Emotion:

- `ThemeProvider` con un tema oscuro personalizado en `src/theme.ts` (paleta violeta/cian/verde,
  tipografía, bordes redondeados y estilos base de `Button`, `Paper` y `OutlinedInput`).
- `CssBaseline` normaliza los estilos y `GlobalStyles` aplica el fondo degradado fijo.
- Componentes usados: `AppBar`, `Toolbar`, `Container`, `Paper`, `Stack`, `TextField`, `Button`,
  `Checkbox`, `IconButton`, `Tooltip`, `Chip`, `Typography` e iconos de `@mui/icons-material`.
- El formulario usa `onSubmit`, por lo que presionar `Enter` en el input también agrega la tarea.
- Se eliminó la dependencia incorrecta `tailwind` (paquete de CQRS, no `tailwindcss`): el diseño
  ahora está cubierto por MUI.

### Animaciones con Framer Motion

Se instaló **Framer Motion v14** y se aplicó:

- Entrada escalonada (fade + desplazamiento vertical) del encabezado y del bloque de estadísticas.
- `AnimatePresence` + `motion.li` con `layout` en la lista: las tareas aparecen, salen hacia la
  derecha al eliminarlas y se reposicionan suavemente al marcarlas o editarlas.
- Animación de los contadores cuando cambia su valor y del botón "Limpiar completadas".
- Transiciones CSS adicionales en `sx` (hover de tarjetas, cambios de color y borde al completar).

### Estructura

```
todo-app-list/src/
├── App.tsx                 # layout, tema, encabezado y estadísticas
├── theme.ts                # tema de Material UI
├── types.ts                # interfaz Task
├── hooks/useTasks.ts       # estado, CRUD y persistencia
└── components/
    ├── TaskInput.tsx       # formulario para agregar tareas
    ├── TaskList.tsx        # lista animada y estado vacío
    └── TaskItem.tsx        # item con check, edición y borrado
```

También se corrigió el nombre del archivo de configuración de Vite (`vite.config.ts.ts` →
`vite.config.ts`) para que `@vitejs/plugin-react` se cargue y el Fast Refresh funcione, y se agregó
un `.gitignore` para excluir `node_modules`, `dist` y `.DS_Store`.
