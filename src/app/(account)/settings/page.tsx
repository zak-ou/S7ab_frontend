import { Suspense } from "react";
import { NotificationPreferencesLoading, NotificationPreferencesSection } from "@/features/notifications/components/NotificationPreferencesSection";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, memberApi } from "@/lib/backend";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { logoutAccount } from "@/features/auth/actions";

export default async function Page({ searchParams }: PageProps<"/settings">) {
  const profile: { userId: string } | undefined = await memberApi("/users/me/profile")
    .then(response => response.json()).catch(error => {
      if (error instanceof BackendError && error.status === 404) return undefined;
      if (error instanceof BackendError && error.status === 401) redirect("/login?returnTo=%2Fsettings");
      throw error;
    });
  const logoutFailed = (await searchParams).logout === "retry";
  return <section className="max-w-2xl space-y-6">
    <h1 className="text-3xl font-bold">Paramètres</h1>
    <Card className="space-y-3 p-5">
      <h2 className="text-xl font-semibold">Profil et préférences</h2>
      {profile && <Link className="block text-primary underline" href={"/users/" + profile.userId}>Voir mon profil public</Link>}
      <Link className="block text-primary underline" href="/profile">Modifier mon profil et mes préférences</Link>
      <Link className="block text-primary underline" href="/profile/verification">Suivre ma vérification</Link>
    </Card>
    <Suspense fallback={<NotificationPreferencesLoading />}><NotificationPreferencesSection /></Suspense>
    <Card className="space-y-3 p-5">
      <h2 className="text-xl font-semibold">Session</h2>
      {logoutFailed && <p role="alert">La révocation de votre session a échoué. Réessayez.</p>}
      <form action={logoutAccount}><Button variant="outline" type="submit">Me déconnecter</Button></form>
    </Card>
  </section>;
}
