const API_ORIGIN = import.meta.env.VITE_API_ORIGIN?.replace(/\/+$/, "");

export async function predictFlower(imageFile) {
  if (!API_ORIGIN) {
    throw new Error("VITE_API_ORIGIN is not set. Configure it and restart the frontend.");
  }

  const formData = new FormData();
  formData.append("image", imageFile);

  let response;
  try {
    response = await fetch(`${API_ORIGIN}/api/predict`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error(
      "Could not reach FloraAI. Check that the Flask server is running on port 5000.",
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server returned an unreadable response. Please try again.");
  }

  if (!response.ok || !data.success) {
    throw new Error(data.error || "The image could not be analyzed. Please try again.");
  }
  return data;
}
