from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from app.config import settings
from app.schemas.ocr import OCRResponse
from app.services.pipeline import image_bytes_to_text


router = APIRouter(prefix="/api")

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}

ALLOWED_PSM = {3,4,6,11}

# file: UploadFile = File(...) means...
# file -> input Name
# UploadFile -> inbuilt class to access Method
# File -> expected type accepted
# (...) => is a required step or fail it

# psm: int = Form(3)) means...
# psm -> input name 
# int -> type
# Form -> search in the form sent from frontend (formData)
# (3) -> default value is 3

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

    # data now contains image's binary data as bytes
    data = file.file.read()

# 1 KB	1024 bytes
# 1 MB	1024 KB
# 1 MB	1024 × 1024 bytes

# Since settings.max_upload_mb is in megabytes and data is in bytes so we have to convert max_upload_mb  we have to convert it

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