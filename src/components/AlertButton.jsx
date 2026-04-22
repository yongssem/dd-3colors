import { playAlertSound } from '../lib/sounds.js';

export default function AlertButton() {
  const handleClick = (e) => {
    e.stopPropagation();
    playAlertSound();
  };

  return (
    <button
      type="button"
      className="pixel-btn alert-btn"
      onClick={handleClick}
    >
      경고음
    </button>
  );
}
