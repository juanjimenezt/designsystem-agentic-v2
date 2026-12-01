---
nombre: Usuario
archivo: docs/components/user.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "User"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Usuario

> Define el bloque que presenta a un usuario con avatar, nombre y descripción o rol opcional. Tiene variantes compacta y expandida, y puede incluir un menú de acciones. El nombre siempre es texto visible, nunca solo una imagen.

## Propósito
Bloque con avatar, nombre y descripción de un usuario.

## Usar
- Perfiles en listas o cabeceras

## No usar
- Datos sensibles

## Propiedades y variantes
- name · description · avatarProps · isFocusable

## Estados
- Default · Hover · Focus

## Tokens
- text/primary · text/secondary · surface/muted

## Anatomía
Avatar, nombre, rol o correo opcional y acción de menú.

## Comportamiento
Variantes compacta y expandida; estados default, hover y focus.

## Accesibilidad
Nombre como texto visible. Si el bloque es enlace, el nombre cubre el enlace. El menú de acciones se navega con flechas y Escape.

## Ejemplo de uso
Usuario en la barra superior con menú de cuenta.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir avatar y textos
- No puede: mostrar datos personales sensibles
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `User`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `name` | Text | — |
| `variant` | Variante | `DefaultAvatar` · `WithDescription` · `WithLink` · `default` |

## Código

Componente: [`src/components/User.tsx`](../../src/components/User.tsx), basado en HeroUI `User`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { User } from "@ds/components";
```
