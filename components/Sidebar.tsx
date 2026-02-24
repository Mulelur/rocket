import React from "react";
import { Button } from "@/components/ui/button";

import { Plus, Folder, Clock, Star, Trash2 } from "lucide-react";

interface Request {
  id: string;
  name: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  timestamp: Date;
}

interface SidebarProps {
  requests: Request[];
  activeRequest: Request | null;
  onSelectRequest: (request: Request) => void;
  onCreateRequest: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  requests,
  activeRequest,
  onSelectRequest,
  onCreateRequest,
}) => {
  const getMethodColor = (method: string) => {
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

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-2 border-b border-gray-100">
        <Button
          onClick={onCreateRequest}
          className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          <span>New Request</span>
        </Button>
      </div>

      <div className="p-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <Clock size={14} />
            <span>Recent Requests</span>
          </div>

          {requests.map((request) => (
            <div
              key={request.id}
              onClick={() => onSelectRequest(request)}
              className={`group flex items-center space-x-3 p-2 rounded-lg cursor-pointer transition-colors ${
                activeRequest?.id === request.id
                  ? "bg-blue-50 border border-blue-200"
                  : "hover:bg-gray-50"
              }`}
            >
              <span
                className={`px-2 py-1 text-xs font-medium rounded ${getMethodColor(
                  request.method
                )}`}
              >
                {request.method}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {request.name}
                </p>
                <p className="text-xs text-gray-500 truncate">{request.url}</p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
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
