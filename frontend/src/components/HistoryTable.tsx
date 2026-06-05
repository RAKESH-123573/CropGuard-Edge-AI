import { Prediction } from '../types';

interface HistoryTableProps {
  history: Prediction[];
}

export default function HistoryTable({ history }: HistoryTableProps) {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold text-white">Prediction History</h2>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
          {history.length} records
        </span>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-max text-left text-sm text-slate-300">
          <thead>
            <tr className="border-b border-slate-700 text-slate-500">
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Disease</th>
              <th className="px-4 py-3">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-950/70">
                <td className="px-4 py-3 text-slate-400">{new Date(item.timestamp).toLocaleString()}</td>
                <td className="px-4 py-3">{item.image_name}</td>
                <td className="px-4 py-3 font-semibold text-white">{item.predicted_label}</td>
                <td className="px-4 py-3 text-emerald-400">{(item.confidence * 100).toFixed(1)}%</td>
              </tr>
            ))}
            {!history.length && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-500">
                  No predictions have been recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
