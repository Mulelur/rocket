"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useConvexAuth, useMutation, useQuery } from "convex/react";

import Sidebar from "@/components/Sidebar";
import RequestPanel from "@/components/RequestPanel";
import ResponsePanel from "@/components/ResponsePanel";
import Header from "@/components/Header";
import FolderPanel from "@/components/FolderPanel";
import WelcomePanel from "@/components/WelcomePanel";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useLocalState } from "@/hooks/useLocalState";
import { useOfflineStore } from "@/store/OfflineStore";
import { useAppStatusStore } from "@/store/useStore";
import { cn, isLocalId, normalizeUrl, toBase64 } from "@/lib/utils";
import type { ApiResponse, Request } from "@/types";

async function sendHttpRequest(request: Request): Promise<ApiResponse> {
  const startTime = performance.now();
  const method = (request.method || "GET").toUpperCase();

  try {
    const headers = new Headers();
    for (const [key, value] of Object.entries(request.headers ?? {})) {
      if (key.trim()) headers.set(key.trim(), value);
    }

    const auth = request.auth;
    if (auth?.type === "bearer" && auth.token) {
      headers.set("Authorization", `Bearer ${auth.token}`);
    } else if (auth?.type === "basic" && (auth.username || auth.password)) {
      headers.set(
        "Authorization",
        `Basic ${toBase64(`${auth.username ?? ""}:${auth.password ?? ""}`)}`,
      );
    }

    const init: RequestInit = { method, headers };
    // GET/HEAD requests can't carry a body (fetch throws if one is set).
    if (method !== "GET" && method !== "HEAD" && request.body) {
      init.body = request.body;
    }

    const res = await fetch(normalizeUrl(request.url ?? ""), init);
    const body = await res.text();

    const responseHeaders: Record<string, string> = {};
    res.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    let json: unknown;
    if (body) {
      try {
        json = JSON.parse(body);
      } catch {
        // Not JSON - keep the raw text.
      }
    }

    return {
      status: res.status,
      statusText: res.statusText,
      headers: responseHeaders,
      body,
      json,
      contentType: res.headers.get("content-type") ?? "",
      time: Math.round(performance.now() - startTime),
      size: new TextEncoder().encode(body).length,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const json = {
      error: message,
      hint: "The request could not be completed. Check the URL and your connection. Requests are sent from your browser, so the server must allow cross-origin (CORS) requests.",
    };
    return {
      status: 0,
      statusText: "Network Error",
      headers: {},
      body: JSON.stringify(json),
      json,
      contentType: "application/json",
      time: Math.round(performance.now() - startTime),
      size: 0,
    };
  }
}

export default function Home() {
  const [responses, setResponses] = useState<Record<string, ApiResponse>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [activeRequest, setActiveRequest, selectionHydrated] =
    useLocalState<Request | null>("activeRequest", null);
  const [activeTab, setActiveTab] = useLocalState<string>(
    "activeTab",
    "requests",
  );

  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const convexRequests = useQuery(
    api.collections.getLatestRequests,
    isAuthenticated ? {} : "skip",
  );
  const nodes = useQuery(
    api.collections.getNodes,
    isAuthenticated ? {} : "skip",
  );

  const localRequests = useOfflineStore((s) => s.requests);
  const removeOffline = useOfflineStore((s) => s.removeRequest);
  const isOnline = useAppStatusStore((s) => s.isOnline);

  const createRequestOnline = useMutation(api.collections.createRequest);
  const deleteNode = useMutation(api.collections.deleteNode);

  // Push requests created while signed out/offline to Convex once possible.
  const syncingRef = useRef(false);
  useEffect(() => {
    if (!isOnline || localRequests.length === 0 || syncingRef.current) return;
    syncingRef.current = true;

    (async () => {
      for (const req of localRequests) {
        try {
          const newId = await createRequestOnline({
            name: req.name,
            method: req.method ?? "GET",
            url: req.url ?? "",
            headers: req.headers ?? {},
            body: req.body ?? "",
            timestamp: req.timestamp ?? Date.now(),
            auth: req.auth,
          });
          setActiveRequest((prev) =>
            prev?._id === req._id ? { ...prev, _id: newId } : prev,
          );
          removeOffline(req._id);
        } catch (err) {
          console.error("Failed to sync offline request:", err);
          break;
        }
      }
      syncingRef.current = false;
    })();
  }, [
    isOnline,
    localRequests,
    createRequestOnline,
    removeOffline,
    setActiveRequest,
  ]);

  // If the active request/folder was deleted (e.g. as part of a folder), clear it.
  useEffect(() => {
    if (!activeRequest || !nodes || isLocalId(activeRequest._id)) return;
    if (!nodes.some((n) => n._id === activeRequest._id)) {
      setActiveRequest(null);
    }
  }, [activeRequest, nodes, setActiveRequest]);

  const latestRequests = useMemo(() => {
    const merged: Request[] = [
      ...((convexRequests ?? []) as Request[]),
      ...localRequests,
    ];
    return merged.sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0));
  }, [convexRequests, localRequests]);

  const requestsLoading =
    authLoading || (isAuthenticated && convexRequests === undefined);

  const handleSendRequest = async (request: Request) => {
    setLoadingId(request._id);
    const response = await sendHttpRequest(request);
    setResponses((prev) => ({ ...prev, [request._id]: response }));
    setLoadingId((current) => (current === request._id ? null : current));
  };

  const handleSelect = useCallback(
    (node: Request) => {
      setActiveRequest(node);
      setSidebarOpen(false);
    },
    [setActiveRequest],
  );

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        if (isLocalId(id)) {
          removeOffline(id);
        } else {
          await deleteNode({ id: id as Id<"nodes"> });
        }
        setActiveRequest((prev) => (prev?._id === id ? null : prev));
      } catch (err) {
        console.error("Failed to delete:", err);
      }
    },
    [deleteNode, removeOffline, setActiveRequest],
  );

  return (
    <div className="h-dvh bg-gray-50 flex flex-col">
      <Header onToggleSidebar={() => setSidebarOpen((open) => !open)} />
      <div className="relative flex-1 flex overflow-hidden">
        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-40 transition-transform duration-200 md:static md:z-auto md:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <Sidebar
            requests={latestRequests}
            isLoading={requestsLoading}
            isSignedIn={isAuthenticated}
            activeRequest={activeRequest}
            activeTab={activeTab}
            onSelectRequest={handleSelect}
            onDeleteNode={handleDelete}
            setActiveTab={setActiveTab}
          />
        </div>

        <main className="flex-1 min-w-0 flex flex-col">
          {!selectionHydrated ? (
            <LoadingSkeleton />
          ) : activeRequest?.type === "request" ? (
            <ResizablePanelGroup
              direction="vertical"
              autoSaveId="rocket-request-response"
              className="flex-1"
            >
              <ResizablePanel defaultSize={50} minSize={20}>
                <RequestPanel
                  key={activeRequest._id}
                  request={activeRequest}
                  onUpdateRequest={setActiveRequest}
                  onSendRequest={handleSendRequest}
                  isLoading={loadingId === activeRequest._id}
                />
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50} minSize={15}>
                <ResponsePanel
                  response={responses[activeRequest._id] ?? null}
                  isLoading={loadingId === activeRequest._id}
                />
              </ResizablePanel>
            </ResizablePanelGroup>
          ) : activeRequest?.type === "folder" ? (
            <FolderPanel
              key={activeRequest._id}
              folder={activeRequest}
              onUpdateFolder={setActiveRequest}
              onSelectNode={handleSelect}
              onDeleteNode={handleDelete}
            />
          ) : (
            <WelcomePanel isSignedIn={isAuthenticated} />
          )}
        </main>
      </div>
    </div>
  );
}
