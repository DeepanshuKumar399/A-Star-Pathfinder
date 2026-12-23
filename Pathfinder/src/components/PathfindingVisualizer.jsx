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
  const [routeInfo, setRouteInfo] = useState(null);

  const handleCalculatePath = async () => {
    if (!startLocation || !endLocation) return;
    setLoading(true);
    setError(null);
    setRouteInfo(null);
    try {
      const [startCoords, endCoords] = await Promise.all([
        geocode(startLocation),
        geocode(endLocation),
      ]);
      setStartPoint(startCoords);
      setEndPoint(endCoords);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCalculatePath();
  };

  const handleRouteInfo = (info) => setRouteInfo(info);

  return (
    <>
      <div className="control-panel">
        <div className="input-row">
          <div className="input-group">
            <label>
              <span className="dot dot-start" />
              Start Location
            </label>
            <input
              type="text"
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Delhi, India"
            />
          </div>
          <div className="input-group">
            <label>
              <span className="dot dot-end" />
              End Location
            </label>
            <input
              type="text"
              value={endLocation}
              onChange={(e) => setEndLocation(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Chandigarh, India"
            />
          </div>
        </div>

        <button className="btn-calculate" onClick={handleCalculatePath} disabled={loading || !startLocation || !endLocation}>
          {loading ? (
            <>
              <span className="spinner" />
              Calculating Route…
            </>
          ) : (
            <>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 9m0 8V9m0 0L9 7" />
              </svg>
              Calculate Route
            </>
          )}
        </button>

        {error && (
          <div className="status-bar error">
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        {routeInfo && !error && (
          <div className="route-stats">
            <div className="stat-card">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 9m0 8V9m0 0L9 7" />
              </svg>
              <div>
                <span className="stat-value">{routeInfo.distance}</span>
                <span className="stat-label">Distance</span>
              </div>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <div>
                <span className="stat-value">{routeInfo.duration}</span>
                <span className="stat-label">Est. Duration</span>
              </div>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <div>
                <span className="stat-value" style={{ color: 'var(--success)' }}>Found</span>
                <span className="stat-label">Route Status</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="map-wrapper">
        <MapComponent startPoint={startPoint} endPoint={endPoint} onRouteInfo={handleRouteInfo} />
      </div>
    </>
  );
};

export default PathfindingVisualizer;
