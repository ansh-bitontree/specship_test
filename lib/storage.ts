import type { AppData, UserSettings } from "./schema";

export const STORAGE_SCHEMA_VERSION = 1;
export const STORAGE_KEY = "chat-app:data";

function defaultSettings(now: string): UserSettings {
  return {
    id: "default",
    theme: "system",
    model: "gpt-4o-mini",
    temperature: 0.2,
    updatedAt: now,
  };
}

export function createEmptyAppData(now = new Date().toISOString()): AppData {
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    chatHistories: [],
    messages: [],
    requests: [],
    responses: [],
    settings: defaultSettings(now),
  };
}

function getLocalStorage(): Storage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return window.localStorage;
}

export const storageClient = {
  load(): AppData {
    const storage = getLocalStorage();
    const storedValue = storage?.getItem(STORAGE_KEY);

    if (!storedValue) {
      return createEmptyAppData();
    }

    return JSON.parse(storedValue) as AppData;
  },

  save(data: AppData): void {
    const storage = getLocalStorage();

    if (!storage) {
      return;
    }

    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...data,
        schemaVersion: STORAGE_SCHEMA_VERSION,
      }),
    );
  },

  clear(): void {
    getLocalStorage()?.removeItem(STORAGE_KEY);
  },
};
