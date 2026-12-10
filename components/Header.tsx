import React from "react";
import { Rocket, HelpCircle, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";
import {
  Status,
  StatusIndicator,
  StatusLabel,
} from "@/components/kibo-ui/status";
import { useConvexAuth, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAppStatusStore } from "@/store/useStore";

const REPO_URL = "https://github.com/mulelur/rocket#readme";

interface HeaderProps {
  onToggleSidebar?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  // Use Convex's auth state (not just Clerk's) so we only talk to Convex once
  // it has actually accepted the Clerk token.
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { isLoaded: clerkLoaded, isSignedIn: clerkSignedIn } = useAuth();
  // Signed in to Clerk but Convex rejected the token: usually a missing
  // "convex" JWT template or a wrong CLERK_JWT_ISSUER_DOMAIN.
  const authMisconfigured = clerkSignedIn && !isLoading && !isAuthenticated;

  const createUserMutation = useMutation(api.users.createUserIfNotExists);
  const setSignedIn = useAppStatusStore((s) => s.setSignedIn);
  const isOnline = useAppStatusStore((s) => s.isOnline);
  const hasInternet = useAppStatusStore((s) => s.hasInternet);

  React.useEffect(() => {
    setSignedIn(isAuthenticated);
    if (isAuthenticated) {
      createUserMutation().catch((err) =>
        console.error("Failed to create/get Convex user:", err),
      );
    }
  }, [isAuthenticated, createUserMutation, setSignedIn]);

  return (
    <header className="bg-white border-b border-gray-200 px-3 sm:px-6 py-1">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          {onToggleSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="md:hidden p-2 -ml-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
              aria-label="Toggle sidebar"
            >
              <Menu size={20} />
            </button>
          )}
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Rocket className="text-white" size={18} />
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-gray-900">Rocket</h1>
            {isOnline ? (
              <Status
                status="online"
                title="Signed in - requests sync to the cloud"
              >
                <StatusIndicator />
                <StatusLabel>Synced</StatusLabel>
              </Status>
            ) : !hasInternet ? (
              <Status status="offline" title="No internet connection">
                <StatusIndicator />
                <StatusLabel>Offline</StatusLabel>
              </Status>
            ) : authMisconfigured ? (
              <Status
                status="degraded"
                title="Signed in, but the Convex backend rejected the session. Check the Clerk JWT template and CLERK_JWT_ISSUER_DOMAIN."
              >
                <StatusIndicator />
                <StatusLabel>Not synced</StatusLabel>
              </Status>
            ) : (
              <Status
                status="degraded"
                title="Signed out - requests are saved in this browser only"
                className="hidden sm:flex"
              >
                <StatusIndicator />
                <StatusLabel>Local only</StatusLabel>
              </Status>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            title="Help & source code"
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HelpCircle size={20} />
          </a>
          {!clerkLoaded ? (
            <div className="w-8 h-8 rounded-full bg-gray-100 animate-pulse" />
          ) : !clerkSignedIn ? (
            <SignInButton mode="modal">
              <Button className="bg-blue-600 text-white hover:bg-blue-700">
                Sign in
              </Button>
            </SignInButton>
          ) : (
            <UserButton />
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
