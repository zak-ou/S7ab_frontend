import { formatDirhams } from "@/lib/format";

export function ListingPrice({ monthlyBudget }: { monthlyBudget: number }) {
  return (
    <p className="text-sm text-stone-700">
      <strong className="text-base text-stone-900">{formatDirhams(monthlyBudget).replace("MAD", "DH")}</strong> / mois
    </p>
  );
}

