import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { requireSource } from "./tsx-loader.mjs";

const { activeRoute, publicNavigation, accountNavigation } = requireSource("@/constants/navigation");
const { PublicLayout } = requireSource("@/components/layout/PublicLayout");
// Isolate the layout rendering from Next.js server actions in the Node test process.
const authActions = requireSource.resolve("@/features/auth/actions");
requireSource.cache[authActions] = { exports: { logoutAccount: async () => {} } };
const { default: AccountLayout } = requireSource("@/app/(account)/layout");
const { PathnameContext } = requireSource("next/dist/shared/lib/hooks-client-context.shared-runtime");

function render(layout, path) {
  return renderToStaticMarkup(createElement(PathnameContext.Provider, { value: path },
    createElement(layout, null, "Contenu de test")));
}

test("Navigation exacte et sections imbriquées", () => {
  assert.equal(activeRoute("/", "/"), "page");
  assert.equal(activeRoute("/messages/demo", "/messages"), "location");
  assert.equal(activeRoute("/messages-demo", "/messages"), undefined);
  assert.equal(activeRoute("/login", "/"), undefined);
});

test("Layout public, menu replié et liens du footer", () => {
  const html = render(PublicLayout, "/login");
  for (const { href } of publicNavigation) assert.ok(html.includes(`href="${href}"`));
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /<footer/);
  assert.match(html, /href="\/conditions"/);
  assert.match(html, /href="\/confidentialite"/);
  assert.match(html, /id="main-content"/);
});

test("Dashboard, sections, notifications et menu membre", () => {
  const html = render(AccountLayout, "/messages/demo");
  for (const { href } of accountNavigation) assert.ok(html.includes(`href="${href}"`));
  assert.match(html, /aria-current="location"/);
  assert.match(html, /Notifications/);
  assert.match(html, /Mon espace/);
  assert.match(html, /id="account-content"/);
  assert.doesNotMatch(html, /<footer/);
});
