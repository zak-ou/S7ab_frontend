import type { Metadata } from "next";
import { HomePageContent } from "@/features/home/components/HomePageContent";

export const metadata: Metadata = {
  title: "S7hab.ma · Trouver une colocation au Maroc",
  description: "Explorez la colocation au Maroc pour étudiants, stagiaires et jeunes professionnels. Recherchez une chambre selon votre ville, votre budget et votre date d’entrée.",
};

export default function HomePage() {
  return <HomePageContent />;
}
