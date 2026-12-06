
from fastapi.testclient import TestClient
# from app.api.routes_ocr import router as ocr_router
from app.main import app
from pathlib import Path
from app.config import settings


image_path = Path(__file__).parent / "images/stock_gs200.jpg"

ocr_image = image_path.read_bytes()

ocr_image_false = b"hello"

client = TestClient(app)

psm_value = 6
false_psm_value = 99

image_size_limit = settings.max_upload_mb * 1024 * 1024
# CHECKING SERVER IS RUNNING
def test_health():
  response = client.get("/health")
  assert response.status_code == 200
  assert response.json() == {"status": "ok"}

# CHECKING TEXT GENERATION FROM IMAGE
def test_ocr():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image, "image/jpeg" )})

  assert response.status_code == 200
  assert "text" in response.json()
  assert "Nasdaq" in response.json()["text"]

def test_ocr_with_psm():
  response = client.post("/api/ocr", files={"file":("test.jpg", ocr_image, "image/jpeg")}, data={"psm":psm_value})

  assert response.status_code == 200
  assert "text" in response.json()
  assert "Bookham" in response.json()["text"]


# CHECKING FALSE PSM VALUE
def test_ocr_false_psm():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image, "image/jpeg")}, data={"psm":false_psm_value})

  assert response.status_code == 400
  assert response.json()["detail"]


# CHECKING WRONG FILE TYPE
def test_ocr_wrong_file_type():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image, "image/plain" )})

  assert response.status_code == 415
  assert response.json()["detail"]

# CHECKING MISSING IMAGE

def test_ocr_missing_image_input():
  response = client.post("/api/ocr", files={}, data={"psm": psm_value})

  assert response.status_code == 422

# CHECK CORRUPT IMAGE

def ocr_test_corrupt_image():
  response = client.post("/api/ocr", files={"file": ("test.jpg", ocr_image_false, "image.jpeg")})

  assert response.status_code == 400



# CHECK IMAGE SIZE TOO LARGE

def test_ocr_image_size_too_large():
  caseoh_image = b"x" * (image_size_limit + 1)
  response = client.post("/api/ocr", files={"file": ("big.jpg",caseoh_image,"image/jpeg" )})

  assert response.status_code == 413