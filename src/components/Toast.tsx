import { addToast, ToastProvider } from "@heroui/react";

/**
 * Notificación temporal del DS. Ficha: docs/components/toast.md
 * Se muestra con showToast(); monta <ToastProvider /> una vez en la raíz.
 * No usar para errores que requieren atención: usa Alert.
 */
export type ToastColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger";

export function showToast(options: { title: string; description?: string; color?: ToastColor; timeout?: number }) {
  addToast({ color: "default", timeout: 4000, ...options });
}

export { ToastProvider };
