import { notFound, redirect } from "next/navigation";
import { BackendError } from "@/lib/backend";
import { VerificationList } from "@/features/verification/components/VerificationList";
import { verificationQueue } from "@/features/verification/server";

export default async function Page({ searchParams }: PageProps<"/admin/verifications">) {
  const data = await verificationQueue(true, (await searchParams).page).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=moderation");
    if (error instanceof BackendError && error.status === 403) notFound();
    throw error;
  });
  if (data.page && data.page >= data.result.totalPages) redirect("/admin/verifications");
  return <section className="max-w-3xl space-y-6">
    <h1 className="text-3xl font-bold">Justificatifs à examiner</h1>
    <VerificationList admin {...data} />
  </section>;
}
