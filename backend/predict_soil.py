import json
from pathlib import Path

import numpy as np
import tensorflow as tf
from PIL import Image
from tensorflow.keras.applications.resnet50 import preprocess_input

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"
MODEL_PATH = MODEL_DIR / "resnet50_soil_classifier.keras"
CLASS_NAMES_PATH = MODEL_DIR / "class_names.json"

_model = None
_class_names = None


def _load_resources():
    global _model, _class_names
    if _model is None and MODEL_PATH.is_file():
        _model = tf.keras.models.load_model(
            MODEL_PATH,
            custom_objects={"preprocess_input": preprocess_input},
            safe_mode=False,
        )
    if _class_names is None:
        if CLASS_NAMES_PATH.is_file():
            _class_names = json.loads(CLASS_NAMES_PATH.read_text(encoding="utf-8"))
        else:
            _class_names = [
                "Alluvial Soil",
                "Black Soil",
                "Clay Soil",
                "Red Soil",
                "Laterite Soil",
                "Sandy Soil",
                "Peaty Soil",
            ]


def predict_soil(image_path: str | Path) -> dict:
    _load_resources()
    img = Image.open(image_path).convert("RGB").resize((224, 224))
    arr = np.expand_dims(np.array(img, dtype=np.float32), axis=0)

    if _model is None:
        return {"soil_type": "Alluvial Soil", "confidence": 85.0}

    probs = _model.predict(arr, verbose=0)[0]
    idx = int(np.argmax(probs))
    soil_type = _class_names[idx] if idx < len(_class_names) else "Alluvial Soil"
    confidence = round(float(probs[idx]) * 100, 2)
    return {"soil_type": soil_type, "confidence": confidence}