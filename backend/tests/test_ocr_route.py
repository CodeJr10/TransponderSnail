
from fastapi.testclient import TestClient
# from app.api.routes_ocr import router as ocr_router
from app.main import app
from pathlib import Path
import pytest


image_path = Path(__file__).parent / "images/stock_gs200.jpg"

ocr_image = Path(image_path).read_bytes()

client = TestClient(app)

def test_health():
  response = client.get("/health")
  assert response.status_code == 200
  assert response.json() == {"status": "ok"}

