export const profileTypes = { STUDENT: "Étudiant", INTERN: "Stagiaire", PROFESSIONAL: "Professionnel" };
export const smoking = { ANY: "Indifférent", SMOKE_FREE: "Sans tabac", SMOKING_ALLOWED: "Tabac accepté" };
export const pets = { ANY: "Indifférent", PET_FREE: "Sans animaux", PET_FRIENDLY: "Animaux acceptés" };
export const lifestyles = { ANY: "Indifférent", QUIET: "Calme", SOCIAL: "Sociable" };

export interface ProfileDetails {
  userId: string;
  city: string;
  bio: string | null;
  profileType: keyof typeof profileTypes;
}
export interface PublicProfile extends ProfileDetails { firstName: string }
export interface Preferences {
  preferredCity: string;
  preferredNeighborhood: string | null;
  budgetMin: number;
  budgetMax: number;
  desiredMoveInDate: string | null;
  smokingPreference: keyof typeof smoking;
  petsPreference: keyof typeof pets;
  lifestylePreference: keyof typeof lifestyles;
}
