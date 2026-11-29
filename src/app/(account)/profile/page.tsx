import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, memberApi } from "@/lib/backend";
import { PreferencesForm, ProfileForm } from "@/features/users/components/ProfileForms";
import type { Preferences, ProfileDetails } from "@/features/users/profile-data";

async function load<T>(path: string): Promise<T | undefined> {
  try {
    return await (await memberApi(path)).json();
  } catch (error) {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=profile");
    if (error instanceof BackendError && error.status === 404) return undefined;
    throw error;
  }
}

export default async function Page() {
  const [profile, preferences] = await Promise.all([
    load<ProfileDetails>("/users/me/profile"), load<Preferences>("/users/me/preferences"),
  ]);
  return <section className="space-y-5">
    <h1 className="text-3xl font-bold">Mon profil</h1>
    <Link className="mr-4 inline-block text-primary underline" href="/profile/verification">Faire vérifier mon profil</Link>
    <Link className="mr-4 inline-block text-primary underline" href="/experiences">Mes colocations</Link>
    {profile && <Link className="inline-block text-primary underline" href={"/users/" + profile.userId}>Voir mon profil public</Link>}
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <ProfileForm profile={profile} />
      <PreferencesForm initial={preferences} />
    </div>
  </section>;
}
