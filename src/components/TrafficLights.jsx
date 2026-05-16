const LIGHTS = [
  { key: 'green',  color: '#22C55E', icon: '🌱', label: 'GO · 조용' },
  { key: 'yellow', color: '#FBBF24', icon: '✋', label: 'SLOW · 작게' },
  { key: 'red',    color: '#EF4444', icon: '🤫', label: 'STOP · 정숙' },
];

export default function TrafficLights({ activeIndex, onPick }) {
  return (
    <div className="pixel-housing">
      <div className="pixel-housing-bolts">
        <span /><span /><span /><span />
      </div>
      <div className="pixel-lights">
        {LIGHTS.map((light, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={light.key}
              type="button"
              className={`pixel-light ${isActive ? 'active' : ''}`}
              style={isActive ? { background: light.color, color: light.color } : undefined}
              onClick={(e) => {
                e.stopPropagation();
                onPick?.(i);
              }}
              aria-label={light.label}
            >
              <span className="pixel-light-icon">{isActive ? light.icon : ''}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
