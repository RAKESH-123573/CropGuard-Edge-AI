import { useEffect, useMemo, useState } from 'react';
import ImageUploader from './components/ImageUploader';
import Dashboard from './components/Dashboard';
import HistoryTable from './components/HistoryTable';
import ApiKeyModal from './components/ApiKeyModal';
import { Prediction, Stats, ModelStatus } from './types';

const LOCAL_STORAGE_KEY = 'cropguard_api_key';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [history, setHistory] = useState<Prediction[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [modelStatus, setModelStatus] = useState<ModelStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedKey = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedKey) {
      setApiKey(savedKey);
    } else {
      setShowApiKeyModal(true);
    }
  }, []);

  const headers = useMemo(() => ({
    'x-api-key': apiKey,
  }), [apiKey]);

  useEffect(() => {
    if (!apiKey) return;
    fetchStats();
    fetchHistory();
    fetchModelStatus();
  }, [apiKey]);

  const fetchHistory = async () => {
    if (!apiKey) return;
    try {
      const response = await fetch('/api/history', { headers });
      if (!response.ok) throw new Error('Unable to load history.');
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const fetchStats = async () => {
    if (!apiKey) return;
    try {
      const response = await fetch('/api/stats', { headers });
      if (!response.ok) throw new Error('Unable to load statistics.');
      const data = await response.json();
      setStats(data);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const fetchModelStatus = async () => {
    if (!apiKey) return;
    try {
      const response = await fetch('/api/model/status', { headers });
      if (!response.ok) throw new Error('Unable to load model status.');
      const data = await response.json();
      setModelStatus(data);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleFileSelected = (file: File) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setPrediction(null);
    setError('');
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setPrediction(null);
    setError('');
  };

  const handlePredict = async () => {
    if (!selectedFile) {
      setError('Please select an image before predicting.');
      return;
    }
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers,
        body: formData,
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.detail || 'Prediction request failed.');
      }
      const data = await response.json();
      setPrediction(data);
      await fetchHistory();
      await fetchStats();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleApiKeySave = () => {
    if (!apiKey.trim()) {
      setError('API key cannot be empty.');
      return;
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, apiKey.trim());
    setShowApiKeyModal(false);
    setError('');
  };

  const handleLogout = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setApiKey('');
    setShowApiKeyModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 pb-12 pt-8 text-slate-100 sm:px-6 lg:px-12">
      <ApiKeyModal
        open={showApiKeyModal}
        apiKey={apiKey}
        onChange={(val) => setApiKey(val)}
        onSave={handleApiKeySave}
      />

      <header className="mx-auto max-w-7xl rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-slate-950/30">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">CropGuard Edge AI</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Real-time Crop Disease Detection</h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              Upload leaf images and run local TensorFlow Lite inference at the edge with secure API-key access.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <button
              type="button"
              onClick={() => setShowApiKeyModal(true)}
              className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Manage API Key
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-400"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 grid max-w-7xl gap-8 lg:grid-cols-[1.5fr_1fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Upload and Predict</h2>
                <p className="mt-2 text-slate-400">
                  Drag and drop an image of a plant leaf to detect disease and get actionable treatment tips.
                </p>
              </div>
              <button
                type="button"
                onClick={handlePredict}
                disabled={loading || !selectedFile}
                className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Predicting...' : 'Run Prediction'}
              </button>
            </div>
            <div className="mt-6">
              <ImageUploader
                onFileSelected={handleFileSelected}
                onReset={handleReset}
                previewUrl={previewUrl}
                fileName={selectedFile?.name ?? null}
              />
            </div>
            {error && <p className="mt-4 rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p>}
          </div>

          {prediction && (
            <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
              <h2 className="text-xl font-semibold text-white">Prediction Result</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                <div className="rounded-3xl bg-slate-950 p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Disease</p>
                  <p className="mt-3 text-xl font-semibold text-emerald-300">{prediction.predicted_label}</p>
                </div>
                <div className="rounded-3xl bg-slate-950 p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Confidence</p>
                  <p className="mt-3 text-xl font-semibold text-sky-300">{(prediction.confidence * 100).toFixed(1)}%</p>
                </div>
                <div className="rounded-3xl bg-slate-950 p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Image</p>
                  <p className="mt-3 text-sm text-slate-300">{prediction.image_name}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-950 p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recommended treatment</h3>
                  <p className="mt-3 text-slate-200">{prediction.treatment}</p>
                </div>
                <div className="rounded-3xl bg-slate-950 p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Prevention tips</h3>
                  <p className="mt-3 text-slate-200">{prediction.prevention}</p>
                </div>
              </div>
            </div>
          )}

          <HistoryTable history={history} />
        </section>

        <section className="space-y-6">
          <Dashboard stats={stats} status={modelStatus} />
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
            <h2 className="text-xl font-semibold text-white">API Key Management</h2>
            <p className="mt-3 text-slate-400">
              Your API key is stored locally in the browser. Use the button above to update or replace it anytime.
            </p>
            <div className="mt-5 rounded-3xl bg-slate-950 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Current API key</p>
              <p className="mt-3 break-words text-slate-200">{apiKey ? `${apiKey.slice(0, 8)}...` : 'Not set'}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
