import React, { useEffect, useRef, useState } from 'react';
import { listCollections, createCollection, deleteCollection } from '../lib/db';

export default function Library() {
  const [collections, setCollections] = useState([]);
  const [name, setName] = useState('');
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef(null);

  const refresh = () => listCollections().then(setCollections).catch(() => setCollections([]));

  useEffect(() => {
    refresh();
  }, []);

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    setFiles(picked);
    if (!name && picked.length) {
      setName(`Set ${new Date().toLocaleDateString()}`);
    }
  };

  const handleCreate = async () => {
    if (files.length === 0) return;
    setBusy(true);
    try {
      await createCollection({ name: name || 'Untitled set', files });
      setFiles([]);
      setName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      refresh();
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    await deleteCollection(id);
    refresh();
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-2xl font-semibold text-white">Image library</h1>
      <p className="mt-1 text-ink-400">
        Import your own reference photos and organize them into sets. Images are stored locally in your
        browser - nothing is uploaded anywhere.
      </p>

      <div className="mt-8 rounded-xl border border-ink-800 bg-ink-900 p-5">
        <p className="mb-3 text-sm font-medium uppercase tracking-wide text-ink-400">Import new set</p>
        <input
          type="text"
          placeholder="Set name (e.g. Portrait references)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-3 w-full rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-ink-200 focus:border-ember-500 focus:outline-none"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          className="mb-3 block w-full text-sm text-ink-300 file:mr-3 file:rounded-lg file:border-0 file:bg-ink-700 file:px-3 file:py-2 file:text-ink-200 hover:file:bg-ink-600"
        />
        <button
          onClick={handleCreate}
          disabled={busy || files.length === 0}
          className="rounded-lg bg-ember-500 px-4 py-2 font-medium text-white transition hover:bg-ember-600 disabled:opacity-50"
        >
          {busy ? 'Saving...' : `Save set${files.length ? ` (${files.length} images)` : ''}`}
        </button>
      </div>

      <div className="mt-8 space-y-3">
        {collections.length === 0 && <p className="text-ink-400">No imported sets yet.</p>}
        {collections.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between rounded-xl border border-ink-800 bg-ink-900 p-4"
          >
            <div>
              <p className="font-medium text-ink-200">{c.name}</p>
              <p className="text-sm text-ink-400">{c.imageCount} images</p>
            </div>
            <button
              onClick={() => handleDelete(c.id)}
              className="rounded-lg border border-ink-700 px-3 py-1.5 text-sm text-ink-300 transition hover:border-red-500 hover:text-red-400"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
