import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getMethodColor = (method = "") => {
  switch (method.toLowerCase()) {
    case "get":
      return "text-green-600 bg-green-100";
    case "post":
      return "text-blue-600 bg-blue-100";
    case "put":
      return "text-orange-600 bg-orange-100";
    case "delete":
      return "text-red-600 bg-red-100";
    case "patch":
      return "text-purple-600 bg-purple-100";
    default:
      return "text-gray-600 bg-gray-100";
  }
};

/** Requests created while signed out/offline use `local-` ids. */
export const LOCAL_ID_PREFIX = "local-";

export function isLocalId(id: string | undefined | null) {
  return typeof id === "string" && id.startsWith(LOCAL_ID_PREFIX);
}

export function createLocalId() {
  return `${LOCAL_ID_PREFIX}${crypto.randomUUID()}`;
}

/** Adds a scheme to URLs typed without one (http for localhost, https otherwise). */
export function normalizeUrl(url: string) {
  const trimmed = url.trim();
  if (/^[a-z][a-z\d+\-.]*:\/\//i.test(trimmed)) return trimmed;
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)(:|\/|$)/i.test(
    trimmed,
  );
  return `${isLocal ? "http" : "https"}://${trimmed}`;
}

/** UTF-8 safe base64 encoding (btoa alone throws on non-Latin1 characters). */
export function toBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary);
}
