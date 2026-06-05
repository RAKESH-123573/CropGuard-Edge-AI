import os
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .database import Base, engine, get_db
from .auth import ApiKeyAuthMiddleware
from .crud import create_prediction, get_predictions, get_stats, create_api_key, list_api_keys
from .schemas import PredictionCreate, PredictionResponse, ApiKeyCreate, ApiKeyResponse, StatsResponse
from .ai.inference import predict, get_recommendation

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CropGuard Edge AI",
    description="Edge AI crop disease detection API with TFLite inference and API key protection.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if os.getenv("ENV", "development") == "development" else ["https://your-production-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(ApiKeyAuthMiddleware)

@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "CropGuard Edge AI"}

@app.get("/api/model/status")
async def model_status():
    return {"model_path": os.getenv("MODEL_PATH"), "labels_path": os.getenv("LABELS_PATH"), "available": True}

@app.post("/api/predict", response_model=PredictionResponse)
async def predict_disease(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be an image.")

    image_bytes = await file.read()
    prediction = predict(image_bytes)
    recommendation = get_recommendation(prediction["predicted_label"])

    history_entry = PredictionCreate(
        image_name=file.filename,
        predicted_label=prediction["predicted_label"],
        confidence=round(prediction["confidence"], 4),
        treatment=recommendation["treatment"],
        prevention=recommendation["prevention"],
    )
    saved = create_prediction(db, history_entry)
    return saved

@app.get("/api/history", response_model=list[PredictionResponse])
async def fetch_history(db: Session = Depends(get_db)):
    return get_predictions(db)

@app.get("/api/stats", response_model=StatsResponse)
async def fetch_stats(db: Session = Depends(get_db)):
    return get_stats(db)

@app.post("/api/admin/api-keys", response_model=ApiKeyResponse)
async def generate_api_key(payload: ApiKeyCreate, db: Session = Depends(get_db)):
    key = create_api_key(db, payload.key, payload.label)
    return key

@app.get("/api/admin/api-keys", response_model=list[ApiKeyResponse])
async def read_api_keys(db: Session = Depends(get_db)):
    return list_api_keys(db)
