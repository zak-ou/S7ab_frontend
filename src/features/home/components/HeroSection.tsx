import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="grid bg-white lg:grid-cols-[1.13fr_1fr]">
      <div className="self-center p-6 sm:p-9 lg:p-12">
        <p className="text-sm font-semibold text-primary">Colocation au Maroc</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Le bon logement commence par les bons colocataires.
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-stone-700">
          Étudiant, stagiaire ou jeune actif, trouvez une chambre à partager au Maroc selon votre ville et votre budget.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild variant="primary">
            <Link href="/listings">Trouver une colocation</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/my-listings/new">Publier une annonce</Link>
          </Button>
        </div>
      </div>
      <div className="relative min-h-56 overflow-hidden border-t border-border bg-muted sm:min-h-72 lg:min-h-96 lg:border-t-0 lg:border-l">
        <Image
          src="/images/salon.webp"
          alt="Salon lumineux aménagé pour une colocation"
          fill
          preload
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
