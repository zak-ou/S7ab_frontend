import { Button } from "./Button";

export function SubmitButton({ pending, label }: { pending: boolean; label: string }) {
  return <Button type="submit" loading={pending}>{pending ? "Envoi en cours…" : label}</Button>;
}
