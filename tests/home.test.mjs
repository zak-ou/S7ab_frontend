import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { requireSource } from "./tsx-loader.mjs";

const { HomePageContent } = requireSource("@/features/home/components/HomePageContent");
const { featuredListings } = requireSource("@/features/home/home-data");
const { AppRouterContext } = requireSource("next/dist/shared/lib/app-router-context.shared-runtime");
const html = renderToStaticMarkup(createElement(AppRouterContext.Provider, { value: {} }, createElement(HomePageContent)));

test("L’accueil présente les six sections et les destinations des actions", () => {
  for (const label of ["Le bon logement", "Commencez votre recherche", "Des annonces pour vous inspirer",
    "Une colocation qui vous ressemble", "Comment ça marche", "Prêt à trouver"]) assert.ok(html.includes(label), label);
  for (const path of ["/listings", "/register", "/my-listings/new"]) assert.ok(html.includes(`href="${path}"`), path);
});
test("La vitrine reprend les annonces fictives accessibles par leur identifiant", () => {
  assert.equal(featuredListings.length, 3);
  for (const listing of featuredListings) {
    assert.ok(html.includes(listing.title));
    assert.ok(html.includes(`href="/listings/${listing.id}"`));
  }
});
test("La recherche encode les quatre critères et ignore les valeurs absentes", () => {
  const { homeSearchHref } = requireSource("@/features/home/home-search");
  const empty = { city: "", minBudget: "", maxBudget: "", listingType: "", availableFrom: "" };
  assert.equal(homeSearchHref(empty), "/listings");
  const filters = { city: "Fès & environs", maxBudget: "0", listingType: "OFFER", availableFrom: "2027-01-01" };
  const url = new URL(homeSearchHref({ ...empty, ...filters }), "https://example.org");
  assert.equal(url.pathname, "/listings");
  assert.deepEqual(Object.fromEntries(url.searchParams), filters);
});
