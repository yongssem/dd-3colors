let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function beep({ freq, duration, startTime = 0, type = 'square', volume = 0.18 }) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.setValueAtTime(volume, now + Math.max(duration - 0.03, 0.01));
  gain.gain.linearRampToValueAtTime(0, now + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playAlertSound() {
  // 긴급 경고음 - 삐용삐용 사이렌 (4회)
  beep({ freq: 900, duration: 0.15, startTime: 0,    volume: 0.25 });
  beep({ freq: 600, duration: 0.15, startTime: 0.15, volume: 0.25 });
  beep({ freq: 900, duration: 0.15, startTime: 0.30, volume: 0.25 });
  beep({ freq: 600, duration: 0.15, startTime: 0.45, volume: 0.25 });
  beep({ freq: 900, duration: 0.15, startTime: 0.60, volume: 0.25 });
  beep({ freq: 600, duration: 0.15, startTime: 0.75, volume: 0.25 });
  beep({ freq: 900, duration: 0.15, startTime: 0.90, volume: 0.25 });
  beep({ freq: 600, duration: 0.15, startTime: 1.05, volume: 0.25 });
}

export function playStateSound(key) {
  switch (key) {
    case 'green':
      // 평화로운 상승 아르페지오 (도-미-솔)
      beep({ freq: 523, duration: 0.10, startTime: 0 });
      beep({ freq: 659, duration: 0.10, startTime: 0.10 });
      beep({ freq: 784, duration: 0.16, startTime: 0.20 });
      break;
    case 'yellow':
      // 경고 2단 삐
      beep({ freq: 660, duration: 0.12, startTime: 0 });
      beep({ freq: 660, duration: 0.12, startTime: 0.18 });
      break;
    case 'red':
      // 삐용삐용 사이렌 (2회)
      beep({ freq: 880, duration: 0.13, startTime: 0 });
      beep({ freq: 620, duration: 0.13, startTime: 0.13 });
      beep({ freq: 880, duration: 0.13, startTime: 0.28 });
      beep({ freq: 620, duration: 0.13, startTime: 0.41 });
      break;
    default:
      break;
  }
}
