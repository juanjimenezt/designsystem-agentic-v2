---
nombre: Anti-patrones
archivo: docs/anti-patterns.md
nivel: decisiones
fuente: Figma · página "Anti-patrones"
---

# Anti-patrones por escenario

Composiciones que el agente no debe generar, con la alternativa correcta del DS. Si un brief pide una de estas, aplica el "Haz" y regístralo como supuesto.

| Escenario | No hagas | Haz |
| --- | --- | --- |
| Navegación | Usar Button para ir a otra página. | Usa [Link](components/link.md) cuando la acción lleva a otro destino. |
| Color | Escribir `#2C9FDD` dentro de un componente. | Usa `action/primary` o el token semántico del rol ([color.md](foundations/color.md)). |
| Formularios | Usar el placeholder como etiqueta. | Muestra una etiqueta visible; el placeholder solo da un ejemplo ([input.md](components/input.md)). |
| Foco | Quitar el anillo de foco para "limpiar" la vista. | Mantén `focus/ring` visible en todo elemento interactivo. |
| Selección | Usar Select para tres opciones. | Usa [Radio](components/radio.md) cuando hay pocas opciones visibles a la vez. |
| Estados | Confirmar una acción irreversible con un Toast. | Usa [Alert](components/alert.md) o un diálogo que pida confirmación explícita. El DS no tiene Modal todavía: ver [brechas.md](brechas.md), B-08. |
| Tokens | Crear un nuevo color en el componente en vez de en Semantic. | Agrega primero el primitivo en Core y el rol en Semantic (con aprobación, Regla 2). |

## Cómo se aplican en código

- `src/components/*` no acepta `className`, `classNames` ni `style`: los anti-patrones de color y de sobrescritura no se pueden escribir sin romper el tipado (Regla 6).
- `npm run check:tokens` falla si aparece un color literal en `src/` (Regla 3).
