import React, { useState } from "react";
import { Send, Plus, Trash2, Eye, EyeOff } from "lucide-react";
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

interface Request {
  id: string;
  name: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  timestamp: Date;
}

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
    "headers"
  );
  const [showAuthToken, setShowAuthToken] = useState(false);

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

  const handleMethodChange = (method: string) => {
    onUpdateRequest({ ...request, method });
  };

  const handleUrlChange = (url: string) => {
    onUpdateRequest({ ...request, url });
  };

  const handleNameChange = (name: string) => {
    onUpdateRequest({ ...request, name });
  };

  const handleHeaderChange = (key: string, value: string, oldKey?: string) => {
    const newHeaders = { ...request.headers };
    if (oldKey && oldKey !== key) {
      delete newHeaders[oldKey];
    }
    if (key && value) {
      newHeaders[key] = value;
    } else if (key) {
      delete newHeaders[key];
    }
    onUpdateRequest({ ...request, headers: newHeaders });
  };

  const handleBodyChange = (body: string) => {
    onUpdateRequest({ ...request, body });
  };

  const addHeader = () => {
    const newHeaders = { ...request.headers, "": "" };
    onUpdateRequest({ ...request, headers: newHeaders });
  };

  const removeHeader = (key: string) => {
    const newHeaders = { ...request.headers };
    delete newHeaders[key];
    onUpdateRequest({ ...request, headers: newHeaders });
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
            defaultValue={request.method || methods[0]}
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

        <div className="flex-1 p-6 overflow-auto h-full">
          {activeTab === "headers" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">Headers</h3>
                <button
                  onClick={addHeader}
                  className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700"
                >
                  <Plus size={14} />
                  <span>Add Header</span>
                </button>
              </div>

              <div className="space-y-2">
                {Object.entries(request.headers).map(([key, value], index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={key}
                      onChange={(e) =>
                        handleHeaderChange(e.target.value, value, key)
                      }
                      placeholder="Header name"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => handleHeaderChange(key, e.target.value)}
                      placeholder="Header value"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => removeHeader(key)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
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
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-900">
                Authentication
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Authorization Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">No Auth</option>
                    <option value="bearer">Bearer Token</option>
                    <option value="basic">Basic Auth</option>
                    <option value="api-key">API Key</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Token
                  </label>
                  <div className="relative">
                    <input
                      type={showAuthToken ? "text" : "password"}
                      placeholder="Enter your authentication token"
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAuthToken(!showAuthToken)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      {showAuthToken ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">
                    Quick Setup
                  </h4>
                  <p className="text-sm text-blue-700">
                    Add your authentication token to automatically include it in
                    request headers. This will be added as "Authorization:
                    Bearer [token]" header.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestPanel;
