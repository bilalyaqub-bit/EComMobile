import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { formatDuration } from '../lib/format';

export default function Summary() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const entry = state?.entry;

  if (!entry) {
    navigate('/', { replace: true });
    return null;
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ember-500 text-3xl text-white">
        ✓
      </span>
      <h1 className="mt-6 font-display text-3xl font-semibold text-white">Nice work!</h1>
      <p className="mt-2 text-ink-400">You completed a session on {entry.collectionName}.</p>

      <div className="mt-8 grid w-full grid-cols-2 gap-4">
        <div className="rounded-xl border border-ink-800 bg-ink-900 p-5">
          <p className="font-display text-2xl font-semibold text-white">{entry.imagesCompleted}</p>
          <p className="text-xs uppercase tracking-wide text-ink-400">Images drawn</p>
        </div>
        <div className="rounded-xl border border-ink-800 bg-ink-900 p-5">
          <p className="font-display text-2xl font-semibold text-white">{formatDuration(entry.durationSec)}</p>
          <p className="text-xs uppercase tracking-wide text-ink-400">Time practiced</p>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <Link to="/setup" className="rounded-xl bg-ember-500 px-5 py-3 font-display font-semibold text-white hover:bg-ember-600">
          Draw again
        </Link>
        <Link to="/" className="rounded-xl border border-ink-600 px-5 py-3 font-display font-semibold text-ink-200 hover:border-ink-400">
          Back home
        </Link>
      </div>
    </div>
  );
}
