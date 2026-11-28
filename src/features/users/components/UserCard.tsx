import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { profileLabels, type UserProfile } from "../types";

export function ProfileSummary({ profile }: { profile: UserProfile }) {
  return <>
    <div className="flex items-center gap-3">
      <Avatar name={profile.fullName} src={profile.avatarUrl} />
      <div><h3 className="text-lg font-semibold">{profile.fullName}</h3>
        <p className="text-sm">{profile.city} · {profileLabels[profile.profileType]}</p></div>
    </div>
    {profile.verified && <Badge variant="success">Profil vérifié</Badge>}
    <p className="leading-relaxed">{profile.biography}</p>
    {profile.publishedReviewCount > 0 && profile.averageRating !== undefined && (
      <p className="font-medium">Note moyenne · {profile.averageRating.toLocaleString("fr-MA")} / 5</p>
    )}
  </>;
}

export function UserCard({ profile }: { profile: UserProfile }) {
  return <Card className="space-y-3 p-5"><ProfileSummary profile={profile} /></Card>;
}
