import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listCollections, listImages } from '../lib/db';
import { buildDemoPack } from '../lib/demoPack';
import { loadSettings, saveSettings } from '../lib/storage';
import { DURATION_PRESETS, COUNT_PRESETS } from '../lib/format';

const DEMO = buildDemoPack();

export default function Setup() {
  const navigate = useNavigate();
  const [collections, setCollections] = useState([]);
  const [settings, setSettings] = useState(loadSettings());
  const [collectionId, setCollectionId] = useState('demo-pack');
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listCollections().then(setCollections).catch(() => setCollections([]));
  }, []);

  const update = (patch) => setSettings((s) => ({ ...s, ...patch }));

  const handleStart = async () => {
    setError('');
    setStarting(true);
    try {
      let images;
      let collectionName;
      if (collectionId === 'demo-pack') {
        images = DEMO.images;
        collectionName = DEMO.name;
      } else {
        const stored = await listImages(collectionId);
        if (stored.length === 0) {
          setError('That image set has no images. Pick another set.');
          setStarting(false);
          return;
        }
        images = stored.map((img) => ({ id: img.id, src: URL.createObjectURL(img.blob) }));
        const meta = collections.find((c) => c.id === collectionId);
        collectionName = meta?.name || 'Image set';
      }

      saveSettings(settings);
      navigate('/session', { state: { images, settings, collectionName } });
    } catch (e) {
      setError('Could not start the session. Please try again.');
      setStarting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="font-display text-2xl font-semibold text-white">Set up your session</h1>
      <p className="mt-1 text-ink-400">Choose an image set and how you want the clock to run.</p>

      <div className="mt-8 space-y-8">
        <Field label="Image set">
          <select
            value={collectionId}
            onChange={(e) => setCollectionId(e.target.value)}
            className="w-full rounded-lg border border-ink-700 bg-ink-900 px-3 py-2 text-ink-200 focus:border-ember-500 focus:outline-none"
          >
            <option value="demo-pack">{DEMO.name} (built-in)</option>
            {collections.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.imageCount} images)
              </option>
            ))}
          </select>
        </Field>

        <Field label="Seconds per image">
          <PresetRow
            options={DURATION_PRESETS}
            value={settings.durationSec}
            onChange={(value) => update({ durationSec: value })}
            getLabel={(o) => o.label}
            getValue={(o) => o.value}
          />
        </Field>

        <Field label="Number of images">
          <PresetRow
            options={COUNT_PRESETS}
            value={settings.imageCount}
            onChange={(value) => update({ imageCount: value })}
            getLabel={(o) => o}
            getValue={(o) => o}
          />
        </Field>

        <Field label="Options">
          <div className="grid grid-cols-2 gap-3">
            <Toggle label="Shuffle order" checked={settings.shuffle} onChange={(v) => update({ shuffle: v })} />
            <Toggle label="Loop set" checked={settings.loop} onChange={(v) => update({ loop: v })} />
            <Toggle label="Grayscale" checked={settings.grayscale} onChange={(v) => update({ grayscale: v })} />
            <Toggle label="Mirror image" checked={settings.mirror} onChange={(v) => update({ mirror: v })} />
          </div>
        </Field>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          onClick={handleStart}
          disabled={starting}
          className="w-full rounded-xl bg-ember-500 py-3 font-display font-semibold text-white transition hover:bg-ember-600 disabled:opacity-60"
        >
          {starting ? 'Loading images...' : 'Start session'}
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium uppercase tracking-wide text-ink-400">{label}</p>
      {children}
    </div>
  );
}

function PresetRow({ options, value, onChange, getLabel, getValue }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const v = getValue(o);
        const active = v === value;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-ember-500 text-white'
                : 'border border-ink-700 text-ink-300 hover:border-ink-400'
            }`}
          >
            {getLabel(o)}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between rounded-lg border border-ink-700 px-3 py-2">
      <span className="text-sm text-ink-200">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-ember-500"
      />
    </label>
  );
}
