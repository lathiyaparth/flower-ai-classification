"""Load and validate the trained flower classification model."""

from pathlib import Path
from typing import Tuple

import tensorflow as tf


MODEL_PATH = Path(__file__).resolve().parent / "flower_cnn.keras"
CLASS_NAMES = ("daisy", "dandelion", "rose", "sunflower", "tulip")


def load_flower_model() -> Tuple[tf.keras.Model, Tuple[int, int]]:
    """Load the supplied model once and verify its input/output dimensions."""
    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"Trained model not found at {MODEL_PATH}. "
            "Place flower_cnn.keras beside model_loader.py."
        )

    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    input_shape = model.input_shape
    output_shape = model.output_shape

    if isinstance(input_shape, list) or len(input_shape) != 4:
        raise ValueError(f"Expected a single image input, got {input_shape!r}.")
    if input_shape[-1] != 3 or input_shape[1] is None or input_shape[2] is None:
        raise ValueError(f"Expected a fixed RGB image input, got {input_shape!r}.")
    if isinstance(output_shape, list) or output_shape[-1] != len(CLASS_NAMES):
        raise ValueError(
            f"Model output must contain {len(CLASS_NAMES)} classes, "
            f"got {output_shape!r}."
        )

    return model, (int(input_shape[1]), int(input_shape[2]))
