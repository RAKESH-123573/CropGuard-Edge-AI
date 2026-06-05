from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func
from .database import Base

class PredictionHistory(Base):
    __tablename__ = "prediction_history"

    id = Column(Integer, primary_key=True, index=True)
    image_name = Column(String(256), nullable=False)
    predicted_label = Column(String(128), nullable=False)
    confidence = Column(Float, nullable=False)
    treatment = Column(Text, nullable=False)
    prevention = Column(Text, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

class ApiKey(Base):
    __tablename__ = "api_keys"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(256), unique=True, nullable=False)
    label = Column(String(128), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
