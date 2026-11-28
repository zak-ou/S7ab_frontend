import "server-only";

export const apiBaseUrl = (process.env.API_SERVER_URL?.trim() || process.env.NEXT_PUBLIC_API_URL?.trim())?.replace(/\/+$/, "") || undefined;
