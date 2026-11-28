import { useId, type ComponentPropsWithoutRef } from "react";

type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label: string };

export function Checkbox({ id, label, className = "", ...props }: CheckboxProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  return (
    <label htmlFor={controlId} className={`flex min-h-11 w-fit items-center gap-3 text-sm font-medium ${className}`}>
      <input
        {...props}
        id={controlId}
        type="checkbox"
        className="size-4 shrink-0 accent-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:opacity-60"
      />
      {label}
    </label>
  );
}
