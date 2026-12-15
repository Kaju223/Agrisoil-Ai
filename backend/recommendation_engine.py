import numpy as np
from typing import List, Dict, Optional

CROP_DATABASE = [
    {
        "crop": "Rice / Paddy",
        "ideal_n": 130.0,
        "ideal_p": 35.0,
        "ideal_k": 160.0,
        "ideal_ph": 6.5,
        "compatible_soils": ["alluvial", "clay", "black", "loam"],
        "expected_yield": "4.8 – 5.2 Tons/ha",
        "water_requirement": "High (Irrigated)",
        "growth_cycle": "115 – 130 Days",
    },
    {
        "crop": "Wheat",
        "ideal_n": 120.0,
        "ideal_p": 40.0,
        "ideal_k": 150.0,
        "ideal_ph": 6.8,
        "compatible_soils": ["alluvial", "loam", "black"],
        "expected_yield": "4.2 – 4.8 Tons/ha",
        "water_requirement": "Moderate (4–5 Irrigations)",
        "growth_cycle": "120 – 135 Days",
    },
    {
        "crop": "Maize (Corn)",
        "ideal_n": 140.0,
        "ideal_p": 45.0,
        "ideal_k": 140.0,
        "ideal_ph": 6.4,
        "compatible_soils": ["alluvial", "red", "loam"],
        "expected_yield": "5.0 – 5.8 Tons/ha",
        "water_requirement": "Moderate",
        "growth_cycle": "95 – 110 Days",
    },
    {
        "crop": "Mustard",
        "ideal_n": 80.0,
        "ideal_p": 30.0,
        "ideal_k": 110.0,
        "ideal_ph": 7.0,
        "compatible_soils": ["alluvial", "sandy", "loam"],
        "expected_yield": "1.8 – 2.2 Tons/ha",
        "water_requirement": "Low to Moderate",
        "growth_cycle": "110 – 125 Days",
    },
    {
        "crop": "Chickpea",
        "ideal_n": 40.0,
        "ideal_p": 35.0,
        "ideal_k": 100.0,
        "ideal_ph": 6.8,
        "compatible_soils": ["alluvial", "black", "red", "loam"],
        "expected_yield": "1.6 – 2.0 Tons/ha",
        "water_requirement": "Low (Rainfed / 1 Irrigation)",
        "growth_cycle": "100 – 115 Days",
    },
]


def build_fertilizer_recommendations(
    n: Optional[float],
    p: Optional[float],
    k: Optional[float],
    ph: Optional[float],
    om: Optional[float],
) -> List[Dict]:
    recommendations = []

    if n is None or n < 110:
        recommendations.append({
            "nutrient": "Nitrogen (N)",
            "status": "Deficient" if n is not None else "Preventive",
            "formulation": "Urea (46% N)",
            "dosage": "45 – 50 kg/hectare",
            "schedule": "3 split doses: 50% Basal, 25% Tillering, 25% Panicle Initiation",
        })

    if p is None or p < 30:
        recommendations.append({
            "nutrient": "Phosphorus (P)",
            "status": "Deficient" if p is not None else "Preventive",
            "formulation": "DAP (18-46-0)",
            "dosage": "35 – 40 kg/hectare",
            "schedule": "100% Basal application at sowing for root establishment",
        })

    if k is None or k < 140:
        recommendations.append({
            "nutrient": "Potassium (K)",
            "status": "Deficient" if k is not None else "Preventive",
            "formulation": "Muriate of Potash (MOP - 60% K2O)",
            "dosage": "25 – 30 kg/hectare",
            "schedule": "50% Basal + 50% at Flowering / Grain-filling stage",
        })

    if om is None or om < 2.5:
        recommendations.append({
            "nutrient": "Organic Carbon (OM)",
            "status": "Low" if om is not None else "Recommended",
            "formulation": "Well-Rotted FYM / Vermicompost",
            "dosage": "5 – 7 Tons/hectare",
            "schedule": "Incorporate into topsoil 15 days prior to sowing",
        })

    if ph is not None and ph < 5.8:
        recommendations.append({
            "nutrient": "Acidic Soil pH Correction",
            "status": "Acidic",
            "formulation": "Agricultural Lime (CaCO3)",
            "dosage": "1.5 – 2.0 Tons/hectare",
            "schedule": "Broadcast and plough 3 weeks before planting",
        })
    elif ph is not None and ph > 7.8:
        recommendations.append({
            "nutrient": "Alkaline Soil pH Correction",
            "status": "Alkaline",
            "formulation": "Agricultural Gypsum (CaSO4·2H2O)",
            "dosage": "2.0 – 2.5 Tons/hectare",
            "schedule": "Apply before irrigation and leach excess salts",
        })

    if not recommendations:
        recommendations.append({
            "nutrient": "Balanced Maintenance",
            "status": "Optimal",
            "formulation": "NPK Complex (12-32-16) + Compost",
            "dosage": "25 kg/ha NPK + 3 Tons/ha Compost",
            "schedule": "Apply at basal sowing to sustain nutrient equilibrium",
        })

    return recommendations


def rank_crop_suitability(
    soil_type: str,
    n: Optional[float],
    p: Optional[float],
    k: Optional[float],
    ph: Optional[float],
) -> List[Dict]:
    n_val = n if n is not None else 120.0
    p_val = p if p is not None else 35.0
    k_val = k if k is not None else 150.0
    ph_val = ph if ph is not None else 6.6
    soil_lower = (soil_type or "Alluvial Soil").lower()

    ranked = []
    for entry in CROP_DATABASE:
        soil_match = 12.0 if any(s in soil_lower for s in entry["compatible_soils"]) else 2.0
        n_penalty = min(abs(n_val - entry["ideal_n"]) / 150.0, 1.0) * 12.0
        p_penalty = min(abs(p_val - entry["ideal_p"]) / 50.0, 1.0) * 10.0
        k_penalty = min(abs(k_val - entry["ideal_k"]) / 160.0, 1.0) * 10.0
        ph_penalty = min(abs(ph_val - entry["ideal_ph"]) / 2.5, 1.0) * 14.0

        score = 86.0 + soil_match - (n_penalty + p_penalty + k_penalty + ph_penalty)
        match_pct = int(max(60, min(97, round(score))))

        ranked.append({
            "crop": entry["crop"],
            "match_percentage": match_pct,
            "expected_yield": entry["expected_yield"],
            "water_requirement": entry["water_requirement"],
            "growth_cycle": entry["growth_cycle"],
        })

    ranked.sort(key=lambda item: item["match_percentage"], reverse=True)
    return ranked[:3]


def predict_soil_degradation_trend(past_records: List) -> Dict:
    scores = []
    for rec in past_records:
        n = rec.nitrogen or 0.0
        p = rec.phosphorus or 0.0
        k = rec.potassium or 0.0
        om = rec.organic_matter or 2.0
        s = 60.0 + min(n / 150.0, 1.0) * 12.0 + min(p / 45.0, 1.0) * 10.0 + min(k / 180.0, 1.0) * 10.0 + min(om / 4.0, 1.0) * 8.0
        scores.append(round(min(s, 98.0), 1))

    if len(scores) < 2:
        current_score = scores[-1] if scores else 82.0
        return {
            "historical_scores": scores if scores else [current_score],
            "trend_direction": "Stable",
            "slope_per_season": 0.0,
            "projected_next_season_score": current_score,
            "degradation_alert": "Insufficient multi-season records yet; continue periodic testing.",
        }

    x = np.arange(len(scores), dtype=float)
    y = np.array(scores, dtype=float)
    slope, intercept = np.polyfit(x, y, 1)
    projected = float(np.clip(slope * len(scores) + intercept, 35.0, 99.0))

    if slope > 0.5:
        direction = "Improving"
        alert = "Soil fertility index is improving across recorded tests."
    elif slope < -0.5:
        direction = "Degrading"
        alert = "Warning: Soil nutrient trend is declining. Increase FYM compost and green manuring."
    else:
        direction = "Stable"
        alert = "Soil health remains stable under current nutrient management."

    return {
        "historical_scores": scores,
        "trend_direction": direction,
        "slope_per_season": round(float(slope), 2),
        "projected_next_season_score": round(projected, 1),
        "degradation_alert": alert,
    }