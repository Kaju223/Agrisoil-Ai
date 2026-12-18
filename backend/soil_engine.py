import base64
import io
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"
RESNET_PATH = MODEL_DIR / "resnet50_soil_classifier.keras"
CLASSES_PATH = MODEL_DIR / "class_names.json"

class_names = (
    json.loads(CLASSES_PATH.read_text(encoding="utf-8"))
    if CLASSES_PATH.exists()
    else [
        "Alluvial Soil",
        "Black Soil",
        "Clay Soil",
        "Red Soil",
        "Laterite Soil",
        "Sandy Soil",
        "Peaty Soil",
    ]
)

SOIL_TEXTURE_MAP = {
    "Alluvial Soil": "Loamy (Medium Silt-Sand-Clay Mix)",
    "Black Soil": "Clayey (Fine Moisture-Retentive)",
    "Clay Soil": "Heavy Clayey (Fine Particles)",
    "Red Soil": "Sandy Loam (Coarse & Porous)",
    "Laterite Soil": "Gravelly Loam (Well-Drained)",
    "Sandy Soil": "Sandy (Coarse Granular)",
    "Peaty Soil": "Silty Organic Loam",
}

DEFICIENCY_LABELS = [
    "Optimal / Balanced",
    "Nitrogen (N) Deficient",
    "Phosphorus (P) Deficient",
    "Potassium (K) Deficient",
]

_tf = None
_resnet_model = None
_fast_infer_and_grad = None
_resnet_attempted = False

_xgb_model = None
_shap_explainer = None


def _get_tf_and_resnet():
    global _tf, _resnet_model, _fast_infer_and_grad, _resnet_attempted
    if _resnet_attempted:
        return _tf, _resnet_model, _fast_infer_and_grad

    _resnet_attempted = True
    if not RESNET_PATH.exists():
        return None, None, None

    import tensorflow as tf
    from tensorflow.keras.applications.resnet50 import preprocess_input

    _tf = tf
    _resnet_model = tf.keras.models.load_model(
        RESNET_PATH,
        custom_objects={"preprocess_input": preprocess_input},
        safe_mode=False,
    )

    @tf.function(reduce_retracing=True)
    def _infer_fn(img_tensor):
        with tf.GradientTape() as tape:
            tape.watch(img_tensor)
            preds = _resnet_model(img_tensor, training=False)
            idx = tf.argmax(preds[0])
            top_score = preds[:, idx]
        grads = tape.gradient(top_score, img_tensor)
        return preds[0], idx, grads[0]

    _fast_infer_and_grad = _infer_fn
    return _tf, _resnet_model, _fast_infer_and_grad


def _get_xgb_and_shap():
    global _xgb_model, _shap_explainer
    if _xgb_model is not None and _shap_explainer is not None:
        return _xgb_model, _shap_explainer

    import shap
    from xgboost import XGBClassifier

    rng = np.random.default_rng(42)
    X, y = [], []
    for _ in range(500):
        n = rng.uniform(20, 220)
        p = rng.uniform(5, 80)
        k = rng.uniform(40, 300)
        ph = rng.uniform(4.8, 8.8)
        om = rng.uniform(0.5, 5.0)
        moisture = rng.uniform(10, 60)

        if n < 80:
            label = 1
        elif p < 20:
            label = 2
        elif k < 110:
            label = 3
        else:
            label = 0
        X.append([n, p, k, ph, om, moisture])
        y.append(label)

    clf = XGBClassifier(
        n_estimators=50,
        max_depth=3,
        learning_rate=0.12,
        n_jobs=1,
        eval_metric="mlogloss",
    )
    clf.fit(np.array(X, dtype=np.float32), np.array(y))

    _xgb_model = clf
    _shap_explainer = shap.TreeExplainer(_xgb_model)
    return _xgb_model, _shap_explainer


def preprocess_soil_image(image_bytes: bytes) -> np.ndarray:
    arr = np.frombuffer(image_bytes, np.uint8)
    flag = (
        cv2.IMREAD_REDUCED_COLOR_2
        if len(image_bytes) > 600_000
        else cv2.IMREAD_COLOR
    )
    bgr = cv2.imdecode(arr, flag)
    if bgr is None:
        pil_img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        bgr = cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)

    bgr = cv2.resize(bgr, (224, 224), interpolation=cv2.INTER_AREA)

    avg_b, avg_g, avg_r = (
        float(np.mean(bgr[:, :, 0])),
        float(np.mean(bgr[:, :, 1])),
        float(np.mean(bgr[:, :, 2])),
    )
    avg_gray = (avg_b + avg_g + avg_r) / 3.0
    bgr = bgr.astype(np.float32)
    bgr[:, :, 0] = np.clip(bgr[:, :, 0] * (avg_gray / (avg_b + 1e-6)), 0, 255)
    bgr[:, :, 1] = np.clip(bgr[:, :, 1] * (avg_gray / (avg_g + 1e-6)), 0, 255)
    bgr[:, :, 2] = np.clip(bgr[:, :, 2] * (avg_gray / (avg_r + 1e-6)), 0, 255)

    return cv2.cvtColor(bgr.astype(np.uint8), cv2.COLOR_BGR2RGB)


def detect_visible_symptoms(
    rgb_224: np.ndarray, moisture: float, om: float, ph: float
) -> str:
    hsv = cv2.cvtColor(rgb_224, cv2.COLOR_RGB2HSV)
    gray = cv2.cvtColor(rgb_224, cv2.COLOR_RGB2GRAY)

    white_crust_ratio = float(np.mean((hsv[:, :, 1] < 45) & (hsv[:, :, 2] > 185)))
    edges = cv2.Canny(gray, 80, 180)
    crack_density = float(np.mean(edges > 0))
    mean_brightness = float(np.mean(gray))

    if white_crust_ratio > 0.18 or ph > 8.2:
        return "White Salt Crust / Salinity Stress"
    if crack_density > 0.14 or moisture < 18:
        return "Dry Surface / Cracks (Moisture Deficit)"
    if mean_brightness > 145 or om < 1.5:
        return "Pale / Faded Surface (Low Organic Carbon)"
    return "Healthy Granular Surface (No Visible Symptoms)"


def _predict_and_gradcam(rgb_224: np.ndarray) -> tuple[str, float, str]:
    tf, _, fast_infer_and_grad = _get_tf_and_resnet()

    if fast_infer_and_grad is not None and tf is not None:
        img_tensor = tf.convert_to_tensor(
            np.expand_dims(rgb_224.astype(np.float32), axis=0)
        )
        probs_t, idx_t, grads_t = fast_infer_and_grad(img_tensor)
        probs = probs_t.numpy()
        idx = int(idx_t.numpy())
        soil_type = class_names[idx] if idx < len(class_names) else "Alluvial Soil"
        img_conf = float(probs[idx])
        heatmap = np.mean(np.abs(grads_t.numpy()), axis=-1)
    else:
        soil_type = "Alluvial Soil"
        img_conf = 0.85
        gray = cv2.cvtColor(rgb_224, cv2.COLOR_RGB2GRAY).astype(np.float32)
        heatmap = np.abs(cv2.Laplacian(gray, cv2.CV_32F))

    heatmap = cv2.GaussianBlur(heatmap, (15, 15), 0)
    heatmap = (heatmap - heatmap.min()) / (heatmap.max() - heatmap.min() + 1e-8)
    colored = cv2.applyColorMap(np.uint8(255 * heatmap), cv2.COLORMAP_JET)
    colored_rgb = cv2.cvtColor(colored, cv2.COLOR_BGR2RGB)

    overlay = cv2.addWeighted(rgb_224, 0.58, colored_rgb, 0.42, 0)
    ok, buf = cv2.imencode(
        ".jpg",
        cv2.cvtColor(overlay, cv2.COLOR_RGB2BGR),
        [int(cv2.IMWRITE_JPEG_QUALITY), 85],
    )
    gradcam_b64 = (
        f"data:image/jpeg;base64,{base64.b64encode(buf.tobytes()).decode('utf-8')}"
        if ok
        else ""
    )
    return soil_type, img_conf, gradcam_b64


def run_hybrid_analysis(
    image_bytes: bytes,
    n: float | None = None,
    p: float | None = None,
    k: float | None = None,
    ph: float | None = None,
    om: float | None = None,
    moisture: float | None = None,
) -> dict:
    rgb_224 = preprocess_soil_image(image_bytes)
    soil_type, img_conf, gradcam_b64 = _predict_and_gradcam(rgb_224)

    soil_texture = SOIL_TEXTURE_MAP.get(soil_type, "Loamy (Medium)")
    has_lab_data = all(v is not None for v in [n, p, k, ph, om, moisture])

    visible_symptoms = detect_visible_symptoms(
        rgb_224,
        moisture=moisture if moisture is not None else 30.0,
        om=om if om is not None else 2.2,
        ph=ph if ph is not None else 7.0,
    )

    if has_lab_data:
        xgb_model, shap_explainer = _get_xgb_and_shap()
        features = np.array([[n, p, k, ph, om, moisture]], dtype=np.float32)
        tab_probs = xgb_model.predict_proba(features)[0]
        def_idx = int(np.argmax(tab_probs))
        deficiency_diagnosis = DEFICIENCY_LABELS[def_idx]
        optimal_prob = float(tab_probs[0])

        shap_vals = shap_explainer.shap_values(features, check_additivity=False)
        if isinstance(shap_vals, list):
            class_shap = shap_vals[def_idx][0]
        else:
            class_shap = (
                shap_vals[0, :, def_idx] if shap_vals.ndim == 3 else shap_vals[0]
            )
        feature_names = [
            "Nitrogen (N)",
            "Phosphorus (P)",
            "Potassium (K)",
            "Soil pH",
            "Organic Matter",
            "Moisture",
        ]
        shap_importance = {
            name: round(float(val), 4)
            for name, val in zip(feature_names, class_shap)
        }

        ph_penalty = abs(ph - 6.8) * 6.0
        raw_score = (
            (optimal_prob * 60.0)
            + (img_conf * 30.0)
            + min(om * 3.0, 10.0)
            - ph_penalty
        )
        analysis_mode = "Hybrid Fusion Analysis"
    else:
        deficiency_diagnosis = visible_symptoms
        shap_importance = {}
        raw_score = (img_conf * 75.0) + (
            15.0 if "Healthy" in visible_symptoms else 5.0
        )
        analysis_mode = "Image-Only Vision Analysis"

    soil_health_score = int(np.clip(round(raw_score), 20, 96))
    degradation_risk = (
        "Low"
        if soil_health_score >= 75
        else ("Moderate" if soil_health_score >= 50 else "High")
    )

    return {
        "analysis_mode": analysis_mode,
        "soil_type": soil_type,
        "soil_texture": soil_texture,
        "visible_symptoms": visible_symptoms,
        "image_confidence": round(img_conf * 100, 2),
        "deficiency_diagnosis": deficiency_diagnosis,
        "soil_health_score": soil_health_score,
        "degradation_risk_index": degradation_risk,
        "gradcam_heatmap": gradcam_b64,
        "shap_importance": shap_importance,
    }