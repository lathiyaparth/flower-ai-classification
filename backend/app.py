"""Flask REST API for the trained flower classifier."""

import logging
import os
from pathlib import Path

import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image, UnidentifiedImageError
from werkzeug.exceptions import RequestEntityTooLarge

from model_loader import CLASS_NAMES, load_flower_model


ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png"}
ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG"}
MAX_UPLOAD_BYTES = 10 * 1024 * 1024

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = MAX_UPLOAD_BYTES
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
] + [
    origin.strip().rstrip("/")
    for origin in os.environ.get("FRONTEND_ORIGINS", "").split(",")
    if origin.strip()
]
CORS(app, resources={r"/api/*": {"origins": CORS_ORIGINS}})
logging.basicConfig(level=logging.INFO)

# The serialized model contains its own Rescaling layer, so images are passed
# to it as float32 RGB pixel values in the original 0-255 range.
model, image_size = load_flower_model()


def error_response(message: str, status_code: int):
    return jsonify({"success": False, "error": message}), status_code


@app.get("/api/health")
def health():
    return jsonify({
        "status": "ok",
        "model_loaded": model is not None,
        "model_input_size": [image_size[0], image_size[1]],
    })


@app.get("/api/classes")
def classes():
    return jsonify({"success": True, "classes": [name.title() for name in CLASS_NAMES]})


@app.post("/api/predict")
def predict():
    uploaded_file = request.files.get("image")
    if uploaded_file is None or not uploaded_file.filename:
        return error_response("Choose an image before starting the scan.", 400)

    extension = Path(uploaded_file.filename).suffix.lower().lstrip(".")
    if extension not in ALLOWED_EXTENSIONS:
        return error_response("Use a JPG, JPEG, or PNG image.", 400)

    try:
        image = Image.open(uploaded_file.stream)
        if image.format not in ALLOWED_IMAGE_FORMATS:
            return error_response("The uploaded file is not a valid JPG or PNG image.", 400)
        image.verify()
        uploaded_file.stream.seek(0)
        image = Image.open(uploaded_file.stream).convert("RGB")
        image = image.resize(
            (image_size[1], image_size[0]),
            resample=Image.Resampling.BILINEAR,
        )
    except (UnidentifiedImageError, OSError, ValueError):
        return error_response("The image could not be read. Try another JPG or PNG file.", 400)

    image_array = np.asarray(image, dtype=np.float32)
    batch = np.expand_dims(image_array, axis=0)

    try:
        probabilities = np.asarray(model.predict(batch, verbose=0)[0], dtype=np.float64)
    except Exception:
        app.logger.exception("Model prediction failed.")
        return error_response("The image could not be analyzed. Please try again.", 500)

    if probabilities.shape != (len(CLASS_NAMES),) or not np.isfinite(probabilities).all():
        app.logger.error("Model returned invalid prediction output: shape=%s", probabilities.shape)
        return error_response("The model returned an invalid prediction.", 500)

    predicted_index = int(np.argmax(probabilities))
    scores = {
        name.title(): round(float(probability) * 100, 2)
        for name, probability in zip(CLASS_NAMES, probabilities)
    }
    return jsonify({
        "success": True,
        "predicted_class": CLASS_NAMES[predicted_index].title(),
        "confidence": scores[CLASS_NAMES[predicted_index].title()],
        "predictions": scores,
    })


@app.errorhandler(RequestEntityTooLarge)
def request_too_large(_error):
    return error_response("Image is too large. Choose an image under 10 MB.", 413)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
