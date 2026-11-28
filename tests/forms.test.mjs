import test from "node:test";
import assert from "node:assert/strict";
import { registerSchema, loginSchema } from "../src/features/auth/schemas/auth.ts";
import { searchSchema } from "../src/features/listings/schemas/search.ts";
import { simulateSubmission } from "../src/features/auth/components/simulate.ts";

const valid = { firstName: "Amal", lastName: "Test", email: "amal@example.test", phone: "+212600000000", password: "abcdefgh", confirmation: "abcdefgh", profile: "student" };
const filters = { city: "", minBudget: "", maxBudget: "", availableFrom: "", listingType: "" };

test("Inscription et champs obligatoires", () => {
  assert.ok(registerSchema.safeParse(valid).success);
  for (const key of Object.keys(valid)) assert.equal(registerSchema.safeParse({ ...valid, [key]: "" }).success, false, key);
});
test("Formats, profil, longueur et confirmation", () => {
  for (const change of [{ email: "x" }, { phone: "abc" }, { profile: "admin" }, { password: "short", confirmation: "short" }, { confirmation: "different" }]) {
    assert.equal(registerSchema.safeParse({ ...valid, ...change }).success, false);
  }
  assert.equal(loginSchema.safeParse({ email: valid.email, password: "" }).success, false);
});
test("Bornes et dates de recherche", () => {
  assert.ok(searchSchema.safeParse(filters).success);
  assert.ok(searchSchema.safeParse({ ...filters, minBudget: "0", maxBudget: "0", availableFrom: "2028-02-29" }).success);
  for (const change of [{ minBudget: "-1" }, { maxBudget: "abc" }, { minBudget: "2", maxBudget: "1" }, { availableFrom: "2026-02-29" }]) {
    assert.equal(searchSchema.safeParse({ ...filters, ...change }).success, false);
  }
});
test("Soumissions locales réussie et refusée", async () => {
  assert.deepEqual(await Promise.all([simulateSubmission(), simulateSubmission(valid.email), simulateSubmission("erreur@example.test")]), [true, true, false]);
});
