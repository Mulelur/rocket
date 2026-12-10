import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Eye,
  Code,
  Clock,
  Database,
} from "lucide-react";
import Editor from "@monaco-editor/react";
import type { ApiResponse } from "@/types";

interface ResponsePanelProps {
  response: ApiResponse | null;
  isLoading: boolean;
}

const getStatusColor = (status: number) => {
  if (status >= 200 && status < 300) return "text-green-600 bg-green-100";
  if (status >= 300 && status < 400) return "text-yellow-600 bg-yellow-100";
  if (status >= 400 && status < 500) return "text-orange-600 bg-orange-100";
  if (status >= 500) return "text-red-600 bg-red-100";
  return "text-gray-600 bg-gray-100";
};

const formatBytes = (bytes: number) => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

/** Picks an editor language / file extension from the response content type. */
const getFormat = (response: ApiResponse) => {
  if (response.json !== undefined) return { language: "json", ext: "json" };
  const type = response.contentType.toLowerCase();
  if (type.includes("html")) return { language: "html", ext: "html" };
  if (type.includes("xml")) return { language: "xml", ext: "xml" };
  if (type.includes("css")) return { language: "css", ext: "css" };
  if (type.includes("javascript")) return { language: "javascript", ext: "js" };
  return { language: "plaintext", ext: "txt" };
};

const ResponsePanel: React.FC<ResponsePanelProps> = ({
  response,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState<"body" | "headers" | "cookies">(
    "body",
  );
  const [viewMode, setViewMode] = useState<"pretty" | "raw">("pretty");
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Sending request...</p>
        </div>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white p-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Eye className="text-gray-400" size={24} />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No response yet
          </h3>
          <p className="text-gray-500">
            Hit <span className="font-medium">Send</span> (or press Enter in the
            URL bar) to see the response here
          </p>
        </div>
      </div>
    );
  }

  const format = getFormat(response);
  const displayed =
    viewMode === "pretty" && response.json !== undefined
      ? JSON.stringify(response.json, null, 2)
      : response.body;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(displayed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy response:", err);
    }
  };

  const downloadResponse = () => {
    const blob = new Blob([displayed], {
      type: response.contentType || "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `response.${format.ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const headerEntries = Object.entries(response.headers);

  return (
    <div className="h-full bg-white flex flex-col min-h-0">
      <div className="flex flex-wrap gap-2 px-4 sm:px-6 py-1 border-b border-gray-200 items-center justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span
            className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(
              response.status,
            )}`}
          >
            {response.status} {response.statusText}
          </span>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Clock size={14} />
            <span>{response.time} ms</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Database size={14} />
            <span>{formatBytes(response.size)}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={copyToClipboard}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            title="Copy response"
            aria-label="Copy response"
          >
            {copied ? (
              <Check size={16} className="text-green-600" />
            ) : (
              <Copy size={16} />
            )}
          </button>
          <button
            onClick={downloadResponse}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            title="Download response"
            aria-label="Download response"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      <div className="border-b border-gray-200 flex items-center justify-between pr-4">
        <nav className="flex space-x-6 sm:space-x-8 px-4 sm:px-6">
          {[
            { key: "body", label: "Body" },
            { key: "headers", label: `Headers (${headerEntries.length})` },
            { key: "cookies", label: "Cookies" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`py-2 px-1 sm:px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        {activeTab === "body" && response.json !== undefined && (
          <div className="flex items-center space-x-1">
            {(["pretty", "raw"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 text-xs font-medium rounded capitalize ${
                  viewMode === mode
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 min-h-0 overflow-auto">
        {activeTab === "body" &&
          (response.body ? (
            <Editor
              height="100%"
              language={viewMode === "raw" ? "plaintext" : format.language}
              theme="light"
              value={displayed}
              loading={
                <div className="text-sm text-gray-400">Loading editor...</div>
              }
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 13,
                lineNumbers: "on",
                scrollBeyondLastLine: false,
                wordWrap: "on",
                automaticLayout: true,
              }}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-gray-500">
              The response has no body
            </div>
          ))}

        {activeTab === "headers" && (
          <div className="px-4 sm:px-6 py-4">
            {headerEntries.length === 0 ? (
              <p className="text-sm text-gray-500">No headers</p>
            ) : (
              <div className="space-y-1">
                {headerEntries.map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4 py-2 border-b border-gray-100"
                  >
                    <span className="text-sm font-medium text-gray-700 break-words">
                      {key}
                    </span>
                    <span className="text-sm text-gray-600 font-mono break-all">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-4 text-xs text-gray-400">
              Browsers only expose headers the server allows via
              Access-Control-Expose-Headers.
            </p>
          </div>
        )}

        {activeTab === "cookies" && (
          <div className="px-4 sm:px-6 py-4">
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="text-gray-400" size={20} />
              </div>
              <p className="text-gray-500">No cookies to show</p>
              <p className="text-xs text-gray-400 mt-1">
                Browsers don&apos;t expose Set-Cookie headers to web apps, so
                cookies can&apos;t be inspected here.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResponsePanel;
