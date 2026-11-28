import type { ReactNode } from "react";
import { FavoritesProvider } from "@/features/favorites/components/FavoritesProvider";
import { ListingGrid } from "@/features/listings/components/ListingGrid";
import { demoListings } from "@/features/listings/demo-listings";
import { ConversationCard } from "@/features/messaging/components/ConversationCard";
import { ReviewCard } from "@/features/reviews/components/ReviewCard";
import { ProfileCard } from "@/features/users/components/ProfileCard";
import { UserCard } from "@/features/users/components/UserCard";
import { conversations, profiles, reviews } from "@/lib/demo-business";

export const metadata = { title: "Composants métier · S7hab.ma", robots: { index: false } };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-4"><h2 className="text-2xl font-semibold">{title}</h2>{children}</section>;
}
const columns = "grid gap-5 sm:grid-cols-2";

export default function Page() {
  return <main className="mx-auto max-w-shell space-y-10 px-6 py-12">
    <header><h1 className="text-4xl font-bold">Composants métier</h1>
      <p className="mt-3">Exemples locaux de S7hab.ma. Les profils, avis et conversations sont fictifs.</p></header>
    <Section title="Annonces"><FavoritesProvider><ListingGrid listings={demoListings} /></FavoritesProvider></Section>
    <Section title="Utilisateurs"><div className={columns}>{profiles.map(profile => <UserCard key={profile.id} profile={profile} />)}</div></Section>
    <Section title="Profils détaillés"><div className={columns}>{profiles.map(profile => <ProfileCard key={profile.id} profile={profile} />)}</div></Section>
    <Section title="Avis publiés"><div className={columns}>{reviews.map(review => <ReviewCard key={review.id} review={review} />)}</div></Section>
    <Section title="Conversations"><div className={columns}>{conversations.map(conversation => <ConversationCard key={conversation.id} conversation={conversation} />)}</div></Section>
    <Section title="Chargement des annonces"><ListingGrid loading listings={[]} /></Section>
    <Section title="Recherche sans résultat"><ListingGrid listings={[]} /></Section>
  </main>;
}
