import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ImageStage from '../components/ImageStage';
import TimerRing from '../components/TimerRing';
import useTimer from '../hooks/useTimer';
import { addHistoryEntry } from '../lib/storage';
import { shuffleArray } from '../lib/format';

function buildSequence(images, settings) {
  const { imageCount, shuffle, loop } = settings;
  const pool = shuffle ? shuffleArray(images) : images;

  if (pool.length >= imageCount) return pool.slice(0, imageCount);
  if (!loop) return pool;

  const sequence = [];
  while (sequence.length < imageCount) {
    const batch = shuffle ? shuffleArray(images) : images;
    sequence.push(...batch);
  }
  return sequence.slice(0, imageCount);
}

export default function Session() {
  const location = useLocation();
  const navigate = useNavigate();
  const { images, settings, collectionName } = location.state || {};

  const sequence = useMemo(() => (images ? buildSequence(images, settings) : []), [images, settings]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsedRef = useRef(0);
  const lastResumeRef = useRef(Date.now());
  const finishedRef = useRef(false);

  const getElapsedSec = useCallback(() => {
    const running = paused ? 0 : Date.now() - lastResumeRef.current;
    return (elapsedRef.current + running) / 1000;
  }, [paused]);

  const finishSession = useCallback(
    (imagesCompleted) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const entry = {
        id: `${Date.now()}`,
        collectionName,
        imagesCompleted,
        durationSec: Math.round(getElapsedSec()),
        finishedAt: Date.now()
      };
      addHistoryEntry(entry);
      navigate('/summary', { replace: true, state: { entry } });
    },
    [collectionName, getElapsedSec, navigate]
  );

  const goNext = useCallback(() => {
    setIndex((i) => {
      const next = i + 1;
      if (next >= sequence.length) {
        finishSession(sequence.length);
        return i;
      }
      return next;
    });
  }, [sequence.length, finishSession]);

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const { remaining, progress, reset } = useTimer({
    durationSec: settings?.durationSec || 60,
    running: !paused,
    onComplete: goNext
  });

  useEffect(() => {
    reset(settings?.durationSec || 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const togglePause = useCallback(() => {
    setPaused((p) => {
      if (p) {
        lastResumeRef.current = Date.now();
      } else {
        elapsedRef.current += Date.now() - lastResumeRef.current;
      }
      return !p;
    });
  }, []);

  const exitSession = useCallback(() => {
    finishSession(index);
  }, [finishSession, index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        togglePause();
      } else if (e.code === 'ArrowRight') {
        goNext();
      } else if (e.code === 'ArrowLeft') {
        goPrev();
      } else if (e.code === 'Escape') {
        exitSession();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePause, goNext, goPrev, exitSession]);

  if (!images || sequence.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-ink-300">No session data found.</p>
        <button
          onClick={() => navigate('/setup')}
          className="mt-4 rounded-lg bg-ember-500 px-4 py-2 font-medium text-white"
        >
          Back to setup
        </button>
      </div>
    );
  }

  const current = sequence[index];

  return (
    <div className="flex h-[calc(100vh-57px)] flex-col bg-black">
      <div className="flex items-center justify-between border-b border-ink-800 bg-ink-950 px-4 py-2 text-sm text-ink-400">
        <span>{collectionName}</span>
        <span>
          Image {index + 1} / {sequence.length}
        </span>
      </div>

      <div className="min-h-0 flex-1">
        <ImageStage src={current.src} grayscale={settings.grayscale} mirror={settings.mirror} dim={paused} />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-ink-800 bg-ink-950 px-4 py-3">
        <div className="flex gap-2">
          <IconButton onClick={goPrev} label="Previous (←)">
            ⏮
          </IconButton>
          <IconButton onClick={togglePause} label={paused ? 'Resume (Space)' : 'Pause (Space)'}>
            {paused ? '▶' : '⏸'}
          </IconButton>
          <IconButton onClick={goNext} label="Skip (→)">
            ⏭
          </IconButton>
        </div>

        <TimerRing remaining={remaining} progress={progress} paused={paused} size={72} />

        <IconButton onClick={exitSession} label="End session (Esc)">
          ✕
        </IconButton>
      </div>

      <div className="h-1 w-full bg-ink-900">
        <div
          className="h-full bg-ember-500 transition-all"
          style={{ width: `${((index + progress) / sequence.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

function IconButton({ onClick, label, children }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-700 text-lg text-ink-200 transition hover:border-ember-500 hover:text-ember-400"
    >
      {children}
    </button>
  );
}
