"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Shield } from "lucide-react";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RequestAuth } from "@/types";

type AuthState = RequestAuth;

interface AuthEditorProps {
  value: AuthState;
  onChange: (auth: AuthState) => void;
}

const AUTH_TYPES = {
  none: "No Auth",
  bearer: "Bearer Token",
  basic: "Basic Auth",
  oauth2: "OAuth 2.0",
};

const AuthEditor: React.FC<AuthEditorProps> = ({ value, onChange }) => {
  const [showSecret, setShowSecret] = useState(false);

  const update = (field: keyof AuthState, val: string) => {
    onChange({
      ...value,
      [field]: val,
    });
  };

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Shield size={16} />
        Authentication
      </div>

      {/* AUTH TYPE */}
      <div className="space-y-2">
        <Label>Authorization Type</Label>

        <Select
          items={AUTH_TYPES}
          value={value.type}
          onValueChange={(v) => v && update("type", v)}
        >
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="none">No Auth</SelectItem>
            <SelectItem value="bearer">Bearer Token</SelectItem>
            <SelectItem value="basic">Basic Auth</SelectItem>
            <SelectItem value="oauth2">OAuth 2.0</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* BEARER TOKEN */}
      {value.type === "bearer" && (
        <div className="space-y-2">
          <Label>Token</Label>

          <div className="relative">
            <Input
              type={showSecret ? "text" : "password"}
              placeholder="Paste access token"
              value={value.token || ""}
              onChange={(e) => update("token", e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowSecret(!showSecret)}
              className="absolute right-3 top-2.5 text-muted-foreground"
            >
              {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
      )}

      {/* BASIC AUTH */}
      {value.type === "basic" && (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Username</Label>
            <Input
              placeholder="Username"
              value={value.username || ""}
              onChange={(e) => update("username", e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label>Password</Label>

            <div className="relative">
              <Input
                type={showSecret ? "text" : "password"}
                placeholder="Password"
                value={value.password || ""}
                onChange={(e) => update("password", e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                className="absolute right-3 top-2.5 text-muted-foreground"
              >
                {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OAUTH2 */}
      {value.type === "oauth2" && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Client ID</Label>
            <Input
              placeholder="Client ID"
              value={value.clientId || ""}
              onChange={(e) => update("clientId", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Client Secret</Label>

            <div className="relative">
              <Input
                type={showSecret ? "text" : "password"}
                placeholder="Client Secret"
                value={value.clientSecret || ""}
                onChange={(e) => update("clientSecret", e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                className="absolute right-3 top-2.5 text-muted-foreground"
              >
                {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Token URL</Label>
            <Input
              placeholder="https://auth.server.com/token"
              value={value.tokenUrl || ""}
              onChange={(e) => update("tokenUrl", e.target.value)}
            />
          </div>
        </div>
      )}

      {/* INFO CARD */}
      {(value.type === "bearer" || value.type === "basic") && (
        <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
          An <code>Authorization</code> header will be added to the request
          automatically.
        </div>
      )}
      {value.type === "oauth2" && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Fetching OAuth 2.0 tokens isn&apos;t supported yet, so no header is
          added. Get an access token from your provider and use{" "}
          <strong>Bearer Token</strong> instead.
        </div>
      )}
    </div>
  );
};

export default AuthEditor;
