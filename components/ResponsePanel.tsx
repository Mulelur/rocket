import React, { useState } from "react";
import { Copy, Download, Eye, Code, Clock, Database } from "lucide-react";
import Editor from "@monaco-editor/react";

interface Response {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  time: number;
  size: number;
}

interface ResponsePanelProps {
  response: Response | null;
  isLoading: boolean;
  size?: number;
}

const ResponsePanel: React.FC<ResponsePanelProps> = ({
  response,
  isLoading,
  size,
}) => {
  console.log(`${200 - size}px`);

  const [activeTab, setActiveTab] = useState<"body" | "headers" | "cookies">(
    "body",
  );
  const [viewMode, setViewMode] = useState<"pretty" | "raw">("pretty");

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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const downloadResponse = () => {
    if (!response) return;
    const blob = new Blob([JSON.stringify(response.data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "response.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const options = {
    minimap: {
      enabled: false,
    },
  };

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Sending request...</p>
        </div>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Eye className="text-gray-400" size={24} />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No response yet
          </h3>
          <p className="text-gray-500">
            Send a request to see the response here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white border-l border-gray-200 flex flex-col">
      <div className="flex px-6 py-1 border-b border-gray-200 items-center">
        <div className="flex items-center space-x-4">
          <span
            className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(
              response.status,
            )}`}
          >
            {response.status} {response.statusText}
          </span>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Clock size={14} />
            <span>{response.time}ms</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Database size={14} />
            <span>{formatBytes(response.size)}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div></div>
            <button
              onClick={() =>
                copyToClipboard(JSON.stringify(response.data, null, 2))
              }
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Copy response"
            >
              <Copy size={16} />
            </button>
            <button
              onClick={downloadResponse}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Download response"
            >
              <Download size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            { key: "body", label: "Body" },
            { key: "headers", label: "Headers" },
            { key: "cookies", label: "Cookies" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`py-2 px-2 border-b-2 font-medium text-sm transition-colors ${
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

      <div className="flex-1 overflow-auto">
        {activeTab === "body" && (
          <div className="p-2">
            <div className="flex items-center justify-between mb-4 overflow-y-auto">
              <h3 className="text-sm font-medium text-gray-900">
                Response Body
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode("pretty")}
                  className={`px-3 py-1 text-xs font-medium rounded ${
                    viewMode === "pretty"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Pretty
                </button>
                <button
                  onClick={() => setViewMode("raw")}
                  className={`px-3 py-1 text-xs font-medium rounded ${
                    viewMode === "raw"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Raw
                </button>
              </div>
            </div>
            <div className="p-4 overflow-y-auto">
              <Editor
                height={size ? `${size + 250}px` : "400px"}
                defaultLanguage="json"
                theme="light"
                value={
                  viewMode === "pretty"
                    ? JSON.stringify(response.data, null, 2)
                    : JSON.stringify(response.data)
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
        {activeTab === "headers" && (
          <div className="px-6 py-4">
            <h3 className="text-sm font-medium text-gray-900 mb-4">
              Response Headers
            </h3>
            <div className="space-y-2">
              {Object.entries(response.headers).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-start space-x-4 py-2 border-b border-gray-100"
                >
                  <span className="text-sm font-medium text-gray-700 min-w-0 flex-1">
                    {key}:
                  </span>
                  <span className="text-sm text-gray-600 min-w-0 flex-2">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "cookies" && (
          <div className="px-6 py-4">
            <h3 className="text-sm font-medium text-gray-900 mb-4">Cookies</h3>
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="text-gray-400" size={20} />
              </div>
              <p className="text-gray-500">No cookies in this response</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResponsePanel;
