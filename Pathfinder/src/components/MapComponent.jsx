import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const startIcon = new L.DivIcon({
  className: '',
  html: `<div style="width:14px;height:14px;background:#16a34a;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 3px #16a34a55;"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const endIcon = new L.DivIcon({
  className: '',
  html: `<div style="width:14px;height:14px;background:#f87171;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 3px #f8717155;"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

function RecenterAndFit({ startPoint, endPoint, path }) {
  const map = useMap();
  useEffect(() => {
    if (path && path.length > 0) {
      map.fitBounds(path.map(p => [p.lat, p.lng]), { padding: [40, 40] });
    } else if (startPoint && endPoint) {
      map.fitBounds([[startPoint.lat, startPoint.lng], [endPoint.lat, endPoint.lng]], { padding: [60, 60] });
    } else if (startPoint) {
      map.setView([startPoint.lat, startPoint.lng], 13);
    }
  }, [startPoint, endPoint, path]);
  return null;
}

function formatDistance(meters) {
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${Math.round(meters)} m`;
}

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

const MapComponent = ({ startPoint, endPoint, onRouteInfo }) => {
  const [path, setPath] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!startPoint || !endPoint) return;
    setError(null);
    setPath([]);
    const fetchRoute = async () => {
      try {
        const res = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${startPoint.lng},${startPoint.lat};${endPoint.lng},${endPoint.lat}?overview=full&geometries=geojson`
        );
        if (!res.ok) throw new Error('No route found');
        const data = await res.json();
        if (!data.routes || data.routes.length === 0) throw new Error('No route found');
        const route = data.routes[0];
        setPath(route.geometry.coordinates.map(c => ({ lat: c[1], lng: c[0] })));
        onRouteInfo?.({
          distance: formatDistance(route.distance),
          duration: formatDuration(route.duration),
        });
      } catch (e) {
        setError(e.message);
      }
    };
    fetchRoute();
  }, [startPoint, endPoint]);

  return (
    <>
      <MapContainer center={[20, 77]} zoom={5} style={{ height: '520px', width: '100%' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
          maxZoom={19}
        />
        <RecenterAndFit startPoint={startPoint} endPoint={endPoint} path={path} />
        {startPoint && <Marker position={[startPoint.lat, startPoint.lng]} icon={startIcon}><Popup><b>🟢 Start</b></Popup></Marker>}
        {endPoint && <Marker position={[endPoint.lat, endPoint.lng]} icon={endIcon}><Popup><b>🔴 End</b></Popup></Marker>}
        {path.length > 0 && (
          <Polyline positions={path} color="#f97316" weight={5} opacity={0.9} />
        )}
      </MapContainer>
      {error && (
        <div style={{ padding: '12px 16px', background: 'rgba(248,113,113,0.1)', color: '#f87171', fontSize: '0.85rem' }}>
          ⚠ {error}
        </div>
      )}
    </>
  );
};

export default MapComponent;
