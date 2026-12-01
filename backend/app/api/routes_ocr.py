from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from app.config import settings
from app.schemas.ocr import OCRResponse
from app.services.pipeline import image_bytes_to_text


router = APIRouter(prefix="/api")

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}

ALLOWED_PSM = {3,4,6,11}

@router.post("/ocr", response_model=OCRResponse)
def ocr(file: UploadFile = File(...), psm: int = Form(3)) -> OCRResponse:

    if file.content_type not in ALLOWED_TYPES:

        raise HTTPException(
            status_code=415,
            detail="This file type is not allowed"
        )
    if psm not in ALLOWED_PSM:

        raise HTTPException(
            status_code=400,
            detail="PSM value not allowed"
        )

    data = file.file.read()

    if len(data) > settings.max_upload_mb * 1024 * 1024:

        raise HTTPException(
            status_code=413,
            detail="Upload a smaller size image"
        )
    
    try:
        text = image_bytes_to_text(data, psm)

    except ValueError as err:
        raise HTTPException(
            status_code=400,
            detail=str(err)
        )

    return OCRResponse(text=text)