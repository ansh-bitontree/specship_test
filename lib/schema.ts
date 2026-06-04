export type EntityId = string;
export type ISODateString = string;

export type MessageRole = "system" | "user" | "assistant";

export interface Message {
  id: EntityId;
  chatHistoryId: EntityId;
  role: MessageRole;
  content: string;
  createdAt: ISODateString;
  metadata?: Record<string, unknown>;
}

export interface ChatHistory {
  id: EntityId;
  title: string;
  messages: Message[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface ApiRequest {
  id: EntityId;
  chatHistoryId?: EntityId;
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  payload?: unknown;
  createdAt: ISODateString;
}

export interface ApiResponse {
  id: EntityId;
  requestId: EntityId;
  status: number;
  body?: unknown;
  error?: string;
  receivedAt: ISODateString;
}

export interface UserSettings {
  id: EntityId;
  theme: "light" | "dark" | "system";
  model: string;
  temperature: number;
  updatedAt: ISODateString;
}

export interface AppData {
  schemaVersion: number;
  chatHistories: ChatHistory[];
  messages: Message[];
  requests: ApiRequest[];
  responses: ApiResponse[];
  settings: UserSettings;
}

export const ENTITY_NAMES = [
  "Message",
  "ChatHistory",
  "ApiRequest",
  "ApiResponse",
  "UserSettings",
] as const;
