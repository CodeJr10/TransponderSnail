import sys
from app.services.ocr_engine import image_to_text
from app.services.preprocess import load_image
from pathlib import Path

if len(sys.argv) > 2:
    psm = int(sys.argv[2])
else:
    psm = 3

print(psm)

data = Path(sys.argv[1]).read_bytes()
image = load_image(data)
image_text = image_to_text(image,psm)


print(image_text)

print(repr(image_text))