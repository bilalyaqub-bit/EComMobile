import { useCallback, useEffect, useRef, useState } from 'react';

// Countdown timer driven by requestAnimationFrame against wall-clock time,
// so it stays accurate even if the tab is briefly backgrounded/throttled.
export default function useTimer({ durationSec, onComplete, running }) {
  const [remaining, setRemaining] = useState(durationSec);
  const endAtRef = useRef(null);
  const rafRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const reset = useCallback((next = durationSec) => {
    setRemaining(next);
    endAtRef.current = running ? Date.now() + next * 1000 : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationSec]);

  useEffect(() => {
    reset(durationSec);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationSec]);

  useEffect(() => {
    if (!running) {
      endAtRef.current = null;
      return undefined;
    }
    if (endAtRef.current === null) {
      endAtRef.current = Date.now() + remaining * 1000;
    }

    const tick = () => {
      const msLeft = endAtRef.current - Date.now();
      const secLeft = msLeft / 1000;
      if (secLeft <= 0) {
        setRemaining(0);
        onCompleteRef.current?.();
        return;
      }
      setRemaining(secLeft);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  return { remaining, progress: 1 - remaining / durationSec, reset };
}
