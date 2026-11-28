import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NewListingPage() {
  return <section className="max-w-xl space-y-5">
    <h1 className="text-3xl font-bold">Publier une annonce</h1>
    <p>La publication ouvrira prochainement. En attendant, vous pouvez consulter les exemples d’annonces de colocation.</p>
    <Button asChild><Link href="/listings">Explorer les annonces</Link></Button>
  </section>;
}
