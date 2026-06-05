import os
from typing import List
from starlette.middleware.base import BaseHTTPMiddleware
from fastapi import HTTPException, Request, status
from dotenv import load_dotenv

load_dotenv()

MASTER_API_KEY = os.getenv("MASTER_API_KEY", "")
VALID_API_KEYS = [k.strip() for k in os.getenv("VALID_API_KEYS", "").split(",") if k.strip()]

class ApiKeyAuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        path = request.url.path
        if not path.startswith("/api/"):
            return await call_next(request)

        if request.method == "OPTIONS":
            return await call_next(request)

        api_key = request.headers.get("x-api-key") or request.headers.get("X-API-Key")
        if not api_key:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing X-API-Key header")

        if path.startswith("/api/admin"):
            if api_key != MASTER_API_KEY:
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Invalid master API key")
            return await call_next(request)

        if api_key not in VALID_API_KEYS:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Invalid API key")

        return await call_next(request)
