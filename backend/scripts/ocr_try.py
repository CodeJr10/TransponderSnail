import sys
from app.services.ocr_engine import image_to_text
from PIL import Image

if len(sys.argv) > 2:
    psm = int(sys.argv[2])
else:
    psm = 3

print(psm)

image = Image.open(sys.argv[1])
image_text = image_to_text(image,psm)


print(image_text)

print(repr(image_text))