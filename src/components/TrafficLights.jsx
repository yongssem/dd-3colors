const LIGHTS = [
  { key: 'green',  color: '#22C55E' },
  { key: 'yellow', color: '#FBBF24' },
  { key: 'red',    color: '#EF4444' },
];

export default function TrafficLights({ activeIndex, onSelect }) {
  return (
    <div className="pixel-lights">
      {LIGHTS.map((light, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={light.key}
            type="button"
            className={`pixel-light ${isActive ? 'active' : ''}`}
            style={{
              background: light.color,
              color: light.color,
            }}
            aria-label={light.key}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(i);
            }}
          />
        );
      })}
    </div>
  );
}
