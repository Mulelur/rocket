"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { useEffect } from "react";

import SetupRequired from "@/components/SetupRequired";
import { useAppStatusStore } from "@/store/useStore";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

export default function Providers({ children }: { children: React.ReactNode }) {
  const setInternet = useAppStatusStore((s) => s.setInternet);

  useEffect(() => {
    const updateStatus = () => setInternet(navigator.onLine);

    updateStatus(); // initial check

    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, [setInternet]);

  if (!convex || !clerkPublishableKey) {
    const missing = [
      !convexUrl && "NEXT_PUBLIC_CONVEX_URL",
      !clerkPublishableKey && "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY",
    ].filter((name): name is string => Boolean(name));

    return <SetupRequired missing={missing} />;
  }

  return (
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}
