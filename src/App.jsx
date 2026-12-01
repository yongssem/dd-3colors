import { useState, useEffect, useRef, useCallback } from 'react';
import TrafficLights from './components/TrafficLights.jsx';
import Footer from './components/Footer.jsx';
import { playStateSound } from './lib/sounds.js';

const STATES = [
  { key: 'green',  label: '조용한 활동 중', className: 'state-green' },
  { key: 'yellow', label: '작은 소리로',    className: 'state-yellow' },
  { key: 'red',    label: '정숙하세요',     className: 'state-red' },
];

function formatElapsed(ms) {
  const total = Math.floor(ms / 1000);
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function App() {
  const [index, setIndex] = useState(0);
  const [blinkKey, setBlinkKey] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef(Date.now());

  const current = STATES[index];

  const goTo = useCallback((nextIndex) => {
    setIndex(nextIndex);
    setBlinkKey((k) => k + 1);
    startedAt.current = Date.now();
    setElapsed(0);
    playStateSound(STATES[nextIndex].key);
  }, []);

  const next = useCallback(() => goTo((index + 1) % STATES.length), [index, goTo]);
  const prev = useCallback(() => goTo((index - 1 + STATES.length) % STATES.length), [index, goTo]);

  useEffect(() => {
    const id = setInterval(() => setElapsed(Date.now() - startedAt.current), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof Element && e.target.closest('summary, a[href]')) return;
      if (e.key === '1') goTo(0);
      else if (e.key === '2') goTo(1);
      else if (e.key === '3') goTo(2);
      else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'f' || e.key === 'F') {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, goTo]);

  return (
    <div
      className={`app-root ${current.className}`}
      onClick={next}
      onContextMenu={(e) => { e.preventDefault(); prev(); }}
      role="button"
      tabIndex={0}
    >
      <div className="crt-overlay" />

      <div className="top-bar">
        <div className="timer-chip">⏱ {formatElapsed(elapsed)}</div>
        <div className="hint">클릭=다음 · 우클릭=이전 · 1·2·3 직접 · F 전체화면</div>
      </div>

      <TrafficLights activeIndex={index} onPick={goTo} />

      <h1 key={blinkKey} className="state-message alert-blink">
        {current.label}
      </h1>

      <Footer />
    </div>
  );
}
