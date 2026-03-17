"use client";

import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import RequestPanel from "../components/RequestPanel";
import ResponsePanel from "../components/ResponsePanel";
import Header from "../components/Header";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useLocalState } from "@/hooks/useLocalState";
import FolderPanel from "@/components/FolderPanel";
import { Request } from "@/types";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { useUser } from "@clerk/nextjs";
import { useOfflineStore } from "@/store/OfflineStore";
import { useAppStatusStore } from "@/store/useStore";

interface Response {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  time: number;
  size: number;
}

export default function Home() {
  const [response, setResponse] = useState<Response | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  // Replace useState with useLocalState
  const [activeRequest, setActiveRequest] = useLocalState<Request | null>(
    "activeRequest",
    null,
  );

  const [activeTab, setActiveTab] = useLocalState<string>("activeTab", "");

  const [activeSize, setActiveSize] = useLocalState<any>("pageSize", []);

  const convexRequests = useQuery(api.collections.getLatestRequests) || [];

  // Local requests
  const localRequests = useOfflineStore((s) => s.requests);
  const isOnline = useAppStatusStore((s) => s.isOnline);

  const offlineRequests = useOfflineStore((s) => s.requests);
  const clearOffline = useOfflineStore((s) => s.clearRequests);
  const createRequestOnline = useMutation(api.collections.createRequest);

  React.useEffect(() => {
    const sync = async () => {
      if (!isOnline || offlineRequests.length === 0) return;

      for (const req of offlineRequests) {
        await createRequestOnline(req);
      }

      clearOffline();
    };

    sync();
  }, [isOnline]);

  // Combine requests
  const latestRequests = React.useMemo(() => {
    const requests = isOnline
      ? convexRequests
      : [...convexRequests, ...localRequests];

    return requests.sort((a: any, b: any) => b.timestamp - a.timestamp);
  }, [isOnline, convexRequests, localRequests]);

  const handleSendRequest = async (request: Request) => {
    setIsLoading(true);
    const startTime = Date.now();

    try {
      const fetchOptions: RequestInit = {
        method: request.method,
        headers: { ...request.headers }, // copy to avoid mutating original
      };

      // Add body if not GET
      if (request.method.toUpperCase() !== "GET" && request.body) {
        fetchOptions.body = request.body;
      }

      // Add authentication headers
      if (request.auth) {
        switch (request.auth.type) {
          case "bearer":
            fetchOptions.headers = {
              ...fetchOptions.headers,
              Authorization: `Bearer ${request.auth.token}`,
            };
            break;

          case "basic":
            const encoded = btoa(
              `${request.auth.username}:${request.auth.password}`,
            );
            fetchOptions.headers = {
              ...fetchOptions.headers,
              Authorization: `Basic ${encoded}`,
            };
            break;

          // case "oauth2":
          //   // if you have OAuth 2 access token
          //   fetchOptions.headers = {
          //     ...fetchOptions.headers,
          //     Authorization: `Bearer ${request.auth.accessToken}`,
          //   };
          //   break;

          default:
            break;
        }
      }

      const response = await fetch(request.url, fetchOptions);

      const data = await response.json();
      const endTime = Date.now();

      const responseHeaders: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      setResponse({
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
        data,
        time: endTime - startTime,
        size: JSON.stringify(data).length,
      });

      // Update request timestamp
      const updatedRequest = { ...request, timestamp: new Date() };

      setActiveRequest(updatedRequest);
    } catch (error) {
      setResponse({
        status: 0,
        statusText: "Network Error",
        headers: {},
        data: {
          error: error instanceof Error ? error.message : "Unknown error",
        },
        time: Date.now() - startTime,
        size: 0,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateRequest = (updatedRequest: Request) => {
    setActiveRequest(updatedRequest);
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          requests={latestRequests}
          activeRequest={activeRequest}
          activeTab={activeTab}
          onSelectRequest={setActiveRequest}
          setActiveTab={setActiveTab}
        />
        <ResizablePanelGroup
          direction="vertical"
          className="flex-1 flex"
          onLayout={(activeSize) => {
            // sizes is an array like [60, 40] — representing % height of each panel
            if (activeSize) {
              setActiveSize(activeSize);
            }
          }}
        >
          {latestRequests === undefined ? (
            <LoadingSkeleton />
          ) : activeRequest && activeRequest.type === "request" ? (
            <>
              <ResizablePanel>
                {" "}
                <RequestPanel
                  request={activeRequest}
                  onUpdateRequest={handleUpdateRequest}
                  onSendRequest={handleSendRequest}
                  isLoading={isLoading}
                  sizes={activeSize}
                />
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel className="overflow scroll">
                <ResponsePanel
                  response={response}
                  isLoading={isLoading}
                  size={activeSize[1]}
                />
              </ResizablePanel>
            </>
          ) : (
            <FolderPanel
              folder={activeRequest}
              onUpdateRequest={handleUpdateRequest}
            />
          )}
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
