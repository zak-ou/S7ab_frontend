import type { ComponentPropsWithoutRef } from "react";
import { Field, controlClassName, type FieldProps } from "./Field";

type TextareaProps = FieldProps & Omit<ComponentPropsWithoutRef<"textarea">, keyof FieldProps | "aria-describedby" | "aria-invalid">;

export function Textarea({ id, label, message, error, className, ...props }: TextareaProps) {
  return (
    <Field id={id} label={label} message={message} error={error} className={className}>
      {(control) => <textarea {...props} {...control} className={`${controlClassName} min-h-24 resize-y`} />}
    </Field>
  );
}
