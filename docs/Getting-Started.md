# Getting Started with CropGuard Edge AI

## 1. Setup Backend

1. Copy the environment file:

```powershell
cd "c:\Users\sanjai\edge ai\backend"
copy .env.example .env
```

2. Edit `.env` to set your API keys:

- `MASTER_API_KEY` — secure admin key for API key management
- `VALID_API_KEYS` — comma-separated access keys for prediction usage
- `MODEL_PATH` — path to the TensorFlow Lite model
- `LABELS_PATH` — path to the class labels file
- `DATABASE_URL` — SQLite database path

3. Install Python dependencies:

```powershell
pip install -r requirements.txt
```

## 2. Setup Frontend

```powershell
cd "c:\Users\sanjai\edge ai\frontend"
npm install
```

## 3. Run the app

Start the backend server:

```powershell
cd "c:\Users\sanjai\edge ai\backend"
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Start the frontend:

```powershell
cd "c:\Users\sanjai\edge ai\frontend"
npm run dev
```

Open the app at `http://localhost:5173`.

## 4. Train the model using your dataset

```powershell
cd "c:\Users\sanjai\edge ai\backend"
python train.py --dataset "path\to\your\dataset"
```

The model outputs:

- `backend/app/ai/cropguard_model.h5`
- `backend/app/ai/cropguard_model.tflite`
- `backend/app/ai/labels.json`
