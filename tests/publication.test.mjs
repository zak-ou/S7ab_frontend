import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { requireSource } from "./tsx-loader.mjs";

const { publicationSchema } = requireSource("@/features/listings/schemas/publication");
const { accountSchema } = requireSource("@/features/auth/schemas/auth");
const { ListingCard } = requireSource("@/features/listings/components/ListingCard");
const values = { title: "Chambre à partager", city: "Rabat", neighborhood: "", description: "Près du tramway.",
  monthlyBudget: "2500", availableFrom: "2027-06-01", listingType: "OFFER" };

test("Le brouillon respecte le contrat de publication Spring", () => {
  assert.ok(publicationSchema.safeParse(values).success);
  for (const change of [{ monthlyBudget: "0" }, { monthlyBudget: "10.999" }, { availableFrom: "2027-02-30" },
    { title: " " }, { city: "!Ville" }, { description: "" }, { listingType: "autre" }]) {
    assert.equal(publicationSchema.safeParse({ ...values, ...change }).success, false);
  }
});

test("L’aperçu rend la carte sans proposer de lien vers une fiche inexistante", () => {
  const html = renderToStaticMarkup(createElement(ListingCard, { ...values, preview: true, monthlyBudget: 2500,
    id: "preview", intent: values.listingType, status: "available", createdAt: "" }));
  assert.ok(html.includes(values.title));
  assert.ok(!html.includes("/listings/preview"));
  assert.ok(!html.includes("Favori"));
});

test("Le mot de passe réel respecte la longueur minimale et la limite en octets", () => {
  const account = { firstName: "Compte", lastName: "Test", email: "compte@example.test", phone: "0000000000" };
  for (const [password, expected] of [["exemple-correct", true], ["tropcourt", false], ["é".repeat(37), false]]) {
    assert.equal(accountSchema.safeParse({ ...account, password, confirmation: password }).success, expected);
  }
});
