---
titulo: To-Do List y Habit Tracker
resumen: App de productividad que junta una lista de tareas y un seguimiento de hábitos, con rachas, retos, recompensas, modo concentración y estadísticas.
fecha: 2026-12-05
tecnologias:
  - React
  - Vite
  - JavaScript
  - CSS
  - Supabase
  - PWA
repositorio: https://github.com/ivanflorido04-bot/To-Do-List---Habit-Tracker
destacado: true
captura:
  src: ./capturas/habit-tracker.webp
  alt: Pantalla "Mis tareas" en modo claro, con la racha de días seguidos y la semana completada
puntos:
  - Hecha con React 19 y Vite, con hooks propios para tareas, hábitos, rachas y retos.
  - Guarda los datos en el navegador y los sincroniza entre dispositivos con Supabase.
  - Se instala como app (PWA) y funciona sin conexión gracias a un service worker.
  - Diseño oscuro estilo Liquid Glass, adaptado a móvil y con animaciones suaves.
---

## Qué es

Una app para organizar el día: una lista de tareas con categorías, prioridades y
fechas, y un seguimiento de hábitos con un calendario de actividad por hábito,
al estilo de las contribuciones de GitHub.

## Cómo está hecha

- **React 19 + Vite.** La lógica vive en hooks propios (`useTasks`, `useHabits`,
  `useStreak`…) y en funciones puras dentro de `utils/`, separadas de la interfaz.
- **Datos.** Todo se guarda en `localStorage`, así que funciona sin cuenta. Con
  sesión iniciada, los cambios se sincronizan con Supabase en tiempo real y, si
  dos dispositivos cambian lo mismo a la vez, se combinan sin perder datos.
- **PWA.** Manifiesto y service worker para instalarla y usarla sin conexión.
