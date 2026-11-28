export interface PublicIdentity {
  id: string;
  fullName: string;
  avatarUrl?: string;
}

export const profileLabels = { student: "Étudiant", intern: "Stagiaire", professional: "Professionnel" } as const;

export interface UserProfile extends PublicIdentity {
  city: string;
  profileType: keyof typeof profileLabels;
  verified: boolean;
  biography: string;
  preferences: readonly string[];
  publishedReviewCount: number;
  averageRating?: number;
}
