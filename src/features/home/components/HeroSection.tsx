import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="grid items-center gap-8 overflow-hidden rounded-panel bg-primary px-5 py-7 text-white sm:px-8 sm:py-10 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-12">
      <div className="relative z-10">
        <p className="text-sm font-semibold text-white/85">Colocation au Maroc</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Le bon logement commence par les bons colocataires.
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-white/90">
          Étudiant, stagiaire ou jeune actif, trouvez une chambre à partager au Maroc selon votre ville et votre budget.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild variant="secondary" className="border-white bg-white text-primary hover:bg-white/90">
            <Link href="/listings">Trouver une colocation</Link>
          </Button>
          <Button asChild variant="ghost" className="border-white/70! text-white! hover:bg-white/10!">
            <Link href="/my-listings/new">Publier une annonce</Link>
          </Button>
        </div>
      </div>
      <div className="relative min-h-56 overflow-hidden rounded-panel bg-white/10 sm:min-h-72 lg:min-h-96">
        <Image
          src="/images/salon.webp"
          alt="Salon lumineux aménagé pour une colocation"
          fill
          preload
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/15" />
      </div>
    </section>
  );
}
