import type { ComponentPropsWithoutRef } from "react";
import { Field, controlClassName, type FieldProps } from "./Field";

type SelectProps = FieldProps & Omit<ComponentPropsWithoutRef<"select">, keyof FieldProps | "aria-describedby" | "aria-invalid">;

export function Select({ id, label, message, error, className, ...props }: SelectProps) {
  return (
    <Field id={id} label={label} message={message} error={error} className={className}>
      {(control) => <select {...props} {...control} className={controlClassName} />}
    </Field>
  );
}
