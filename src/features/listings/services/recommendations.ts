import "server-only";

import { BackendError, memberApi } from "@/lib/backend";
import { getListingById } from "./listing-data";

type Criterion = "BUDGET" | "AVAILABILITY" | "LIFESTYLE" | "NEIGHBORHOOD";
type Outcome = "MATCH" | "PARTIAL" | "NO_MATCH" | "MISSING";
export interface MatchCriterion { criterion: Criterion; outcome: Outcome }
interface MatchResult {
  listing: { id: string };
  score: number;
  matchedCriteria: MatchCriterion[];
  unmatchedCriteria: MatchCriterion[];
}
interface Page {
  items: MatchResult[];
  totalPages: number;
  totalElements: number;
}

export async function getRecommendations(page: number) {
  let response: Response;
  try {
    response = await memberApi("/users/me/recommendations?size=6&page=" + page);
  } catch (error) {
    if (error instanceof BackendError && error.status === 404) return undefined;
    throw error;
  }
  const data: Page = await response.json();
  const items = await Promise.all(data.items.map(async item => ({
    listing: await getListingById(item.listing.id),
    score: item.score,
    criteria: [...item.matchedCriteria, ...item.unmatchedCriteria],
  })));
  return { ...data, items };
}
