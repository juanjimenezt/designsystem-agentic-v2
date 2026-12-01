# Documentación del DS

Índice de todo lo que está en `docs/`. Todo se exporta desde el archivo de Figma ([DS Agéntico test v3](https://www.figma.com/design/u2WqrRjBdNMN9jYRlr7Cee/DS-Agentico-test---v3)), que es la única fuente. No edites estos archivos a mano: cambia Figma y vuelve a exportar.

## Empieza aquí

1. [overview.md](overview.md): qué es este DS y a quién pertenece.
2. [governance.md](governance.md): las 8 reglas que el agente respeta siempre (v0.4).
3. [foundations/tokens.md](foundations/tokens.md) y [foundations/color.md](foundations/color.md): de dónde sale cada valor visual.
4. La ficha del componente que vas a usar.
5. [anti-patterns.md](anti-patterns.md): qué no hacer.
6. [brechas.md](brechas.md): lo que el DS todavía no resuelve y cómo tratarlo.

## Foundations

| Tema | Ficha | Qué define |
| --- | --- | --- |
| Tema | [tema.md](foundations/tema.md) | Cómo se aplican los modos claro y oscuro a los tokens semánticos del sistema. |
| Tokens | [tokens.md](foundations/tokens.md) | Capa de variables que conecta primitivos, semánticos y componentes. Es la fuente única de valores del sistema. |
| Marca | [marca.md](foundations/marca.md) | Logotipos e isotipos de HeroUI adaptados a la paleta de PPM, en versión clara y oscura. |
| Color | [color.md](foundations/color.md) | La paleta en dos capas: primitivos con los valores en bruto y semánticos con la intención de uso. Los componentes solo usan semánticos, y cada par de texto y fondo aprobado cumple contraste AA. |
| Tipografía | [tipografia.md](foundations/tipografia.md) | Familia Inter con escala de tamaños, pesos y alturas de línea por rol de uso. |
| Espaciado | [espaciado.md](foundations/espaciado.md) | Escala de espacios en base 4 para márgenes, paddings y separaciones entre elementos. |
| Radios | [radios.md](foundations/radios.md) | Escala de esquinas redondeadas para controles, tarjetas y contenedores. |
| Elevación | [elevacion.md](foundations/elevacion.md) | Sombras en tres niveles para indicar profundidad entre superficies y superposiciones. |
| Movimiento | [movimiento.md](foundations/movimiento.md) | Duraciones y curvas para transiciones de interfaz, en tres velocidades. |
| Layout y rejilla | [layout.md](foundations/layout.md) | Anchos de contenido, columnas y breakpoints para adaptar pantallas de escritorio y móvil. |
| Iconografía | [iconografia.md](foundations/iconografia.md) | Biblioteca de iconos en tamaños 16, 20, 24 y 32 px, con trazo de texto primario. |

## Componentes

### Átomos

| Componente | Ficha | Código |
| --- | --- | --- |
| Botón (`Button`) | [button.md](components/button.md) | `Button` |
| Enlace (`Link`) | [link.md](components/link.md) | `Link` |
| Campo (`Input`) | [input.md](components/input.md) | `Input` |
| Campo numérico (`Number Input`) | [number-input.md](components/number-input.md) | `NumberInput` |
| Selector (`Select`) | [select.md](components/select.md) | `Select` |
| Casilla de verificación (`Checkbox`) | [checkbox.md](components/checkbox.md) | `Checkbox` |
| Radio (`Radio`) | [radio.md](components/radio.md) | `Radio` |
| Interruptor (`Switch`) | [switch.md](components/switch.md) | `Switch` |
| Avatar (`Avatar`) | [avatar.md](components/avatar.md) | `Avatar` |
| Insignia (`Badge`) | [badge.md](components/badge.md) | `Badge` |
| Chip (`Chip`) | [chip.md](components/chip.md) | `Chip` |
| Cargador (`Spinner`) | [spinner.md](components/spinner.md) | `Spinner` |
| Divisor (`Divider`) | [divider.md](components/divider.md) | `Divider` |
| Tecla (`Kbd`) | [kbd.md](components/kbd.md) | `Kbd` |

### Moléculas

| Componente | Ficha | Código |
| --- | --- | --- |
| Alerta (`Alert`) | [alert.md](components/alert.md) | `Alert` |
| Notificación (`Toast`) | [toast.md](components/toast.md) | `Toast` |
| Pestañas (`Tabs`) | [tabs.md](components/tabs.md) | `Tabs` |
| Acordeón (`Accordion`) | [accordion.md](components/accordion.md) | `Accordion` |
| Tarjeta (`Card`) | [card.md](components/card.md) | `Card` |
| Carrusel (`Carousel`) | [carousel.md](components/carousel.md) | **PENDIENTE** |
| Grupo de avatares (`Avatar Group`) | [avatar-group.md](components/avatar-group.md) | `AvatarGroup` |
| Grupo de botones (`ButtonGroup`) | [button-group.md](components/button-group.md) | `ButtonGroup` |
| Grupo de casillas (`Checkbox Group`) | [checkbox-group.md](components/checkbox-group.md) | `CheckboxGroup` |
| Código de un solo uso (`Input OTP`) | [input-otp.md](components/input-otp.md) | `InputOtp` |
| Calendario (`Calendar`) | [calendar.md](components/calendar.md) | `Calendar` |
| Progreso (`Progress`) | [progress.md](components/progress.md) | `Progress` |
| Control deslizante (`Slider`) | [slider.md](components/slider.md) | `Slider` |
| Tooltip (`Tooltip`) | [tooltip.md](components/tooltip.md) | `Tooltip` |
| Código (`Code`) | [code.md](components/code.md) | `Code` |
| Usuario (`User`) | [user.md](components/user.md) | `User` |

### Organismos

| Componente | Ficha | Código |
| --- | --- | --- |
| Tabla (`Table`) | [table.md](components/table.md) | `Table` |
