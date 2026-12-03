from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api.routes_ocr import router as ocr_router

app = FastAPI(title="TransponderSnail - Image to text conversion");

app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_headers=["*"], allow_methods=["*"])

app.include_router(ocr_router)

@app.get("/health")
def health():

  return {"status": "ok"}