"use client";

import { startTransition, useActionState, useState } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { notificationCategories, preferenceKeys, type NotificationPreferences } from "../preferences";
import { saveNotificationPreferences } from "../preference-actions";

export function NotificationPreferencesForm({ initial }: { initial: NotificationPreferences }) {
  const [values, setValues] = useState(initial);
  const [state, action, pending] = useActionState(saveNotificationPreferences, { error: "" });
  const [edited, setEdited] = useState(false);
  return <form method="post" onSubmit={event => {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setEdited(false);
    startTransition(() => action(form));
  }} className="space-y-4">
    <fieldset disabled={pending} className="space-y-2">
      <legend className="sr-only">Catégories de notifications</legend>
      {preferenceKeys.map(key => {
        const [label, description] = notificationCategories[key];
        return <div key={key}>
          <Checkbox name={key} label={label} aria-describedby={key + "-help"} checked={values[key]}
            onChange={event => {
              setValues({ ...values, [key]: event.target.checked });
              setEdited(true);
            }} />
          <p id={key + "-help"} className="pl-7 text-sm text-stone-600">{description}</p>
        </div>;
      })}
    </fieldset>
    <p className="text-sm text-stone-600">Les alertes de sécurité du compte restent activées.</p>
    {!edited && state.error && <p role="alert" className="text-destructive">{state.error}</p>}
    {!edited && state.saved && !pending && <p role="status">Préférences de notifications enregistrées.</p>}
    <Button type="submit" loading={pending}>{pending ? "Enregistrement…" : "Enregistrer les notifications"}</Button>
  </form>;
}
