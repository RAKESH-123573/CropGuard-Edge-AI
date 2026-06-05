import json
from pathlib import Path
from io import BytesIO
from PIL import Image
import numpy as np
from .config import IMAGE_SIZE, MODEL_PATH, LABELS_PATH

try:
    from tflite_runtime.interpreter import Interpreter
except ImportError:
    from tensorflow.lite.python.interpreter import Interpreter


def load_labels() -> list[str]:
    if not Path(LABELS_PATH).exists():
        raise FileNotFoundError(f"Labels file not found: {LABELS_PATH}")
    with open(LABELS_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def load_tflite_model():
    if not Path(MODEL_PATH).exists():
        raise FileNotFoundError(f"TFLite model not found: {MODEL_PATH}")
    interpreter = Interpreter(model_path=MODEL_PATH)
    interpreter.allocate_tensors()
    return interpreter


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    image = Image.open(BytesIO(image_bytes)).convert("RGB")
    image = image.resize(IMAGE_SIZE)
    array = np.asarray(image, dtype=np.float32) / 255.0
    return np.expand_dims(array, axis=0)


def predict(image_bytes: bytes) -> dict:
    interpreter = load_tflite_model()
    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()
    image = preprocess_image(image_bytes)

    interpreter.set_tensor(input_details[0]["index"], image.astype(np.float32))
    interpreter.invoke()
    output = interpreter.get_tensor(output_details[0]["index"])
    scores = np.squeeze(output)
    label_index = int(np.argmax(scores))
    confidence = float(np.max(scores))
    labels = load_labels()
    predicted_label = labels[label_index] if label_index < len(labels) else f"Class_{label_index}"
    return {
        "predicted_label": predicted_label,
        "confidence": confidence,
        "label_index": label_index,
        "scores": scores.tolist(),
    }


def get_recommendation(label: str) -> dict[str, str]:
    mapping = {
        "Apple scab": {
            "treatment": "Apply neem oil sprays and remove infected leaves.",
            "prevention": "Maintain proper spacing and rotate apple varieties yearly.",
        },
        "Tomato early blight": {
            "treatment": "Use fungicide sprays and prune weak foliage.",
            "prevention": "Avoid overhead watering and practice crop rotation.",
        },
        "Tomato late blight": {
            "treatment": "Remove infected plants and apply copper-based fungicides.",
            "prevention": "Use resistant varieties and keep leaves dry.",
        },
        "Potato late blight": {
            "treatment": "Treat with approved plant protectants and destroy diseased material.",
            "prevention": "Rotate potatoes and avoid wet conditions.",
        },
        "Healthy": {
            "treatment": "No treatment needed. Monitor plant health regularly.",
            "prevention": "Keep soil fertile and maintain pest control.",
        },
    }
    return mapping.get(
        label,
        {
            "treatment": "Inspect the crop and consult local agronomy extension services.",
            "prevention": "Use proper irrigation, sanitation, and resistant crop varieties.",
        },
    )
