"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, BackendError, friendlyError } from "@/lib/backend";
import { accessCookie, refreshCookie } from "./cookie-names";
import { safeDestination } from "./destination";
import { authPost, sessionCookies } from "./session";
import { loginSchema, accountSchema } from "./schemas/auth";

export async function registerAccount(values: unknown) {
  const result = accountSchema.safeParse(values);
  if (!result.success) return { error: result.error.issues[0].message };
  const { firstName, lastName, phone, email, password } = result.data;
  try {
    await api("/auth/register", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, phoneNumber: phone, email, password }) });
    return { error: "" };
  } catch (error) { return { error: friendlyError(error) }; }
}

export async function loginAccount(destination: string, _previous: { error: string }, form: FormData) {
  const result = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!result.success) return { error: result.error.issues[0].message };
  try {
    const response = await authPost("login", result.data);
    const store = await cookies();
    for (const cookie of await sessionCookies(response)) store.set(cookie);
  } catch (error) {
    return { error: error instanceof BackendError && error.status === 401
      ? "Adresse e-mail ou mot de passe incorrect." : friendlyError(error) };
  }
  redirect(safeDestination(destination) ?? "/my-listings");
}

export async function logoutAccount() {
  const store = await cookies();
  const refresh = store.get(refreshCookie)?.value;
  if (refresh) {
    try { await authPost("logout", undefined, refresh); }
    catch { redirect("/settings?logout=retry"); }
  }
  store.delete(accessCookie);
  store.delete(refreshCookie);
  redirect("/login");
}
