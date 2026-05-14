const LIGHTS = [
  { key: 'green',  color: '#22C55E', icon: '🌱' },
  { key: 'yellow', color: '#FBBF24', icon: '✋' },
  { key: 'red',    color: '#EF4444', icon: '🤫' },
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
              aria-label={light.key}
            >
              <span className="pixel-light-icon">{isActive ? light.icon : ''}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
