interface ApiKeyModalProps {
  open: boolean;
  apiKey: string;
  onChange: (value: string) => void;
  onSave: () => void;
}

export default function ApiKeyModal({ open, apiKey, onChange, onSave }: ApiKeyModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6">
      <div className="w-full max-w-xl rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-2xl shadow-slate-950/60">
        <h2 className="text-2xl font-semibold text-white">Secure API Access</h2>
        <p className="mt-3 text-slate-400">
          Enter your CropGuard Edge AI API key to unlock prediction endpoints and model dashboard data.
        </p>
        <label className="mt-6 block text-sm font-medium text-slate-300">
          API Key
          <input
            value={apiKey}
            onChange={(event) => onChange(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
            placeholder="Enter X-API-Key header value"
          />
        </label>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onSave}
            className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Save API Key
          </button>
        </div>
      </div>
    </div>
  );
}
