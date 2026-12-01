import sys
from app.services.pipeline import image_bytes_to_text
from pathlib import Path

if len(sys.argv) > 2:
    psm = int(sys.argv[2])
else:
    psm = 3

print(psm)

data = Path(sys.argv[1]).read_bytes()
image_text = image_bytes_to_text(data,psm)


print(image_text)

print(repr(image_text))