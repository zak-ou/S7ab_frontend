"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, BackendError, friendlyError, sessionCookie } from "@/lib/backend";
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
    const csrf = await api("/auth/csrf");
    const { token } = await csrf.json() as { token: string };
    const cookie = csrf.headers.getSetCookie().map(h => h.split(";")[0]).find(h => h.startsWith("__Host-s7hab-csrf="));
    if (!cookie) throw new BackendError(503);
    const response = await api("/auth/login", { method: "POST", headers: {
      "Content-Type": "application/json", Cookie: cookie, "X-CSRF-TOKEN": token,
    }, body: JSON.stringify(result.data) });
    const session = await response.json() as { accessToken: string; expiresIn: number };
    (await cookies()).set(sessionCookie, session.accessToken, { httpOnly: true, sameSite: "lax", path: "/",
      secure: process.env.NODE_ENV === "production" && process.env.S7HAB_LOCAL_HTTP !== "1", maxAge: session.expiresIn });
  } catch (error) {
    return { error: error instanceof BackendError && error.status === 401
      ? "Adresse e-mail ou mot de passe incorrect." : friendlyError(error) };
  }
  const allowed = ["/my-listings/new", "/messages", "/profile", "/profile/verification", "/admin/verifications", "/experiences", "/admin/reviews", "/expenses"].includes(destination) ||
    /^\/listings\/[\da-f-]{36}$/i.test(destination);
  redirect(allowed ? destination : "/my-listings");
}

export async function logoutAccount() {
  (await cookies()).delete(sessionCookie);
  redirect("/login");
}
