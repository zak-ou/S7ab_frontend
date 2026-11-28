import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function CallToAction() {
  return <Card className="flex flex-col items-start justify-between gap-6 bg-primary! p-6 text-white sm:flex-row sm:items-center sm:p-9">
    <div><h2 className="text-2xl font-bold">Prêt à trouver votre prochaine colocation ?</h2>
      <p className="mt-2 max-w-xl text-white/85">Découvrez les annonces et préparez votre prochain projet de vie partagée.</p></div>
    <div className="flex w-full flex-wrap gap-3 sm:w-auto">
      <Button asChild variant="secondary" className="bg-white text-primary hover:bg-white/90"><Link href="/register">Créer un compte</Link></Button>
      <Button asChild variant="ghost" className="border-white/70! text-white! hover:bg-white/10!"><Link href="/listings">Découvrir les annonces</Link></Button>
    </div>
  </Card>;
}
