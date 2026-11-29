from app.config import settings
import pytesseract
from PIL import Image

if settings.tesseract_cmd is not None:

    pytesseract.pytesseract.tesseract_cmd = settings.tesseract_cmd

def image_to_text(image: Image, psm = 3) -> str:

    config = f"--psm {psm}"

    image_text = pytesseract.image_to_string(image, config=config)

    return image_text


