import argparse
from app.ai.trainer import train


def main():
    parser = argparse.ArgumentParser(description="Train the CropGuard CNN model and export to TensorFlow Lite.")
    parser.add_argument("--dataset", required=True, help="Path to the dataset folder containing class subdirectories.")
    parser.add_argument("--output", default="backend/app/ai", help="Output directory for the model and label files.")
    args = parser.parse_args()
    train(args.dataset, output_dir=args.output)


if __name__ == "__main__":
    main()
