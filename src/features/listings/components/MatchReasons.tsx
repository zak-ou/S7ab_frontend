import { Badge } from "@/components/ui/Badge";
import type { MatchCriterion } from "../services/recommendations";

const labels = {
  BUDGET: {
    MATCH: "Dans votre budget", PARTIAL: "Sous votre budget minimum",
    NO_MATCH: "Hors de votre budget", MISSING: "Budget non comparé",
  },
  AVAILABILITY: {
    MATCH: "Disponible à votre date d’entrée", PARTIAL: "Date partiellement compatible",
    NO_MATCH: "Disponible après votre date d’entrée", MISSING: "Date d’entrée non comparée",
  },
  LIFESTYLE: {
    MATCH: "Mode de vie compatible", PARTIAL: "Mode de vie partiellement compatible",
    NO_MATCH: "Mode de vie différent", MISSING: "Mode de vie non comparé",
  },
  NEIGHBORHOOD: {
    MATCH: "Dans votre quartier préféré", PARTIAL: "Quartier partiellement compatible",
    NO_MATCH: "Dans un autre quartier", MISSING: "Quartier non comparé",
  },
};

export function MatchReasons({ score, criteria }: { score: number; criteria: MatchCriterion[] }) {
  return <div className="space-y-2">
    <p className="text-sm font-semibold">Compatibilité · {score.toLocaleString("fr-MA")} / 100</p>
    <ul aria-label="Critères de compatibilité" className="flex flex-wrap gap-2">
      {criteria.map(({ criterion, outcome }) => <li key={criterion}>
        <Badge tone={outcome === "MATCH" ? "accent" : "neutral"}>{labels[criterion][outcome]}</Badge>
      </li>)}
    </ul>
  </div>;
}
