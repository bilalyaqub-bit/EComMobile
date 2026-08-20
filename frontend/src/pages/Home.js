import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCollections } from '../lib/db';
import { loadHistory, computeStats } from '../lib/storage';
import { formatDuration } from '../lib/format';

export default function Home() {
  const [collections, setCollections] = useState([]);
  const [stats, setStats] = useState(computeStats([]));

  useEffect(() => {
    listCollections().then(setCollections).catch(() => setCollections([]));
    setStats(computeStats(loadHistory()));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <section className="rounded-2xl border border-ink-800 bg-gradient-to-br from-ink-800 to-ink-900 p-8">
        <p className="font-display text-sm uppercase tracking-widest text-ember-400">Warm up your eye and hand</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
          Timed reference-drawing sessions, like a workout for your art skills.
        </h1>
        <p className="mt-3 max-w-2xl text-ink-400">
          Pick a set of reference images, choose a per-image duration, and DrawGym runs the clock while
          you draw - just like ArtWorkout-style gesture practice, fully in your browser.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/setup"
            className="rounded-xl bg-ember-500 px-5 py-3 font-display font-semibold text-white shadow-lg shadow-ember-500/20 transition hover:bg-ember-600"
          >
            Start a session
          </Link>
          <Link
            to="/library"
            className="rounded-xl border border-ink-600 px-5 py-3 font-display font-semibold text-ink-200 transition hover:border-ink-400"
          >
            Manage image sets
          </Link>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Day streak" value={stats.streak} />
        <Stat label="Sessions" value={stats.totalSessions} />
        <Stat label="Images drawn" value={stats.totalImages} />
        <Stat label="Time practiced" value={formatDuration(stats.totalSeconds)} />
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-white">Your image sets</h2>
          <Link to="/library" className="text-sm font-medium text-ember-400 hover:text-ember-500">
            View all
          </Link>
        </div>
        {collections.length === 0 ? (
          <p className="mt-3 text-ink-400">
            No imported sets yet. Try the built-in starter pack from the setup screen, or import your own
            reference photos in the Library.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {collections.slice(0, 8).map((c) => (
              <div key={c.id} className="rounded-xl border border-ink-800 bg-ink-900 p-4">
                <p className="truncate font-medium text-ink-200">{c.name}</p>
                <p className="text-sm text-ink-400">{c.imageCount} images</p>
              </div>
            ))}
          </div>
        )}
      </section>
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
