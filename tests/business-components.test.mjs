import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { requireSource as require } from "./tsx-loader.mjs";

const { profiles, reviews, conversations } = require("@/lib/demo-business");
const { ProfileCard } = require("@/features/users/components/ProfileCard");
const { UserCard } = require("@/features/users/components/UserCard");
const { ReviewCard } = require("@/features/reviews/components/ReviewCard");
const { ConversationCard } = require("@/features/messaging/components/ConversationCard");
const { ListingGrid } = require("@/features/listings/components/ListingGrid");
const { AppRouterContext } = require("next/dist/shared/lib/app-router-context.shared-runtime");
const { FavoritesProvider } = require("@/features/favorites/components/FavoritesProvider");
const { demoListings } = require("@/features/listings/demo-listings");
const render = (component, props) => renderToStaticMarkup(createElement(component, props));

test("Profils publics, badges et champs facultatifs", () => {
  const html = render(ProfileCard, { profile: { ...profiles[0], email: "private@example.test" } });
  for (const field of [profiles[0].fullName, profiles[0].preferences[0], "Profil vérifié", "2 avis publiés"]) assert.ok(html.includes(field));
  assert.doesNotMatch(html, /private@example/);
  assert.doesNotMatch(render(UserCard, { profile: profiles[1] }), /Profil vérifié|Note moyenne/);
  assert.match(render(ProfileCard, { profile: profiles[1] }), /Aucun avis publié/);
});
test("Publication des avis", () => {
  assert.match(render(ReviewCard, { review: reviews[0] }), /Colocation étudiante/);
  for (const status of ["pending", "hidden"]) assert.equal(render(ReviewCard, { review: { ...reviews[0], status } }), "");
});
test("Conversations avec et sans message", () => {
  const html = render(ConversationCard, { conversation: conversations[0] });
  for (const text of ["2 non lus", conversations[0].listing.title, conversations[0].lastMessage.text]) assert.ok(html.includes(text));
  const empty = render(ConversationCard, { conversation: conversations[1] });
  assert.match(empty, /Aucun message/);
  assert.doesNotMatch(empty, /non lu|<time/);
});
test("Grille vide, squelettes et cartes", () => {
  assert.match(render(ListingGrid, { listings: [] }), /Aucune annonce/);
  assert.match(render(ListingGrid, { listings: [], loading: true }), /role="status"/);
  const html = renderToStaticMarkup(createElement(AppRouterContext.Provider, { value: {} },
    createElement(FavoritesProvider, null, createElement(ListingGrid, { listings: demoListings }))));
  for (const field of ["DH", "Réservée", "Disponible", demoListings[0].availableFrom, demoListings[2].title]) assert.ok(html.includes(field), field);
});
