"use client";

import Image from "next/image";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import RequestPanel from "../components/RequestPanel";
import ResponsePanel from "../components/ResponsePanel";
import Header from "../components/Header";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

interface Request {
  id: string;
  name: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  timestamp: Date;
}

interface Response {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  time: number;
  size: number;
}

export default function Home() {
  const [activeRequest, setActiveRequest] = useState<Request | null>(null);
  const [response, setResponse] = useState<Response | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sizes, setSizes] = useState([50, 50]);
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "1",
      name: "Get Users",
      method: "GET",
      url: "https://jsonplaceholder.typicode.com/users",
      headers: {},
      body: "",
      timestamp: new Date(),
    },
    {
      id: "2",
      name: "Create User",
      method: "POST",
      url: "https://jsonplaceholder.typicode.com/users",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        { name: "John Doe", email: "john@example.com" },
        null,
        2,
      ),
      timestamp: new Date(),
    },
  ]);

  const handleSendRequest = async (request: Request) => {
    setIsLoading(true);
    const startTime = Date.now();

    try {
      const fetchOptions: RequestInit = {
        method: request.method,
        headers: request.headers,
      };

      if (request.method !== "GET" && request.body) {
        fetchOptions.body = request.body;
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
      setRequests((prev) =>
        prev.map((r) => (r.id === request.id ? updatedRequest : r)),
      );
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
    setRequests((prev) =>
      prev.map((r) => (r.id === updatedRequest.id ? updatedRequest : r)),
    );
  };

  const handleCreateRequest = () => {
    const newRequest: Request = {
      id: Date.now().toString(),
      name: "New Request",
      method: "GET",
      url: "",
      headers: {},
      body: "",
      timestamp: new Date(),
    };
    setRequests((prev) => [...prev, newRequest]);
    setActiveRequest(newRequest);
    setResponse(null);
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          requests={requests}
          activeRequest={activeRequest}
          onSelectRequest={setActiveRequest}
          onCreateRequest={handleCreateRequest}
        />
        <ResizablePanelGroup
          direction="vertical"
          className="flex-1 flex"
          onLayout={(sizes) => {
            // sizes is an array like [60, 40] — representing % height of each panel
            console.log("Panel sizes:", sizes);
            if (sizes) {
              setSizes(sizes);
            }
          }}
        >
          <ResizablePanel>
            {" "}
            <RequestPanel
              request={activeRequest}
              onUpdateRequest={handleUpdateRequest}
              onSendRequest={handleSendRequest}
              isLoading={isLoading}
              sizes={sizes}
            />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel className="overflow scroll">
            <ResponsePanel
              response={response}
              isLoading={isLoading}
              size={sizes[1]}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
