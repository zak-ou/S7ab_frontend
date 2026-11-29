import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { requireSource } from "./tsx-loader.mjs";

const { badgeCount, filterNotifications, notificationTarget } = requireSource("@/features/notifications/model");
const { getPage, getUnread, updateNotification } = requireSource("@/features/notifications/api");
const { NotificationContent } = requireSource("@/features/notifications/components/NotificationList");
const id = "5502525a-4f0e-4bc7-a48d-38d02aef53f8";
const item = { id, title: "Nouveau message", message: "Vous avez reçu un message.", read: false, targetUrl: "/messages/" + id,
  createdAt: "2027-01-03T10:15:30", type: "MESSAGE_RECEIVED" };

test("Le compteur disparaît à zéro et plafonne au-delà de 99", () => {
  assert.deepEqual([0, 1, 99, 100].map(badgeCount), ["", "1", "99", "99+"]);
});

test("Les filtres isolent les notifications lues et non lues", () => {
  const read = { ...item, id: "read", read: true };
  assert.deepEqual(filterNotifications([item, read], "all"), [item, read]);
  assert.deepEqual(filterNotifications([item, read], "unread"), [item]);
  assert.deepEqual(filterNotifications([item, read], "read"), [read]);
});

test("Seules les destinations internes prévues par le module sont navigables", () => {
  assert.equal(notificationTarget(item.targetUrl), item.targetUrl);
  assert.equal(notificationTarget("/profile/verification"), "/profile/verification");
  for (const value of [null, "", "https://evil.test", "//evil.test", "/\\evil.test", "/messages/..", "/messages/%2F", "/admin/reviews"]) {
    assert.equal(notificationTarget(value), undefined);
  }
});

test("La liste rend une alerte, un squelette, une liste vide et une notification", () => {
  const render = props => renderToStaticMarkup(createElement(NotificationContent, props));
  assert.match(render({}), /Chargement des notifications/);
  assert.match(render({ items: [], filter: "unread" }), /Aucune notification non lue/);
  assert.match(render({ error: new Error("Indisponible") }), /Réessayer/);
  const html = render({ items: [item] });
  assert.match(html, /Nouveau message/);
  assert.match(html, /Non lue/);
  assert.match(html, /Supprimer/);
  assert.match(html, /<time/);
  assert.doesNotMatch(render({ items: [{ ...item, targetUrl: "https://evil.test" }] }), /<button[^>]*>Nouveau message/);
});

test("Le service utilise les routes et méthodes des notifications", async t => {
  const mock = t.mock.method(globalThis, "fetch", async (url, init) =>
    init.method === "GET" ? Response.json(url.endsWith("count") ? { count: 2 } : { items: [item], hasNext: false }) : new Response(null, { status: 204 }));
  assert.equal((await getUnread()).count, 2);
  assert.equal((await getPage("unread", 1)).items[0].id, id);
  await updateNotification({ kind: "read", id });
  await updateNotification({ kind: "read-all" });
  await updateNotification({ kind: "delete", id });
  assert.deepEqual(mock.mock.calls.map(({ arguments: [url, init] }) => [url, init.method]), [
    ["/api/notifications/unread-count", "GET"], ["/api/notifications?filter=unread&page=1", "GET"],
    ["/api/notifications/" + id + "/read", "PATCH"], ["/api/notifications/read-all", "PATCH"],
    ["/api/notifications/" + id, "DELETE"],
  ]);
});

test("Les signaux temps réel acceptent uniquement un identifiant de notification", () => {
  const { notificationSignal } = requireSource("@/features/notifications/realtime");
  assert.equal(notificationSignal(id), id);
  for (const malformed of ["", "message privé", "/messages/" + id, JSON.stringify({ id })]) {
    assert.equal(notificationSignal(malformed), undefined);
  }
});

test("Le formulaire présente les six catégories avec leurs valeurs et descriptions", () => {
  const action = requireSource.resolve("@/features/notifications/preference-actions");
  requireSource.cache[action] = { exports: { saveNotificationPreferences: async () => ({ error: "" }) } };
  const { NotificationPreferencesForm } = requireSource("@/features/notifications/components/NotificationPreferencesForm");
  const { preferenceKeys } = requireSource("@/features/notifications/preferences");
  const initial = Object.fromEntries(preferenceKeys.map(key => [key, key !== "messagesEnabled"]));
  const html = renderToStaticMarkup(createElement(NotificationPreferencesForm, { initial }));
  assert.equal((html.match(/type="checkbox"/g) ?? []).length, 6);
  assert.equal((html.match(/checked=""/g) ?? []).length, 5);
  assert.match(html, /Les alertes de sécurité du compte restent activées/);
  assert.match(html, /aria-describedby="messagesEnabled-help"/);
});
