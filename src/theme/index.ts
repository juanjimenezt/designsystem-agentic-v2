// Acceso a los tokens desde TypeScript (por ejemplo, para gráficos o lógica que necesita el nombre del token).
import tokens from "../../tokens/tokens.json";

export { tokens };

/** Devuelve la variable CSS de un token semántico. Ej.: semanticVar("text/primary") → "var(--ds-text-primary)". */
export const semanticVar = (name: string) => `var(--ds-${name.replace("/", "-")})`;
