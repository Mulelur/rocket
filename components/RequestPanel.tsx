import React, { useState } from "react";
import { Send } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";

import Editor from "@monaco-editor/react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import HeadersEditor from "./HeadersEditor";
import AuthEditor from "./AuthEditor";
import { Request } from "@/types";
import { useAppStatusStore } from "@/store/useStore";
import { useOfflineStore } from "@/store/OfflineStore";

interface RequestPanelProps {
  request: Request | null;
  onUpdateRequest: (request: Request) => void;
  onSendRequest: (request: Request) => void;
  isLoading: boolean;
  sizes: number[];
}

const RequestPanel: React.FC<RequestPanelProps> = ({
  request,
  onUpdateRequest,
  onSendRequest,
  isLoading,
  sizes,
}) => {
  const [activeTab, setActiveTab] = useState<"headers" | "body" | "auth">(
    "headers",
  );
  const updateRequest = useMutation(api.collections.updateNode);

  const isOnline = useAppStatusStore((s) => s.isOnline);
  const updateOffline = useOfflineStore((s) => s.updateRequest);

  if (!request) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="text-gray-400" size={24} />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Select a request to get started
          </h3>
          <p className="text-gray-500">
            Choose a request from the sidebar or create a new one
          </p>
        </div>
      </div>
    );
  }

  const handleMethodChange = async (method: string) => {
    onUpdateRequest({ ...request, method });

    if (isOnline) {
      await updateRequest({ id: request._id, method });
    } else {
      updateOffline(request._id, { method });
    }
  };

  const handleUrlChange = async (url: string) => {
    // onUpdateRequest({ ...request, url });

    // await updateRequest({ id: request._id, url });
    onUpdateRequest({ ...request, url });

    if (isOnline) {
      await updateRequest({ id: request._id, url });
    } else {
      updateOffline(request._id, { url });
    }
  };

  const handleAuthChange = async (auth: any) => {
    // onUpdateRequest({ ...request, auth });

    // await updateRequest({ id: request._id, auth });
    onUpdateRequest({ ...request, auth });

    if (isOnline) {
      await updateRequest({ id: request._id, auth });
    } else {
      updateOffline(request._id, { auth });
    }
  };

  const handleHeadersChange = async (headers: any) => {
    // onUpdateRequest({ ...request, headers });

    // await updateRequest({ id: request._id, headers });
    onUpdateRequest({ ...request, headers });

    if (isOnline) {
      await updateRequest({ id: request._id, headers });
    } else {
      updateOffline(request._id, { headers });
    }
  };
  const handleNameChange = async (name: string) => {
    // Optimistically update local state
    // onUpdateRequest({ ...request, name });

    // // Then update backend
    // await updateRequest({ id: request._id, name });
    onUpdateRequest({ ...request, name });

    if (isOnline) {
      await updateRequest({ id: request._id, name });
    } else {
      updateOffline(request._id, { name });
    }
  };

  const handleBodyChange = (body: string) => {
    onUpdateRequest({ ...request, body });
  };

  const methods = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];

  return (
    <div className="flex-1 bg-white flex flex-col h-full">
      <div className="p-2 border-b border-gray-200">
        <div className="mb-2">
          <Input
            type="text"
            value={request.name}
            onChange={(e) => handleNameChange(e.target.value)}
            className="text-lg font-semibold text-gray-900 bg-transparent border-none outline-none focus:bg-gray-50 px-2 py-1 rounded"
            placeholder="Request name"
          />
        </div>
        <div className="flex space-x-2">
          <Select
            value={request.method || methods[0]}
            onValueChange={(value: any) => handleMethodChange(value || "get")}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {methods.map((method) => (
                <SelectItem key={method} value={method}>
                  {method}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="text"
            value={request.url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="Enter request URL"
            className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            onClick={() => onSendRequest(request)}
            disabled={!request.url || isLoading}
            className="px-6 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 transition-colors"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send size={16} />
            )}
            <span>{isLoading ? "Sending..." : "Send"}</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col  min-h-0">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 overflow-x-auto no-scrollbar">
            {[
              { key: "headers", label: "Headers" },
              { key: "body", label: "Body" },
              { key: "auth", label: "Auth" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`py-3 px-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.key
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 p-4 overflow-auto h-full">
          {activeTab === "headers" && (
            <div className="p-4">
              <HeadersEditor
                headers={request.headers}
                onChange={(headers) => handleHeadersChange(headers)}
              />
            </div>
          )}

          {activeTab === "body" && (
            <div
              className={"space-y-4 max-h-64 overflow-y-auto px-2"}
              style={{ height: `${sizes[0] * 8}px` }}
            >
              <h3 className="text-sm font-medium text-gray-900">
                Request Body
              </h3>
              <Editor
                height={sizes[0] * 4}
                defaultLanguage="json"
                theme="light" // or "light"
                value={request.body}
                onChange={(value) => handleBodyChange(value || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  wordWrap: "on",
                  automaticLayout: true,
                }}
              />
            </div>
          )}

          {activeTab === "auth" && (
            <div className="p-6">
              <AuthEditor
                value={request.auth || { type: "none" }}
                onChange={(auth) => handleAuthChange(auth)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestPanel;
