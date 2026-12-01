from app.services.preprocess import load_image
from app.services.ocr_engine import image_to_text

def image_bytes_to_text(data:bytes,psm: int = 3) -> str:

    image = load_image(data)
    text = image_to_text(image,psm)

    return text