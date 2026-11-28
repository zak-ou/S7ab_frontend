export function LoadingIndicator({ label = "Chargement…" }: { label?: string }) {
  return (
    <p role="status" className="flex items-center gap-3 text-sm font-medium text-stone-700">
      <span aria-hidden="true" className="size-5 rounded-full border-2 border-emerald-800 border-r-transparent motion-safe:animate-spin" />
      {label}
    </p>
  );
}
