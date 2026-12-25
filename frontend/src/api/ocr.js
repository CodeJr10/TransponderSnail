const BASE_URL = import.meta.env.VITE_BASE_URL;

async function getErrorMessage(response) {
  let body;

  // Invalid Json error
  try {
    body = await response.json();
  } catch {
    return `Request failed (status ${response.status})`;
  }

  // Own rejection strings from the routes_ocr.py
  if (typeof body?.detail === "string") {
    return body.detail;
  }

  // if detail is a list of object, we have to use Array.isArray check since FastAPI produces 422 by itself in case of a missing parameter
  if (Array.isArray(body?.detail)) {
    console.log("Validation error", body.detail);
    return "The request is invalid, try with different image";
  }

  return `Request failed with ${response.status}`;
}

export default async function imageToText(file) {
  const formData = new FormData();

  formData.append("file", file);

  let response;
  try {
    response = await fetch(`${BASE_URL}/api/ocr`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Could not reach the server, try again");
  }
  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  const result = await response.json();
  return result.text;
}
