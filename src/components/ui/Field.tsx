import { useId, type ReactNode } from "react";

export type FieldProps = {
  id?: string;
  label: string;
  message?: string;
  error?: string;
  className?: string;
};

export const controlClassName =
  "min-h-11 w-full rounded-control border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 aria-invalid:border-red-700 disabled:opacity-60";

export function Field({
  id,
  label,
  message,
  error,
  className,
  children,
}: FieldProps & {
  children: (control: { id: string; "aria-describedby"?: string; "aria-invalid"?: true }) => ReactNode;
}) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const feedback = error || message;
  const feedbackId = feedback ? `${controlId}-feedback` : undefined;

  return (
    <div className={className}>
      <label htmlFor={controlId} className="mb-2 block text-sm font-semibold">{label}</label>
      {children({ id: controlId, "aria-describedby": feedbackId, "aria-invalid": error ? true : undefined })}
      {feedback && (
        <p id={feedbackId} className={`mt-2 text-sm ${error ? "text-red-800" : "text-stone-600"}`}>
          {feedback}
        </p>
      )}
    </div>
  );
}
