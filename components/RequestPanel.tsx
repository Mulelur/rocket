import React, { useEffect, useRef, useState } from "react";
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
import type { Id } from "@/convex/_generated/dataModel";
import HeadersEditor from "./HeadersEditor";
import AuthEditor from "./AuthEditor";
import type { Request, RequestAuth } from "@/types";
import { useOfflineStore } from "@/store/OfflineStore";
import { isLocalId } from "@/lib/utils";

interface RequestPanelProps {
  request: Request;
  onUpdateRequest: (request: Request) => void;
  onSendRequest: (request: Request) => void;
  isLoading: boolean;
}

const METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];
const BODY_SAVE_DELAY_MS = 500;

type Persistable = Partial<
  Pick<Request, "name" | "method" | "url" | "headers" | "body" | "auth">
>;

const RequestPanel: React.FC<RequestPanelProps> = ({
  request,
  onUpdateRequest,
  onSendRequest,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState<"headers" | "body" | "auth">(
    "headers",
  );
  const updateRequest = useMutation(api.collections.updateNode);
  const updateOffline = useOfflineStore((s) => s.updateRequest);
  const bodyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLocal = isLocalId(request._id);
  const bodyAllowed = !["GET", "HEAD"].includes(
    (request.method || "GET").toUpperCase(),
  );

  /** Updates the UI immediately and saves to Convex (or the local store). */
  const update = (changes: Persistable, persist = true) => {
    onUpdateRequest({ ...request, ...changes });
    if (persist) save(changes);
  };

  const save = (changes: Persistable) => {
    if (isLocal) {
      updateOffline(request._id, changes);
      return;
    }
    updateRequest({ id: request._id as Id<"nodes">, ...changes }).catch(
      (err) => console.error("Failed to save request:", err),
    );
  };

  // Body edits fire on every keystroke, so save them with a small debounce.
  const handleBodyChange = (body: string) => {
    update({ body }, false);
    if (bodyTimer.current) clearTimeout(bodyTimer.current);
    bodyTimer.current = setTimeout(() => save({ body }), BODY_SAVE_DELAY_MS);
  };

  // Flush a pending body save if the panel unmounts (e.g. switching requests).
  const flushBodyRef = useRef<() => void>(() => {});
  flushBodyRef.current = () => save({ body: request.body ?? "" });
  useEffect(() => {
    return () => {
      if (bodyTimer.current) {
        clearTimeout(bodyTimer.current);
        flushBodyRef.current();
      }
    };
  }, []);

  const send = () => {
    if (request.url && !isLoading) onSendRequest(request);
  };

  return (
    <div className="bg-white flex flex-col h-full">
      <div className="p-2 border-b border-gray-200">
        <div className="mb-2">
          <Input
            type="text"
            value={request.name}
            onChange={(e) => update({ name: e.target.value })}
            className="text-lg font-semibold text-gray-900 bg-transparent border-none outline-none focus:bg-gray-50 px-2 py-1 rounded"
            placeholder="Request name"
            aria-label="Request name"
          />
        </div>
        <div className="flex gap-2">
          <Select
            value={request.method || METHODS[0]}
            onValueChange={(value) => update({ method: value || "GET" })}
          >
            <SelectTrigger className="min-w-0 w-28 sm:w-36 shrink-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {METHODS.map((method) => (
                <SelectItem key={method} value={method}>
                  {method}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="text"
            value={request.url ?? ""}
            onChange={(e) => update({ url: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder="https://api.example.com/users"
            aria-label="Request URL"
            className="flex-1 min-w-0 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            onClick={send}
            disabled={!request.url || isLoading}
            className="px-3 sm:px-6 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 transition-colors"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send size={16} />
            )}
            <span className="hidden sm:inline">
              {isLoading ? "Sending..." : "Send"}
            </span>
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 overflow-x-auto no-scrollbar">
            {[
              { key: "headers", label: "Headers" },
              { key: "body", label: "Body" },
              { key: "auth", label: "Auth" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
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

        <div className="flex-1 min-h-0 overflow-auto">
          {activeTab === "headers" && (
            <div className="p-4">
              <HeadersEditor
                headers={request.headers ?? {}}
                onChange={(headers) => update({ headers })}
              />
            </div>
          )}

          {activeTab === "body" && (
            <div className="h-full flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">
                  Request Body
                </h3>
                {!bodyAllowed && (
                  <span className="text-xs text-amber-600">
                    {(request.method || "GET").toUpperCase()} requests are sent
                    without a body
                  </span>
                )}
              </div>
              <div className="flex-1 min-h-[160px] border rounded-lg overflow-hidden">
                <Editor
                  height="100%"
                  defaultLanguage="json"
                  theme="light"
                  value={request.body ?? ""}
                  onChange={(value) => handleBodyChange(value || "")}
                  loading={
                    <div className="text-sm text-gray-400">
                      Loading editor...
                    </div>
                  }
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
            </div>
          )}

          {activeTab === "auth" && (
            <div className="p-4 sm:p-6">
              <AuthEditor
                value={request.auth || { type: "none" }}
                onChange={(auth: RequestAuth) => update({ auth })}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestPanel;
