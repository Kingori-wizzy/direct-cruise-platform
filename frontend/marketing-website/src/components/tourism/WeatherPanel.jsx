/**
 * Future-ready weather panel — binds to destination.map for live APIs later.
 */
export default function WeatherPanel({ weather, map, destinationName }) {
  if (!weather && !map) return null;

  return (
    <div className="nq-glass-panel" style={{ marginTop: '1.5rem', borderLeft: '4px solid var(--nq-gold)' }}>
      <p className="section__eyebrow">Weather</p>
      <h3 style={{ marginBottom: '0.5rem' }}>{destinationName ? `${destinationName} climate` : 'Climate notes'}</h3>
      {weather?.note ? <p>{weather.note}</p> : null}
      {weather?.seasons ? (
        <div className="grid-2" style={{ marginTop: '1rem' }}>
          <div>
            <strong>Dry season</strong>
            <p style={{ margin: '0.35rem 0 0' }}>{weather.seasons.dry}</p>
          </div>
          <div>
            <strong>Green season</strong>
            <p style={{ margin: '0.35rem 0 0' }}>{weather.seasons.green}</p>
          </div>
        </div>
      ) : null}
      {map ? (
        <p style={{ fontSize: '0.85rem', color: 'var(--nq-muted)', marginTop: '0.85rem' }}>
          Forecast coordinates ready: {Number(map.lat).toFixed(4)}, {Number(map.lng).toFixed(4)}
          {weather?.status ? ` · ${weather.status}` : ''}
        </p>
      ) : null}
    </div>
  );
}
