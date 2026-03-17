import React from "react";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";

import {
  Plus,
  Folder,
  Clock,
  Star,
  Trash2,
  Globe,
  Send,
  Lock,
} from "lucide-react";
import CollectionsTree from "./CollectionsTree";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMutation } from "convex/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/convex/_generated/api";
import { getMethodColor } from "@/lib/utils";
import { useAppStatusStore } from "@/store/useStore";
import { useOfflineStore } from "@/store/OfflineStore";

interface Request {
  _id: string;
  name: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  timestamp: Date;
}

interface SidebarProps {
  requests: any;
  activeRequest: Request | null;
  activeTab: any;
  setActiveTab?: (tab: string) => void;
  onSelectRequest: (request: Request) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  requests = [],
  activeTab,
  activeRequest,
  setActiveTab,
  onSelectRequest,
}) => {
  const { isSignedIn } = useUser();
  const [open, setOpen] = React.useState(false);
  const createFolder = useMutation(api.collections.createFolder);
  const createRequest = useMutation(api.collections.createRequest);

  const deleteNode = useMutation(api.collections.deleteNode);

  const isOnline = useAppStatusStore((s) => s.isOnline);

  const addOffline = useOfflineStore((s) => s.addRequest);

  const onCreateFolder = async () => {
    await createFolder({ name: "New Folder" });
    setOpen(false);
  };

  const onCreateRequest = async () => {
    const newRequest = {
      name: "New Request",
      method: "GET",
      url: "",
      headers: {},
      body: "",
      type: "request",
      timestamp: Date.now(),
    };

    if (isOnline) {
      await createRequest(newRequest);
    } else {
      addOffline({
        ...newRequest,
        id: crypto.randomUUID(),
        type: "request",
      });
    }

    setOpen(false);
  };

  const handelDeleteNode = async (nodeId: any) => {
    try {
      await deleteNode({ id: nodeId });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="px-4 py-2 border-b border-gray-100 flex items-center">
        <h2 className="mr-auto">Workspace</h2>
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
                onClick={() => {
                  onCreateRequest();
                  setOpen(false);
                }}
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Send className="text-green-600" size={20} />
                <div className="text-left">
                  <p className="font-medium">Request</p>
                  <p className="text-xs text-gray-500">
                    Create a new API request
                  </p>
                </div>
              </button>

              {/* Folder */}
              <button
                disabled={!isOnline}
                onClick={onCreateFolder}
                className={`flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 ${!isOnline && "bg-gray-100"}`}
              >
                <Folder className="text-blue-600" size={20} />
                <div className="text-left">
                  <p className="font-medium">Collection</p>
                  <p className="text-xs text-gray-500">
                    Organize requests in folders
                  </p>
                </div>
              </button>

              {/* Environment */}
              <button
                disabled
                onClick={() => {
                  console.log("Create Environment");
                  setOpen(false);
                }}
                className={`flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 ${isOnline && "bg-gray-100"}`}
              >
                <Globe className="text-purple-600" size={20} />
                <div className="text-left">
                  <p className="font-medium">Environment</p>
                  <p className="text-xs text-gray-500">
                    Store variables like API URLs
                  </p>
                </div>
              </button>
            </div>
          </DialogContent>
        </Dialog>
        {/* <Button onClick={createF}>
          <span>New</span>
        </Button> */}
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs
          value={activeTab} // controlled by parent
          onValueChange={(value) => setActiveTab?.(value)}
          defaultValue="requests"
          className="h-full flex flex-col"
        >
          <TabsList className="grid grid-cols-2 mx-4 mt-3">
            <TabsTrigger value="requests" className="flex gap-2">
              <Clock size={14} /> Requests
            </TabsTrigger>

            <TabsTrigger
              value="collections"
              className="flex gap-2"
              disabled={!isOnline}
            >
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

              {requests.map((request: any) => (
                <div
                  key={request._id}
                  onClick={() => onSelectRequest(request)}
                  className={`group flex items-center space-x-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    activeRequest?._id === request._id
                      ? "bg-blue-50 border border-blue-200"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${getMethodColor(
                      request.method,
                    )}`}
                  >
                    {request.method}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {request.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {request.url}
                    </p>
                  </div>

                  <button
                    onClick={() => handelDeleteNode(request._id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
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

            <CollectionsTree onSelectRequest={onSelectRequest} />
          </TabsContent>
        </Tabs>
      </div>

      <div className="mt-auto p-4 border-t border-gray-100">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Star size={14} />
          <span>Favorites</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">No favorites yet</p>
      </div>
    </div>
  );
};

export default Sidebar;
