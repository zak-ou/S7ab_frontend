import { NotificationList } from "@/features/notifications/components/NotificationList";

export default function Page() {
  return <section className="mx-auto max-w-3xl space-y-5">
    <h1 className="text-3xl font-bold">Notifications</h1>
    <NotificationList />
  </section>;
}
