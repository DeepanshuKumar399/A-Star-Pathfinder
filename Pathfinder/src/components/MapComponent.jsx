import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function RecenterAndFit({ startPoint, endPoint, path }) {
  const map = useMap();
  useEffect(() => {
    if (path && path.length > 0) {
      map.fitBounds(path.map(p => [p.lat, p.lng]));
    } else if (startPoint && endPoint) {
      map.fitBounds([[startPoint.lat, startPoint.lng], [endPoint.lat, endPoint.lng]]);
    } else if (startPoint) {
      map.setView([startPoint.lat, startPoint.lng], 13);
    }
  }, [startPoint, endPoint, path]);
  return null;
}

const MapComponent = ({ startPoint, endPoint }) => {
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
        setPath(data.routes[0].geometry.coordinates.map(c => ({ lat: c[1], lng: c[0] })));
      } catch (e) {
        setError(e.message);
      }
    };
    fetchRoute();
  }, [startPoint, endPoint]);

  return (
    <div>
      <MapContainer center={[20, 77]} zoom={5} style={{ height: '500px', width: '100%' }}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
          maxZoom={19}
          crossOrigin="anonymous"
        />
        <RecenterAndFit startPoint={startPoint} endPoint={endPoint} path={path} />
        {startPoint && <Marker position={[startPoint.lat, startPoint.lng]}><Popup>Start</Popup></Marker>}
        {endPoint && <Marker position={[endPoint.lat, endPoint.lng]}><Popup>End</Popup></Marker>}
        {path.length > 0 && <Polyline positions={path} color="blue" weight={4} />}
      </MapContainer>
      {error && <div style={{ color: 'red', marginTop: 8 }}>Error: {error}</div>}
    </div>
  );
};

export default MapComponent;
