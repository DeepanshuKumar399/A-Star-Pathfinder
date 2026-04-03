import React, { useState } from 'react';
import MapComponent from './MapComponent';
import { geocode } from '../utils/geocode';

const PathfindingVisualizer = () => {
  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCalculatePath = async () => {
    if (!startLocation || !endLocation) return;
    setLoading(true);
    setError(null);
    try {
      const startCoords = await geocode(startLocation);
      const endCoords = await geocode(endLocation);
      setStartPoint(startCoords);
      setEndPoint(endCoords);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={startLocation}
        onChange={(e) => setStartLocation(e.target.value)}
        placeholder="Start Location"
      />
      <input
        type="text"
        value={endLocation}
        onChange={(e) => setEndLocation(e.target.value)}
        placeholder="End Location"
      />
      <button onClick={handleCalculatePath} disabled={loading}>
        {loading ? 'Calculating...' : 'Calculate Path'}
      </button>
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
      <MapComponent startPoint={startPoint} endPoint={endPoint} />
    </div>
  );
};

export default PathfindingVisualizer;
