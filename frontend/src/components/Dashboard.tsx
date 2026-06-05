import { ModelStatus, Stats } from '../types';

interface DashboardProps {
  stats: Stats | null;
  status: ModelStatus | null;
}

export default function Dashboard({ stats, status }: DashboardProps) {
  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl shadow-slate-900/20">
      <h2 className="text-xl font-semibold text-white">Dashboard</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Predictions</p>
          <p className="mt-2 text-3xl font-semibold text-emerald-400">{stats?.total_predictions ?? 0}</p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Confidence</p>
          <p className="mt-2 text-3xl font-semibold text-sky-400">
            {stats ? `${(stats.average_confidence * 100).toFixed(1)}%` : '0%'}
          </p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Model</p>
          <p className="mt-2 text-3xl font-semibold text-slate-100">
            {status?.available ? 'Ready' : 'Offline'}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Device / Edge</p>
          <p className="mt-2 text-slate-100">Local inference, no cloud required.</p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Labels</p>
          <p className="mt-2 text-slate-100">{status?.labels_path ?? 'Unknown'}</p>
        </div>
      </div>
      <div className="mt-6 rounded-3xl bg-slate-950 p-5">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Top diseases</p>
        <div className="mt-3 space-y-2">
          {stats?.top_labels.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3">
              <span>{item.label}</span>
              <span className="font-semibold text-emerald-400">{item.count}</span>
            </div>
          ))}
          {!stats?.top_labels.length && <p className="text-sm text-slate-500">No predictions yet.</p>}
        </div>
      </div>
    </section>
  );
}
