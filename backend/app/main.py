from fastapi import FastAPI

from .models import AppData

app = FastAPI(title="Chat App API")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/validate")
def validate_app_data(data: AppData) -> AppData:
    return data
