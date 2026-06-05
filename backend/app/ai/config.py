import os
from dotenv import load_dotenv

load_dotenv()

IMAGE_SIZE = (224, 224)
MODEL_PATH = os.getenv("MODEL_PATH", "backend/app/ai/cropguard_model.tflite")
LABELS_PATH = os.getenv("LABELS_PATH", "backend/app/ai/labels.json")
BATCH_SIZE = 32
EPOCHS = 15
LEARNING_RATE = 1e-4
