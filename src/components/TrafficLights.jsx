const LIGHTS = [
  { key: 'green',  color: '#22C55E' },
  { key: 'yellow', color: '#FBBF24' },
  { key: 'red',    color: '#EF4444' },
];

export default function TrafficLights({ activeIndex }) {
  return (
    <div className="pixel-lights">
      {LIGHTS.map((light, i) => {
        const isActive = i === activeIndex;
        return (
          <div
            key={light.key}
            className={`pixel-light ${isActive ? 'active' : ''}`}
            style={isActive ? { background: light.color, color: light.color } : undefined}
          />
        );
      })}
    </div>
  );
}
