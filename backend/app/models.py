from typing import Any, Literal

from pydantic import BaseModel, Field


class Message(BaseModel):
    id: str
    chat_history_id: str = Field(alias="chatHistoryId")
    role: Literal["system", "user", "assistant"]
    content: str
    created_at: str = Field(alias="createdAt")
    metadata: dict[str, Any] | None = None


class ChatHistory(BaseModel):
    id: str
    title: str
    messages: list[Message]
    created_at: str = Field(alias="createdAt")
    updated_at: str = Field(alias="updatedAt")


class ApiRequest(BaseModel):
    id: str
    chat_history_id: str | None = Field(default=None, alias="chatHistoryId")
    endpoint: str
    method: Literal["GET", "POST", "PUT", "PATCH", "DELETE"]
    payload: Any | None = None
    created_at: str = Field(alias="createdAt")


class ApiResponse(BaseModel):
    id: str
    request_id: str = Field(alias="requestId")
    status: int
    body: Any | None = None
    error: str | None = None
    received_at: str = Field(alias="receivedAt")


class UserSettings(BaseModel):
    id: str
    theme: Literal["light", "dark", "system"]
    model: str
    temperature: float
    updated_at: str = Field(alias="updatedAt")


class AppData(BaseModel):
    schema_version: int = Field(alias="schemaVersion")
    chat_histories: list[ChatHistory] = Field(alias="chatHistories")
    messages: list[Message]
    requests: list[ApiRequest]
    responses: list[ApiResponse]
    settings: UserSettings
