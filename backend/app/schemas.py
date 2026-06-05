from datetime import datetime
from pydantic import BaseModel

class PredictionBase(BaseModel):
    image_name: str
    predicted_label: str
    confidence: float
    treatment: str
    prevention: str

class PredictionCreate(PredictionBase):
    pass

class PredictionResponse(PredictionBase):
    id: int
    timestamp: datetime

    class Config:
        orm_mode = True

class ApiKeyCreate(BaseModel):
    key: str
    label: str | None = None

class ApiKeyResponse(BaseModel):
    id: int
    key: str
    label: str | None = None
    created_at: datetime

    class Config:
        orm_mode = True

class StatsResponse(BaseModel):
    total_predictions: int
    average_confidence: float
    top_labels: list[dict[str, int]]
