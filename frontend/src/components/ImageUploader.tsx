import { useState, useRef, type DragEvent } from 'react';

interface ImageUploaderProps {
  onFileSelected: (file: File) => void;
  onReset: () => void;
  previewUrl: string | null;
  fileName: string | null;
}

export default function ImageUploader({ onFileSelected, onReset, previewUrl, fileName }: ImageUploaderProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.type.startsWith('image/')) {
      onFileSelected(file);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  return (
    <div>
      <div
        className={`rounded-3xl border-2 border-dashed p-8 text-center transition ${
          dragging ? 'border-emerald-400 bg-slate-900/80' : 'border-slate-700 bg-slate-950'
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => handleFiles(event.target.files)}
        />
        <p className="text-slate-400">Drag and drop a leaf image here, or click to browse.</p>
        <p className="mt-3 text-slate-300">Supported formats: JPG, PNG, BMP</p>
      </div>

      {previewUrl && (
        <div className="mt-6 rounded-3xl border border-slate-700 bg-slate-900 p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Preview</p>
              <p className="font-medium text-slate-100">{fileName}</p>
            </div>
            <button
              type="button"
              className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              onClick={onReset}
            >
              Remove
            </button>
          </div>
          <img src={previewUrl} alt="Preview" className="mt-4 h-64 w-full rounded-3xl object-cover" />
        </div>
      )}
    </div>
  );
}
