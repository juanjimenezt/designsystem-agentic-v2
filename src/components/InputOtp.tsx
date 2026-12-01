import { InputOtp as HeroUIInputOtp, type InputOtpProps as HeroUIInputOtpProps } from "@heroui/react";

/**
 * InputOtp del DS. Ficha: docs/components/input-otp.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type InputOtpProps = Omit<HeroUIInputOtpProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius"> & {
  variant?: "flat" | "faded" | "bordered" | "underlined";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function InputOtp(props: InputOtpProps) {
  return <HeroUIInputOtp {...props} />;
}
