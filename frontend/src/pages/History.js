import React, { useEffect, useState } from 'react';
import { loadHistory, computeStats } from '../lib/storage';
import { formatDuration } from '../lib/format';

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const stats = computeStats(history);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-2xl font-semibold text-white">History &amp; stats</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Day streak" value={stats.streak} />
        <Stat label="Sessions" value={stats.totalSessions} />
        <Stat label="Images drawn" value={stats.totalImages} />
        <Stat label="Time practiced" value={formatDuration(stats.totalSeconds)} />
      </div>

      <div className="mt-8 space-y-2">
        {history.length === 0 && <p className="text-ink-400">No sessions yet. Go start one!</p>}
        {history.map((h) => (
          <div
            key={h.id}
            className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-4 py-3"
          >
            <div>
              <p className="font-medium text-ink-200">{h.collectionName}</p>
              <p className="text-sm text-ink-400">{new Date(h.finishedAt).toLocaleString()}</p>
            </div>
            <div className="text-right text-sm text-ink-300">
              <p>{h.imagesCompleted} images</p>
              <p className="text-ink-400">{formatDuration(h.durationSec)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-ink-800 bg-ink-900 p-4 text-center">
      <p className="font-display text-2xl font-semibold text-white">{value}</p>
      <p className="text-xs uppercase tracking-wide text-ink-400">{label}</p>
    </div>
  );
}
