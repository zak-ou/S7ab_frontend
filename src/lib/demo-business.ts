import { demoListings } from "@/features/listings/demo-listings";
import type { Conversation } from "@/features/messaging/types";
import type { Review } from "@/features/reviews/types";
import type { UserProfile } from "@/features/users/types";

export const profiles: readonly UserProfile[] = [
  { id: "demo-a", fullName: "Nour Démo", city: "Rabat", profileType: "student", verified: true,
    biography: "Entre deux cours, je cuisine volontiers pour toute la coloc.", preferences: ["Cuisine partagée", "Soirées calmes"],
    publishedReviewCount: 2, averageRating: 4.5 },
  { id: "demo-b", fullName: "Sami Exemple", city: "Tanger", profileType: "intern", verified: false,
    biography: "En stage, je cherche une chambre proche des transports.", preferences: [], publishedReviewCount: 0 },
];

export const reviews: readonly Review[] = [
  { id: "r1", author: profiles[1], rating: 5, date: "2026-09-12", status: "published",
    comment: "Nous avons facilement organisé les courses ensemble.", context: "Colocation étudiante" },
  { id: "r2", author: { id: "demo-c", fullName: "Lina Exemple" }, rating: 4, date: "2026-10-01", status: "published",
    comment: "Une bonne communication pendant tout le séjour." },
];

export const conversations: readonly Conversation[] = [
  { id: "c1", participant: profiles[0], unreadCount: 2, listing: demoListings[0],
    lastMessage: { text: "Est-ce que samedi vous conviendrait pour une visite ?", sentAt: "2026-11-10T09:00:00Z" } },
  { id: "c2", participant: profiles[1], unreadCount: 0 },
];
