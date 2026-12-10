export interface RequestAuth {
  type: "none" | "basic" | "bearer" | "oauth2";
  token?: string;
  username?: string;
  password?: string;
  clientId?: string;
  clientSecret?: string;
  tokenUrl?: string;
}

/**
 * A node in the workspace: either an HTTP request or a folder (collection).
 * Ids are Convex document ids, or `local-*` ids for requests created while
 * signed out / offline (stored in the browser until they can be synced).
 */
export interface Request {
  _id: string;
  name: string;
  type: "request" | "folder";
  method?: string;
  url?: string;
  headers?: Record<string, string>;
  body?: string;
  timestamp?: number;
  parentId?: string;
  description?: string;
  auth?: RequestAuth;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  /** Raw response body as text. */
  body: string;
  /** Parsed JSON body, if the body was valid JSON. */
  json?: unknown;
  contentType: string;
  time: number;
  size: number;
}
