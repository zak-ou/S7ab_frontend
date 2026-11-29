const areas = new Set(["dashboard", "profile", "my-listings", "messages", "expenses", "settings", "experiences", "favorites", "listings", "notifications"]);
const uuid = "[0-9a-fA-F-]{36}";
const detail = new RegExp(`^/(?:messages/${uuid}|expenses/${uuid}|my-listings/${uuid}/(?:edit|photos)|listings/${uuid})$`);

export function safeDestination(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 1500 || !value.startsWith("/") || /[\\\u0000-\u001f\u007f#]/.test(value)) return;
  const [path] = value.split("?");
  if (areas.has(path.slice(1)) || ["/profile/verification", "/my-listings/new", "/admin/verifications", "/admin/reviews"].includes(path) ||
      detail.test(path)) return value;
}

export function sessionLink(path: string, destination: string) {
  return path + "?" + new URLSearchParams({ returnTo: destination });
}
