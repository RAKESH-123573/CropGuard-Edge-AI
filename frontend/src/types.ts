export interface Prediction {
  id: number;
  image_name: string;
  predicted_label: string;
  confidence: number;
  treatment: string;
  prevention: string;
  timestamp: string;
}

export interface Stats {
  total_predictions: number;
  average_confidence: number;
  top_labels: Array<{ label: string; count: number }>;
}

export interface ModelStatus {
  model_path: string;
  labels_path: string;
  available: boolean;
}
