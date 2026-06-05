import math
from pathlib import Path
from PIL import Image, ImageDraw

OUTPUT_DIR = Path(__file__).resolve().parent / "sample_dataset"
CLASS_CONFIGS = {
    "Apple scab": ("#4f7942", "#b22222"),
    "Tomato early blight": ("#6b8e23", "#ff4500"),
    "Tomato late blight": ("#556b2f", "#8b0000"),
    "Potato late blight": ("#228b22", "#a52a2a"),
    "Healthy": ("#228b22", "#32cd32"),
}
SIZE = (300, 300)
IMAGES_PER_CLASS = 12


def draw_leaf(draw: ImageDraw.Draw, color: str, x_offset: int, y_offset: int, width: int, height: int):
    draw.ellipse([x_offset, y_offset, x_offset + width, y_offset + height], fill=color)
    draw.polygon(
        [
            (x_offset + width * 0.2, y_offset + height * 0.5),
            (x_offset + width * 0.8, y_offset + height * 0.5),
            (x_offset + width * 0.5, y_offset + height * 0.95),
        ],
        fill=color,
    )


def create_sample_image(class_name: str, index: int, base_color: str, accent_color: str) -> Image.Image:
    img = Image.new("RGB", SIZE, "#111827")
    draw = ImageDraw.Draw(img)
    draw_leaf(draw, base_color, 60, 60, 180, 180)

    defect_level = (index % 4) / 3
    spots = 4 + index % 3
    for i in range(spots):
        angle = 2 * math.pi * i / spots
        radius = 40 + 15 * (i % 2)
        cx = SIZE[0] // 2 + int(radius * math.cos(angle) * (0.7 + defect_level * 0.3))
        cy = SIZE[1] // 2 + int(radius * math.sin(angle) * (0.7 + defect_level * 0.3))
        spot_size = 18 + int(defect_level * 14)

        if class_name == "Healthy":
            draw.ellipse([cx, cy, cx + 14, cy + 14], fill=accent_color)
        else:
            draw.ellipse([cx, cy, cx + spot_size, cy + spot_size], fill=accent_color)

    if class_name != "Healthy":
        draw.line([50, 150, 250, 150], fill="#f4f1c9", width=8)
    return img


def main():
    OUTPUT_DIR.mkdir(exist_ok=True)
    for class_name, colors in CLASS_CONFIGS.items():
        class_dir = OUTPUT_DIR / class_name
        class_dir.mkdir(parents=True, exist_ok=True)
        for i in range(IMAGES_PER_CLASS):
            img = create_sample_image(class_name, i, colors[0], colors[1])
            file_path = class_dir / f"{class_name.replace(' ', '_').lower()}_{i + 1}.png"
            img.save(file_path, format="PNG")

    print(f"Sample dataset created at: {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
