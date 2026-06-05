<<<<<<< HEAD
# CropGuard Edge AI

CropGuard Edge AI is a full-stack web application for real-time crop disease detection using a CNN-based TensorFlow model deployed locally on edge devices.

## What is included

- React frontend with Tailwind CSS and drag-and-drop image upload
- FastAPI backend with REST endpoints
- API key authentication middleware for secure access
- TensorFlow/Keras CNN training and validation pipeline
- TensorFlow Lite conversion for local edge inference
- SQLite database for prediction history and analytics
- Interactive dashboard for statistics, device status, and history

## Project structure

- `backend/`: Python API server, AI modules, database, training scripts
- `frontend/`: React/Tailwind web application
- `.gitignore`: ignores environment and build artifacts
- `README.md`: setup and usage instructions

## Setup

### Backend

1. Copy `.env.example` to `.env` and set your keys

```powershell
cd "c:\Users\sanjai\edge ai\backend"
copy .env.example .env
```

2. Edit `.env` values:

- `MASTER_API_KEY` - secure admin key for API key management
- `VALID_API_KEYS` - comma-separated valid access keys for prediction routes

3. Install Python dependencies

```powershell
pip install -r requirements.txt
```

### Frontend

```powershell
cd "c:\Users\sanjai\edge ai\frontend"
npm install
```

## Running the application

### Start backend server

```powershell
cd "c:\Users\sanjai\edge ai\backend"
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Start frontend

```powershell
cd "c:\Users\sanjai\edge ai\frontend"
npm run dev
```

Open `http://localhost:5173` in your browser.

## Training the CNN model

Prepare a dataset folder with subdirectories for each disease class, for example:

```text
data/train/Apple scab/
data/train/Tomato early blight/
data/train/Healthy/
```

A synthetic sample dataset is available in `backend/sample_dataset` and can be regenerated with:

```powershell
cd "c:\Users\sanjai\edge ai\backend"
python sample_dataset_generator.py
```

Run training and export to TensorFlow Lite:

```powershell
cd "c:\Users\sanjai\edge ai\backend"
python train.py --dataset "path\to\your\dataset"
```

The training script saves:

- `backend/app/ai/cropguard_model.h5`
- `backend/app/ai/cropguard_model.tflite`
- `backend/app/ai/labels.json`

## Documentation

Detailed documentation is available in the `docs/` folder:

- `docs/Getting-Started.md`
- `docs/Sample-Dataset.md`
- `docs/GitHub-Setup.md`

## Using the API key

1. Open the frontend web app
2. Enter your `VALID_API_KEYS` value from `.env`
3. Upload a crop leaf image and run a prediction

## Notes for Edge AI deployment

- The backend uses TensorFlow Lite inference via the local TFLite model
- The API is protected with environment-driven API keys
- SQLite stores prediction history and analytics locally
- Designed for low-memory devices like Raspberry Pi or Jetson Nano

## Extending the app

- Add more disease labels to the dataset and retrain
- Replace the model with a mobile-optimized CNN architecture for smaller edge footprints
- Add user accounts and secure frontend login
- Deploy the backend to a local edge device and point the frontend to that host
