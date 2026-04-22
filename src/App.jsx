import { useState } from 'react';
import TrafficLights from './components/TrafficLights.jsx';
import Footer from './components/Footer.jsx';
import AlertButton from './components/AlertButton.jsx';
import Notepad from './components/Notepad.jsx';
import { playStateSound } from './lib/sounds.js';

const STATES = [
  { key: 'green',  label: '조용한 활동 중', className: 'state-green' },
  { key: 'yellow', label: '작은 소리로',    className: 'state-yellow' },
  { key: 'red',    label: '정숙하세요',     className: 'state-red' },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [blinkKey, setBlinkKey] = useState(0);

  const current = STATES[index];

  const goTo = (next) => {
    setIndex(next);
    setBlinkKey((k) => k + 1);
    playStateSound(STATES[next].key);
  };

  const handleClick = () => {
    goTo((index + 1) % STATES.length);
  };

  return (
    <div
      className={`app-root ${current.className}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
    >
      <TrafficLights activeIndex={index} onSelect={goTo} />

      <h1 key={blinkKey} className="state-message alert-blink">
        {current.label}
      </h1>

      <div className="side-panel side-left">
        <AlertButton />
      </div>

      <div className="side-panel side-right">
        <Notepad />
      </div>

      <Footer />
    </div>
  );
}
