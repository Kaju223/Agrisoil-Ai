import os
import io
import json
import hashlib
import inspect
import urllib.request
from datetime import datetime, timedelta
from typing import Optional
from pathlib import Path

from PIL import Image
from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import text
from sqlalchemy.orm import Session
from jose import JWTError, jwt
import bcrypt

from database import Base, engine, get_db
from model import User, FarmField, SoilImage, SoilTest
from soil_engine import run_hybrid_analysis
from recommendation_engine import (
    build_fertilizer_recommendations,
    rank_crop_suitability,
    predict_soil_degradation_trend,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AgriSoil AI Backend")

# Updated CORS for both Localhost and Vercel Deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png"}
MAX_IMAGE_SIZE = 5 * 1024 * 1024  # 5 MB

SECRET_KEY = os.getenv("SECRET_KEY", "change-this-secret-key-before-deployment")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24

bearer_scheme = HTTPBearer(auto_error=False)


def optimize_image_bytes(raw_bytes: bytes, max_dim: int = 512) -> bytes:
    """Resize large camera photos to max 512px before OpenCV/ML inference for 4x faster speed."""
    try:
        img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
        if max(img.size) > max_dim:
            img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        img.save(buf, format="JPEG", quality=85)
        return buf.getvalue()
    except Exception:
        return raw_bytes


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    if not hashed_password:
        return False
    if hashed_password.startswith(("$2a$", "$2b$", "$2y$")):
        try:
            return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))
        except ValueError:
            return False
    if plain_password == hashed_password:
        return True
    if hashlib.sha256(plain_password.encode("utf-8")).hexdigest() == hashed_password:
        return True
    return False


def create_access_token(user: User) -> str:
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": str(user.id), "email": user.email, "exp": expire}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(bearer_scheme),
    db: Session = Depends(get_db)
) -> User:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Please log in to continue."
        )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = int(payload.get("sub"))
    except (JWTError, TypeError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired login token."
        )

    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found.")
    return user


class SignupRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=72)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=72)


class FarmFieldCreate(BaseModel):
    field_name: str = Field(min_length=1, max_length=120)
    location: Optional[str] = Field(default=None, max_length=150)


class SpeakAdvisoryRequest(BaseModel):
    text: str = Field(min_length=2, max_length=1000)
    language_code: str = Field(default="hi-IN")


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    language: str = Field(default="en")
    soil_type: str = Field(default="Alluvial Soil")
    health_score: str = Field(default="N/A")
    diagnosis: str = Field(default="Optimal / Balanced")


@app.get("/")
def home():
    return {"message": "AgriSoil AI Backend is running"}


@app.get("/api/database-check")
def check_database(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"status": "Connected to PostgreSQL successfully"}


@app.post("/api/auth/signup", status_code=status.HTTP_201_CREATED)
def signup(user_data: SignupRequest, db: Session = Depends(get_db)):
    email = user_data.email.strip().lower()
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=409, detail="Email is already registered.")

    new_user = User(
        full_name=user_data.full_name.strip(),
        email=email,
        hashed_password=hash_password(user_data.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Account created successfully.",
        "user": {
            "id": new_user.id,
            "full_name": new_user.full_name,
            "email": new_user.email
        }
    }


@app.post("/api/auth/login")
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    email = credentials.email.strip().lower()
    user = db.query(User).filter(User.email == email).first()
    if user is None or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    return {
        "access_token": create_access_token(user),
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }
    }


@app.get("/api/auth/me")
def get_logged_in_user(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "full_name": current_user.full_name,
        "email": current_user.email
    }


@app.post("/api/fields", status_code=status.HTTP_201_CREATED)
def create_farm_field(
    field_data: FarmFieldCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_field = FarmField(
        user_id=current_user.id,
        field_name=field_data.field_name.strip(),
        location=field_data.location.strip() if field_data.location else None
    )
    db.add(new_field)
    db.commit()
    db.refresh(new_field)

    return {
        "message": "Farm field created.",
        "field_id": new_field.id,
        "field_name": new_field.field_name,
        "location": new_field.location
    }


@app.get("/api/fields")
def list_farm_fields(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    fields = (
        db.query(FarmField)
        .filter(FarmField.user_id == current_user.id)
        .order_by(FarmField.created_at.desc())
        .all()
    )
    return [
        {
            "field_id": f.id,
            "field_name": f.field_name,
            "location": f.location,
            "created_at": f.created_at
        }
        for f in fields
    ]


@app.post("/api/analyze-soil")
async def analyze_soil_endpoint(
    file: UploadFile = File(...),
    nitrogen: Optional[float] = Form(default=None),
    phosphorus: Optional[float] = Form(default=None),
    potassium: Optional[float] = Form(default=None),
    ph: Optional[float] = Form(default=None),
    organic_matter: Optional[float] = Form(default=None),
    moisture: Optional[float] = Form(default=None),
    field_id: Optional[int] = Form(default=None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail="Only JPG and PNG images are allowed.")

    raw_contents = await file.read()
    if len(raw_contents) == 0 or len(raw_contents) > MAX_IMAGE_SIZE:
        raise HTTPException(status_code=400, detail="Image size must be 5 MB or less.")

    # Fast resize before saving and running OpenCV + ResNet-50
    contents = optimize_image_bytes(raw_contents, max_dim=512)

    ext = ".jpg"
    saved_filename = f"soil_{current_user.id}_{int(datetime.utcnow().timestamp())}{ext}"
    file_path = UPLOAD_DIR / saved_filename
    with open(file_path, "wb") as f:
        f.write(contents)

    try:
        soil_image_cols = set(SoilImage.__table__.columns.keys())
        image_kwargs = {}
        if "user_id" in soil_image_cols:
            image_kwargs["user_id"] = current_user.id
        if "file_path" in soil_image_cols:
            image_kwargs["file_path"] = str(file_path)
        if "image_path" in soil_image_cols:
            image_kwargs["image_path"] = str(file_path)
        if "stored_path" in soil_image_cols:
            image_kwargs["stored_path"] = str(file_path)
        if "filename" in soil_image_cols:
            image_kwargs["filename"] = file.filename or saved_filename
        if "original_filename" in soil_image_cols:
            image_kwargs["original_filename"] = file.filename or saved_filename
        if "content_type" in soil_image_cols:
            image_kwargs["content_type"] = "image/jpeg"
        if "file_size" in soil_image_cols:
            image_kwargs["file_size"] = len(contents)

        image_record = SoilImage(**image_kwargs)
        db.add(image_record)
        db.commit()
        db.refresh(image_record)

        sig_params = inspect.signature(run_hybrid_analysis).parameters
        analysis_kwargs = {}
        if "image_bytes" in sig_params:
            analysis_kwargs["image_bytes"] = contents
        elif "image_path" in sig_params:
            analysis_kwargs["image_path"] = str(file_path)
        elif "file_path" in sig_params:
            analysis_kwargs["file_path"] = str(file_path)

        nutrient_map = {
            "nitrogen": nitrogen,
            "n": nitrogen,
            "phosphorus": phosphorus,
            "p": phosphorus,
            "potassium": potassium,
            "k": potassium,
            "ph": ph,
            "organic_matter": organic_matter,
            "om": organic_matter,
            "moisture": moisture,
        }
        for param_name, val in nutrient_map.items():
            if param_name in sig_params:
                analysis_kwargs[param_name] = val

        if "lab_data" in sig_params:
            analysis_kwargs["lab_data"] = {
                "nitrogen": nitrogen,
                "phosphorus": phosphorus,
                "potassium": potassium,
                "ph": ph,
                "organic_matter": organic_matter,
                "moisture": moisture,
            }

        if analysis_kwargs:
            diagnosis = run_hybrid_analysis(**analysis_kwargs)
        else:
            diagnosis = run_hybrid_analysis(contents)

        past_field_tests = []
        if field_id is not None:
            past_field_tests = (
                db.query(SoilTest)
                .filter(
                    SoilTest.field_id == field_id,
                    SoilTest.user_id == current_user.id,
                )
                .order_by(SoilTest.created_at.asc(), SoilTest.id.asc())
                .all()
            )

        diagnosis["fertilizer_plan"] = build_fertilizer_recommendations(
            n=nitrogen, p=phosphorus, k=potassium, ph=ph, om=organic_matter
        )
        diagnosis["ranked_crops"] = rank_crop_suitability(
            soil_type=diagnosis.get("soil_type", "Alluvial Soil"),
            n=nitrogen, p=phosphorus, k=potassium, ph=ph,
        )
        diagnosis["degradation_forecast"] = predict_soil_degradation_trend(past_field_tests)

        record_id = None
        if any(v is not None for v in [nitrogen, phosphorus, potassium, ph, organic_matter, moisture]):
            soil_test_cols = set(SoilTest.__table__.columns.keys())
            test_kwargs = {}
            if "user_id" in soil_test_cols:
                test_kwargs["user_id"] = current_user.id
            if "field_id" in soil_test_cols:
                test_kwargs["field_id"] = field_id
            if "image_id" in soil_test_cols:
                test_kwargs["image_id"] = image_record.id
            if "nitrogen" in soil_test_cols:
                test_kwargs["nitrogen"] = nitrogen or 0.0
            if "phosphorus" in soil_test_cols:
                test_kwargs["phosphorus"] = phosphorus or 0.0
            if "potassium" in soil_test_cols:
                test_kwargs["potassium"] = potassium or 0.0
            if "ph" in soil_test_cols:
                test_kwargs["ph"] = ph or 7.0
            if "organic_matter" in soil_test_cols:
                test_kwargs["organic_matter"] = organic_matter or 0.0
            if "moisture" in soil_test_cols:
                test_kwargs["moisture"] = moisture or 0.0

            new_record = SoilTest(**test_kwargs)
            db.add(new_record)
            db.commit()
            db.refresh(new_record)
            record_id = new_record.id

        return {
            "message": "AI Soil Analysis completed.",
            "image_id": image_record.id,
            "record_id": record_id,
            "diagnosis": diagnosis
        }
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Soil analysis failed: {str(exc)}")


@app.get("/api/fields/{field_id}/soil-tests")
def get_field_soil_history(
    field_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    field_record = db.query(FarmField).filter(
        FarmField.id == field_id,
        FarmField.user_id == current_user.id
    ).first()

    if field_record is None:
        raise HTTPException(status_code=404, detail="Farm field not found.")

    records = (
        db.query(SoilTest)
        .filter(
            SoilTest.field_id == field_id,
            SoilTest.user_id == current_user.id
        )
        .order_by(SoilTest.created_at.desc())
        .all()
    )

    return {
        "field": {
            "field_id": field_record.id,
            "field_name": field_record.field_name,
            "location": field_record.location
        },
        "total_records": len(records),
        "soil_history": [
            {
                "record_id": r.id,
                "image_id": r.image_id,
                "nitrogen": r.nitrogen,
                "phosphorus": r.phosphorus,
                "potassium": r.potassium,
                "ph": r.ph,
                "organic_matter": r.organic_matter,
                "moisture": r.moisture,
                "created_at": r.created_at
            }
            for r in records
        ]
    }


@app.post("/api/speak-advisory")
def speak_advisory(
    data: SpeakAdvisoryRequest,
    current_user: User = Depends(get_current_user),
):
    api_key = os.getenv("SARVAM_API_KEY", "").strip()
    if not api_key:
        return {
            "status": "browser_fallback",
            "audio_base64": None,
            "message": "Using device speech synthesis.",
        }

    payload = json.dumps({
        "inputs": [data.text[:500]],
        "target_language_code": data.language_code,
        "speaker": "meera",
        "model": "bulbul:v2",
    }).encode("utf-8")

    req = urllib.request.Request(
        "https://api.sarvam.ai/text-to-speech",
        data=payload,
        headers={
            "Content-Type": "application/json",
            "api-subscription-key": api_key,
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            result = json.loads(resp.read().decode("utf-8"))
            audios = result.get("audios") or []
            return {
                "status": "success",
                "audio_base64": audios[0] if audios else None,
            }
    except Exception as err:
        return {
            "status": "browser_fallback",
            "audio_base64": None,
            "message": f"Sarvam TTS fallback: {str(err)}",
        }


@app.post("/api/chat")
def ai_farmer_chat(
    data: ChatRequest,
    current_user: User = Depends(get_current_user),
):
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY is not set on server.")

    lang_name = "Hindi" if data.language == "hi" else "Kannada" if data.language == "kn" else "English"
    system_prompt = (
        f"You are AgriSoil AI, a helpful agricultural advisor for Indian farmers. "
        f"Current field context: Soil Type={data.soil_type}, Soil Health Score={data.health_score}, "
        f"Diagnosis={data.diagnosis}. "
        f"Answer clearly, practically, and briefly (3-5 lines) strictly in {lang_name}."
    )

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key={api_key}"
    payload = json.dumps({
        "contents": [{
            "parts": [{"text": f"{system_prompt}\n\nFarmer question: {data.message}"}]
        }]
    }).encode("utf-8")

    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            result = json.loads(resp.read().decode("utf-8"))
            reply = result["candidates"][0]["content"]["parts"][0]["text"]
            return {"reply": reply}
    except Exception as err:
        raise HTTPException(status_code=502, detail=f"AI service error: {str(err)}")