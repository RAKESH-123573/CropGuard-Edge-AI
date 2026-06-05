import json
from pathlib import Path
import tensorflow as tf
from tensorflow.keras import layers, models
from .config import IMAGE_SIZE, BATCH_SIZE, EPOCHS, LEARNING_RATE, MODEL_PATH, LABELS_PATH


def build_data_pipelines(dataset_dir: str):
    train_ds = tf.keras.preprocessing.image_dataset_from_directory(
        dataset_dir,
        labels="inferred",
        label_mode="categorical",
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        validation_split=0.2,
        subset="training",
        seed=42,
    )

    val_ds = tf.keras.preprocessing.image_dataset_from_directory(
        dataset_dir,
        labels="inferred",
        label_mode="categorical",
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        validation_split=0.2,
        subset="validation",
        seed=42,
    )

    augmentation = tf.keras.Sequential([
        layers.Rescaling(1.0 / 255),
        layers.RandomFlip("horizontal"),
        layers.RandomRotation(0.15),
        layers.RandomZoom(0.1),
    ])

    train_ds = train_ds.map(lambda x, y: (augmentation(x, training=True), y))
    val_ds = val_ds.map(lambda x, y: (layers.Rescaling(1.0 / 255)(x), y))

    return train_ds, val_ds, train_ds.class_names


def build_model(num_classes: int):
    model = models.Sequential(
        [
            layers.Input(shape=(*IMAGE_SIZE, 3)),
            layers.Conv2D(32, 3, activation="relu"),
            layers.MaxPooling2D(),
            layers.Conv2D(64, 3, activation="relu"),
            layers.MaxPooling2D(),
            layers.Conv2D(128, 3, activation="relu"),
            layers.MaxPooling2D(),
            layers.Dropout(0.3),
            layers.Flatten(),
            layers.Dense(128, activation="relu"),
            layers.Dropout(0.4),
            layers.Dense(num_classes, activation="softmax"),
        ]
    )

    optimizer = tf.keras.optimizers.Adam(learning_rate=LEARNING_RATE)
    model.compile(
        optimizer=optimizer,
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def export_to_tflite(model: tf.keras.Model, target_path: str):
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    converter.optimizations = [tf.lite.Optimize.DEFAULT]
    converter.target_spec.supported_types = [tf.float16]
    tflite_model = converter.convert()
    Path(target_path).parent.mkdir(parents=True, exist_ok=True)
    with open(target_path, "wb") as f:
        f.write(tflite_model)


def save_labels(class_names: list[str], target_path: str):
    Path(target_path).parent.mkdir(parents=True, exist_ok=True)
    with open(target_path, "w", encoding="utf-8") as f:
        json.dump(class_names, f, indent=2)


def train(dataset_dir: str, output_dir: str = "backend/app/ai"):
    train_ds, val_ds, class_names = build_data_pipelines(dataset_dir)
    model = build_model(num_classes=len(class_names))
    model.summary()
    callbacks = [
        tf.keras.callbacks.EarlyStopping(patience=4, restore_best_weights=True),
        tf.keras.callbacks.ModelCheckpoint(filepath=f"{output_dir}/best_model.h5", save_best_only=True),
    ]
    model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS, callbacks=callbacks)
    model.save(f"{output_dir}/cropguard_model.h5")
    export_to_tflite(model, MODEL_PATH)
    save_labels(class_names, LABELS_PATH)
    print(f"Training completed. TFLite model saved to {MODEL_PATH} and labels saved to {LABELS_PATH}")
