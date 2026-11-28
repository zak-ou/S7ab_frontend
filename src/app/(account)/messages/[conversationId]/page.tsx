import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Page({ params }: PageProps<"/messages/[conversationId]">) {
  const { conversationId } = await params;
  if (conversationId !== "demo") notFound();

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Conversation de démonstration</h1>
      <Link className="text-emerald-900 underline" href="/messages">Retour aux messages</Link>
    </section>
  );
}
