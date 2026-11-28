import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { requireSource } from "./tsx-loader.mjs";
const { readSearch, updateSearch, emptyFilters } = requireSource("@/features/listings/search-query");
const { searchLocalListings } = requireSource("@/features/listings/services/search-listings");
const { demoListings } = requireSource("@/features/listings/demo-listings");
const { ListingGrid } = requireSource("@/features/listings/components/ListingGrid");
const parse = query => readSearch(new URLSearchParams(query));
const find = query => searchLocalListings(demoListings, parse(query).params);

test("URL partagée, ancien alias et validation des critères", () => {
  assert.equal(parse("listingType=OFFER").params.filters.listingType, "OFFER");
  for (const query of ["minBudget=-1", "minBudget=3&maxBudget=2", "maxBudget=NaN",
    "type=room", "petsAllowed=yes", "genderPreference=X", "availableFrom=2026-02-30"]) {
    assert.ok(parse(query).error, query);
  }
  assert.equal(parse("maxBudget=0").error, undefined);
  const { params } = parse("sort=unknown&page=-5&size=999");
  assert.deepEqual([params.page, params.size, params.sort], [0, 12, "createdAt,desc"]);
});

test("Les huit critères s’appliquent ensemble et les bornes sont inclusives", () => {
  const result = find("city=CASA&neighborhood=maârif&type=OFFER&minBudget=2800&maxBudget=2800&availableFrom=2026-09-01&petsAllowed=true&genderPreference=ANY");
  assert.deepEqual(result.content.map(x => x.id), ["123"]);
  assert.equal(find("type=LOOKING_FOR_ROOMMATE&petsAllowed=false").content[0].id, "124");
  for (const query of ["city=Paris", "neighborhood=inconnu", "type=OFFER&genderPreference=WOMEN",
    "availableFrom=2026-08-31", "minBudget=2801", "maxBudget=2099", "city=Rabat&petsAllowed=true"])
    assert.equal(find(query).totalElements, 0, query);
});

test("Les quatre tris précèdent la pagination", () => {
  for (const [sort, expected] of [["monthlyBudget,asc", "125"], ["monthlyBudget,desc", "123"],
    ["availableFrom,asc", "123"], ["createdAt,desc", "125"]]) {
    assert.equal(find("sort=" + sort).content[0].id, expected);
  }
  const last = find("size=2&page=90&sort=monthlyBudget,asc");
  assert.deepEqual([last.number, last.totalPages, last.totalElements, last.content[0].id], [1, 2, 3, "123"]);
});

test("Changer les critères, le tri ou la taille repart à zéro et préserve les autres paramètres", () => {
  const query = new URLSearchParams("page=1&size=2&sort=monthlyBudget,asc&city=Rabat&listingType=OFFER&source=home");
  for (const change of [{ filters: emptyFilters }, { sort: "monthlyBudget,desc" }, { size: 6 }]) {
    const next = updateSearch(query, change);
    assert.equal(next.get("page"), "0");
    assert.equal(next.get("source"), "home");
  }
  const clean = updateSearch(query, { filters: emptyFilters });
  assert.deepEqual(parse(clean).params.filters, emptyFilters);
  assert.equal(clean.has("listingType"), false);
  assert.equal(clean.get("size"), "2");
  assert.equal(clean.get("sort"), "monthlyBudget,asc");
});

test("Une recherche vide de résultats rend un message explicite", () => {
  const page = find("city=inconnue");
  assert.equal(page.totalPages, 0);
  assert.match(renderToStaticMarkup(createElement(ListingGrid, { listings: page.content })), /Aucun résultat/);
});
