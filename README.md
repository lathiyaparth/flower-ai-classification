# FloraAI — Flower Classification

FloraAI is a full-stack web application that identifies one of five flower classes from an uploaded image. A React and Vite frontend communicates with a Flask REST API, which runs the existing Keras model.

## Features

- Upload JPG, JPEG, or PNG images with drag-and-drop or file selection.
- Preview and clear an image before prediction.
- Get the predicted flower and confidence scores for all five classes.
- View recent predictions for the current browser session.
- Use the responsive FloraAI interface on desktop and mobile.

## Model details

This project uses the supplied `flower_cnn.keras` model unchanged. Inspection of the saved model and training notebook confirms it is a custom Sequential CNN, **not MobileNetV2**.

- Input: 128 × 128 RGB
- Classes, in model output order: Daisy, Dandelion, Rose, Sunflower, Tulip
- Output: five softmax class scores
- Preprocessing: the model includes `Rescaling(1 / 255)`. The API passes RGB pixel values in the 0–255 range without applying a second normalization.

## Technologies

- Frontend: React 18, Vite, CSS
- Backend: Python, Flask, Flask-CORS
- Machine learning: TensorFlow 2.16.1, Keras 3
- Image handling: Pillow, NumPy

## Project structure

```text
flower-ai/
├── backend/
│   ├── app.py
│   ├── model_loader.py
│   ├── flower_cnn.keras
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
├── render.yaml
└── README.md
```

## Requirements

- Python 3.9–3.12 (Python 3.11 is recommended; Python 3.13+ is not supported by the pinned TensorFlow version.)
- Node.js 18 or newer and npm

## Run locally

Run these commands in PowerShell, starting from the `flower-ai` project root.

### First-time setup

Set up the backend environment:

```powershell
cd .\backend
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

In a second terminal, install the frontend dependencies:

```powershell
cd .\frontend
Copy-Item .env.example .env.local
npm.cmd install
```

### Start the app

In the first terminal, start the backend:

```powershell
cd .\backend
.\.venv\Scripts\python.exe app.py
```

The API listens at `http://127.0.0.1:5000`.

In the second terminal, start the frontend:

```powershell
cd .\frontend
npm.cmd run dev
```

Open the Vite URL printed in the terminal (normally `http://127.0.0.1:5173`). Keep both terminals open while using the app; press `Ctrl+C` in each terminal to stop its server.

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server/model status and input dimensions |
| `GET` | `/api/classes` | Supported classes in model-output order |
| `POST` | `/api/predict` | Predict from a multipart upload in the `image` field |

The prediction endpoint accepts valid JPG, JPEG, and PNG images up to 10 MB. It returns the predicted class, its confidence percentage, and confidence percentages for all five classes.

Example checks from PowerShell:

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health
Invoke-RestMethod http://127.0.0.1:5000/api/classes
curl.exe -X POST -F "image=@C:\path\to\flower.jpg" http://127.0.0.1:5000/api/predict
```

## Screenshots

Screenshots are not included yet. Add application screenshots here when available.

## Deployment

`render.yaml` configures a Render Flask web service and a Render static frontend, including their API URL and CORS connection. To deploy, connect a private repository containing this project to Render and deploy it as a Blueprint. The repository includes the trained model file.

Render's free Flask service can spin down after inactivity, and its memory limit may be insufficient for TensorFlow. The first request after inactivity can take about a minute; a paid service may be needed if the model cannot load within the available memory.

## Author

Maintained by the project owner. Add your preferred name or GitHub profile here.
