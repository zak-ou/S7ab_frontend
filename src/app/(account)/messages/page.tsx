import Link from "next/link";

export default function Page() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Messages</h1>
      <p>Conversations de démonstration.</p>
      <Link className="inline-block text-emerald-900 underline" href="/messages/demo">Conversation de démonstration</Link>
    </section>
  );
}
