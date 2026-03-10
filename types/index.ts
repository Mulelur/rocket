export interface Request {
  _id: any;
  name: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  type: "request" | "folder";
  timestamp: Date;
  auth?: {
    type: string;
    token?: string;
    username?: string;
    password?: string;
    clientId?: string;
    clientSecret?: string;
    tokenUrl?: string;
  };
}
