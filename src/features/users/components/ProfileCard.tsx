import { Card } from "@/components/ui/Card";
import type { UserProfile } from "../types";
import { ProfileSummary } from "./UserCard";

export function ProfileCard({ profile }: { profile: UserProfile }) {
  return <Card className="space-y-4 p-6">
    <ProfileSummary profile={profile} />
    <h4 className="font-semibold">Préférences de colocation</h4>
    {profile.preferences.length ? <ul className="list-disc space-y-1 pl-5">
      {profile.preferences.map(value => <li key={value}>{value}</li>)}
    </ul> : <p>Préférences non renseignées.</p>}
    <p className="border-t border-border pt-3 text-sm">{profile.publishedReviewCount
      ? `${profile.publishedReviewCount} avis publié${profile.publishedReviewCount > 1 ? "s" : ""}`
      : "Aucun avis publié."}</p>
  </Card>;
}
