import React from "react";
import { Button } from "@/components/ui/button";

import { Plus, Folder, Clock, Trash2, Globe, Send } from "lucide-react";
import CollectionsTree from "./CollectionsTree";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutation } from "convex/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/convex/_generated/api";
import { cn, createLocalId, getMethodColor } from "@/lib/utils";
import { useAppStatusStore } from "@/store/useStore";
import { useOfflineStore } from "@/store/OfflineStore";
import type { Request } from "@/types";

interface SidebarProps {
  requests: Request[];
  isLoading?: boolean;
  isSignedIn: boolean;
  activeRequest: Request | null;
  activeTab: string;
  setActiveTab?: (tab: string) => void;
  onSelectRequest: (node: Request) => void;
  onDeleteNode: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  requests = [],
  isLoading,
  isSignedIn,
  activeTab,
  activeRequest,
  setActiveTab,
  onSelectRequest,
  onDeleteNode,
}) => {
  const [open, setOpen] = React.useState(false);
  const createFolder = useMutation(api.collections.createFolder);
  const createRequest = useMutation(api.collections.createRequest);

  const isOnline = useAppStatusStore((s) => s.isOnline);
  const addOffline = useOfflineStore((s) => s.addRequest);

  const onCreateFolder = async () => {
    setOpen(false);
    try {
      const name = "New Folder";
      const id = await createFolder({ name });
      setActiveTab?.("collections");
      onSelectRequest({ _id: id, name, type: "folder" });
    } catch (err) {
      console.error("Failed to create folder:", err);
    }
  };

  const onCreateRequest = async () => {
    setOpen(false);
    const newRequest = {
      name: "New Request",
      method: "GET",
      url: "",
      headers: {},
      body: "",
      timestamp: Date.now(),
    };

    try {
      if (isOnline) {
        const id = await createRequest(newRequest);
        onSelectRequest({ ...newRequest, _id: id, type: "request" });
      } else {
        const localRequest = {
          ...newRequest,
          _id: createLocalId(),
          type: "request" as const,
        };
        addOffline(localRequest);
        onSelectRequest(localRequest);
      }
      setActiveTab?.("requests");
    } catch (err) {
      console.error("Failed to create request:", err);
    }
  };

  return (
    <aside className="w-72 sm:w-80 h-full bg-white border-r border-gray-200 flex flex-col">
      <div className="px-4 py-2 border-b border-gray-100 flex items-center">
        <h2 className="mr-auto font-medium text-gray-900">Workspace</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} />
              <span>New</span>
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>Create New</DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 gap-3 mt-4">
              {/* Request */}
              <button
                onClick={onCreateRequest}
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Send className="text-green-600" size={20} />
                <div className="text-left">
                  <p className="font-medium">Request</p>
                  <p className="text-xs text-gray-500">
                    Create a new API request
                    {!isOnline && " (saved in this browser until you sign in)"}
                  </p>
                </div>
              </button>

              {/* Folder */}
              <button
                disabled={!isOnline}
                onClick={onCreateFolder}
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-60"
              >
                <Folder className="text-blue-600" size={20} />
                <div className="text-left">
                  <p className="font-medium">Collection</p>
                  <p className="text-xs text-gray-500">
                    {isOnline
                      ? "Organize requests in folders"
                      : "Sign in to create collections"}
                  </p>
                </div>
              </button>

              {/* Environment */}
              <button
                disabled
                className="flex items-center gap-3 p-3 border rounded-lg cursor-not-allowed bg-gray-50 opacity-60"
              >
                <Globe className="text-purple-600" size={20} />
                <div className="text-left">
                  <p className="font-medium">Environment</p>
                  <p className="text-xs text-gray-500">
                    Store variables like API URLs (coming soon)
                  </p>
                </div>
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs
          value={activeTab || "requests"}
          onValueChange={(value) => setActiveTab?.(value)}
          className="h-full flex flex-col"
        >
          <TabsList className="grid grid-cols-2 mx-4 mt-3">
            <TabsTrigger value="requests" className="flex gap-2">
              <Clock size={14} /> Requests
            </TabsTrigger>

            <TabsTrigger value="collections" className="flex gap-2">
              <Folder size={14} /> Collections
            </TabsTrigger>
          </TabsList>

          {/* REQUESTS TAB */}
          <TabsContent value="requests" className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                <Clock size={14} />
                <span>Recent Requests</span>
              </div>

              {isLoading && requests.length === 0 ? (
                <div className="space-y-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-3 p-2">
                      <Skeleton className="h-6 w-12 rounded" />
                      <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-3.5 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : requests.length === 0 ? (
                <div className="rounded-lg border border-dashed p-4 text-center">
                  <Send className="mx-auto mb-2 text-gray-300" size={20} />
                  <p className="text-sm font-medium text-gray-700">
                    No requests yet
                  </p>
                  <p className="text-xs text-gray-500 mb-3">
                    Create one to start testing an API.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={onCreateRequest}
                    className="gap-1"
                  >
                    <Plus size={14} /> New request
                  </Button>
                </div>
              ) : (
                requests.map((request) => (
                  <div
                    key={request._id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectRequest(request)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") onSelectRequest(request);
                    }}
                    className={cn(
                      "group flex items-center space-x-3 p-2 rounded-lg cursor-pointer border transition-colors",
                      activeRequest?._id === request._id
                        ? "bg-blue-50 border-blue-200"
                        : "border-transparent hover:bg-gray-50",
                    )}
                  >
                    <span
                      className={`w-14 shrink-0 text-center py-1 text-xs font-medium rounded ${getMethodColor(
                        request.method,
                      )}`}
                    >
                      {request.method}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {request.name || "Untitled request"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {request.url || "No URL"}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNode(request._id);
                      }}
                      className="opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                      aria-label={`Delete ${request.name}`}
                      title="Delete request"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          {/* COLLECTIONS TAB */}
          <TabsContent
            value="collections"
            className="flex-1 overflow-y-auto p-4"
          >
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
              <Folder size={14} />
              <span>Collections</span>
            </div>

            {isSignedIn ? (
              <CollectionsTree
                activeId={activeRequest?._id}
                onSelectRequest={onSelectRequest}
                onDeleteNode={onDeleteNode}
                onCreateCollection={onCreateFolder}
              />
            ) : (
              <div className="rounded-lg border border-dashed p-4 text-center">
                <Folder className="mx-auto mb-2 text-gray-300" size={20} />
                <p className="text-sm font-medium text-gray-700">
                  Sign in to use collections
                </p>
                <p className="text-xs text-gray-500">
                  Collections are stored in your account so you can organize
                  requests into folders.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </aside>
  );
};

export default Sidebar;
