# Sample Dataset for CropGuard Edge AI

A synthetic training dataset is included to help you get started even before you have real crop leaf images.

## Location

- `backend/sample_dataset`

## Classes included

- `Apple scab`
- `Tomato early blight`
- `Tomato late blight`
- `Potato late blight`
- `Healthy`

## How to generate

A generator script is included at `backend/sample_dataset_generator.py`.

Run it with:

```powershell
cd "c:\Users\sanjai\edge ai\backend"
python sample_dataset_generator.py
```

## Train using the sample dataset

```powershell
cd "c:\Users\sanjai\edge ai\backend"
python train.py --dataset "backend/sample_dataset"
```

The generated dataset helps verify training, model conversion, and inference flow for the CropGuard Edge AI application.
