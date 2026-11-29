import { Button } from "@/components/ui/Button";
import type { Filter } from "../model";

export function NotificationFilters({ value, onChange }: { value: Filter; onChange: (value: Filter) => void }) {
  return <div aria-label="Filtrer les notifications" role="group" className="flex flex-wrap gap-2">
    {([["all", "Toutes"], ["unread", "Non lues"], ["read", "Lues"]] as const).map(([key, label]) =>
      <Button key={key} variant={key === value ? "primary" : "outline"} aria-pressed={key === value}
        onClick={() => onChange(key)}>{label}</Button>)}
  </div>;
}
