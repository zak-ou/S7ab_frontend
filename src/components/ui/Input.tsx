import type { ComponentPropsWithoutRef } from "react";
import { Field, controlClassName, type FieldProps } from "./Field";

type InputProps = FieldProps & Omit<ComponentPropsWithoutRef<"input">, keyof FieldProps | "aria-describedby" | "aria-invalid">;

export function Input({ id, label, message, error, className, ...props }: InputProps) {
  return (
    <Field id={id} label={label} message={message} error={error} className={className}>
      {(control) => <input {...props} {...control} className={controlClassName} />}
    </Field>
  );
}
