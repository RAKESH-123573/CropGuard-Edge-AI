from sqlalchemy.orm import Session
from collections import Counter
from . import models, schemas


def create_prediction(db: Session, prediction: schemas.PredictionCreate):
    db_pred = models.PredictionHistory(
        image_name=prediction.image_name,
        predicted_label=prediction.predicted_label,
        confidence=prediction.confidence,
        treatment=prediction.treatment,
        prevention=prediction.prevention,
    )
    db.add(db_pred)
    db.commit()
    db.refresh(db_pred)
    return db_pred


def get_predictions(db: Session, limit: int = 50):
    return db.query(models.PredictionHistory).order_by(models.PredictionHistory.timestamp.desc()).limit(limit).all()


def get_stats(db: Session):
    predictions = db.query(models.PredictionHistory).all()
    total = len(predictions)
    average_confidence = round(sum(p.confidence for p in predictions) / total, 4) if total else 0.0
    label_counts = Counter(p.predicted_label for p in predictions)
    top_labels = [{"label": label, "count": count} for label, count in label_counts.most_common(5)]
    return {"total_predictions": total, "average_confidence": average_confidence, "top_labels": top_labels}


def create_api_key(db: Session, key: str, label: str | None = None):
    db_key = models.ApiKey(key=key, label=label)
    db.add(db_key)
    db.commit()
    db.refresh(db_key)
    return db_key


def list_api_keys(db: Session):
    return db.query(models.ApiKey).order_by(models.ApiKey.created_at.desc()).all()
