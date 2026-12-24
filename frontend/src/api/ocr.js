const BASE_URL = "http://127.0.0.1:8000";
console.log(`${BASE_URL}/api/ocr`);

export default async function imageToText(file) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/api/ocr`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  const result = await response.json();
  return result.text;
}
