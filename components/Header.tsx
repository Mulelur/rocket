import React from "react";
import { Zap, Settings, User, HelpCircle, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import {
  Status,
  StatusIndicator,
  StatusLabel,
} from "@/components/kibo-ui/status";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAppStatusStore } from "@/store/useStore";

const Header: React.FC = () => {
  const { isSignedIn } = useUser();

  const createUserMutation = useMutation(api.users.createUserIfNotExists);

  const setSignedIn = useAppStatusStore((s) => s.setSignedIn);

  React.useEffect(() => {
    if (isSignedIn) {
      setSignedIn(true);
      createUserMutation().catch((err) =>
        console.error("Failed to create/get Convex user:", err),
      );
    } else {
      setSignedIn(false);
    }
  }, [isSignedIn, createUserMutation]);

  const isOnline = useAppStatusStore((s) => s.isOnline);

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="text-white" size={18} />
          </div>
          <div className="flex gap-2">
            <h1 className="text-xl font-bold text-gray-900">Rocket</h1>
            {isOnline ? (
              <Status status="online">
                <StatusIndicator />
                <StatusLabel />
              </Status>
            ) : (
              <Status status="offline">
                <StatusIndicator />
                <StatusLabel />
              </Status>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <HelpCircle size={20} />
          </button>
          {/* <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={20} />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
           
          </button> */}
          {!isSignedIn ? (
            <SignInButton mode="modal">
              <Button className="bg-blue-600 text-white hover:bg-blue-700">
                Login
              </Button>
            </SignInButton>
          ) : (
            <UserButton />
          )}
          {/* <Button className="flex items-center justify-center space-x-1 bg-blue-600 text-white px-2 rounded-lg hover:bg-blue-700 transition-colors">
            <LogIn />
            <span>Login</span>
          </Button>
          <Button className="flex items-center rounded-full bg-green-600 border-white justify-center space-x-1 text-white px-2 hover:bg-green-700 transition-colors">
            <User size={20} />
          </Button> */}
        </div>
      </div>
    </div>
  );
};

export default Header;
