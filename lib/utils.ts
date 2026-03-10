import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getMethodColor = (method: string) => {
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

export function getGuestId() {
  const guestId = crypto.randomUUID();

  return guestId;
}
