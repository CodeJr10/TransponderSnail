
from fastapi.testclient import TestClient
# from app.api.routes_ocr import router as ocr_router
from app.main import app
from pathlib import Path


image_path = Path(__file__).parent / "images/stock_gs200.jpg"

ocr_image = image_path.read_bytes()

client = TestClient(app)

false_psm_value = 99

def test_health():
  response = client.get("/health")
  assert response.status_code == 200
  assert response.json() == {"status": "ok"}


def test_ocr():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image, "image/jpeg" )})

  assert response.status_code == 200
  assert "text" in response.json()
  assert "Nasdaq" in response.json()["text"]


def test_ocr_false_psm():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image, "image/jpeg")}, data={"psm":false_psm_value})

  assert response.status_code == 400
  assert response.json()["detail"]

def test_ocr_wrong_file_type():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image, "image/plain" )})

  assert response.status_code == 415
  assert response.json()["detail"]
