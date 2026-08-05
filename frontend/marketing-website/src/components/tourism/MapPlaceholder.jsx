import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import './MapPlaceholder.css';

/**
 * Tourism map — Mapbox/Google-ready architecture.
 * Uses static Mapbox preview when VITE_MAPBOX_TOKEN is set; otherwise cinematic placeholder.
 */
export default function MapPlaceholder({
  map,
  title = 'Location',
  points = [],
  providerHint,
}) {
  const token = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_MAPBOX_TOKEN : '';
  const provider = map?.provider || 'mapbox';
  const zoom = map?.zoom || 8;

  const staticMapUrl = useMemo(() => {
    if (!map || !token || provider !== 'mapbox') return null;
    const pin = `pin-s+B4853C(${map.lng},${map.lat})`;
    return `https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/static/${pin}/${map.lng},${map.lat},${zoom},0/800x420@2x?access_token=${token}`;
  }, [token, provider, map, zoom]);

  if (!map) return null;

  const nearby = points.filter(Boolean).slice(0, 8);
  const hint =
    providerHint ||
    (token
      ? 'Interactive map preview'
      : 'Approximate location · request a quote for precise transfer and lodge routing');

  return (
    <aside className="nq-map" aria-label={title}>
      <div
        className="nq-map__canvas"
        style={
          staticMapUrl
            ? {
                backgroundImage: `url(${staticMapUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : {
                backgroundImage:
                  'radial-gradient(circle at 30% 40%, rgba(180,133,60,0.25), transparent 45%), linear-gradient(160deg, #0a1c36, #021126)',
              }
        }
      >
        {!staticMapUrl ? (
          <div
            className="nq-map__pin"
            style={{ left: '52%', top: '48%' }}
            aria-hidden="true"
          />
        ) : null}
        <p className="nq-map__coords">
          {Number(map.lat).toFixed(4)}°, {Number(map.lng).toFixed(4)}° · z{zoom}
        </p>
        <p className="nq-map__provider">{hint}</p>
      </div>
      <div className="nq-map__meta">
        <p className="section__eyebrow">Map</p>
        <h3>{map.label || title}</h3>
        {nearby.length > 0 ? (
          <ul>
            {nearby.map((p) => (
              <li key={p.id || p.name}>
                {p.path ? (
                  <Link to={p.path}>{p.name || p.label}</Link>
                ) : (
                  p.name || p.label
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="nq-map__hint">
            Nearby parks, lodges and airports appear here when linked from this destination.
          </p>
        )}
      </div>
    </aside>
  );
}
