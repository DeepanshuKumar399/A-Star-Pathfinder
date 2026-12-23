import React, { useState } from 'react';
import PathfindingVisualizer from './components/PathfindingVisualizer';

const tabs = ['Map', 'How It Works', 'About'];

function HowItWorks() {
  return (
    <div className="info-page">
      <div className="info-grid">
        {[
          { step: '01', title: 'Enter Locations', desc: 'Type any two cities or addresses worldwide in the input fields.' },
          { step: '02', title: 'Geocoding', desc: 'Nominatim API converts your text into precise lat/lng coordinates.' },
          { step: '03', title: 'A* Algorithm', desc: 'Our custom A* implementation finds the optimal path on a grid.' },
          { step: '04', title: 'OSRM Routing', desc: 'Real driving routes are fetched via the open-source OSRM engine.' },
        ].map(({ step, title, desc }) => (
          <div className="info-card" key={step}>
            <span className="info-step">{step}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="info-page">
      <div className="about-card">
        <h2>A* Pathfinder</h2>
        <p>A web app that visualizes real-world driving routes using the A* pathfinding algorithm, built with React, Leaflet, and OpenStreetMap data.</p>
        <div className="tech-grid">
          {[
            { name: 'React 18', color: '#61dafb' },
            { name: 'Vite', color: '#646cff' },
            { name: 'Leaflet', color: '#3fb53f' },
            { name: 'OSRM', color: '#f97316' },
            { name: 'Nominatim', color: '#0ea5e9' },
            { name: 'A* Algorithm', color: '#a855f7' },
          ].map(({ name, color }) => (
            <span className="tech-badge" key={name} style={{ '--badge-color': color }}>{name}</span>
          ))}
        </div>
        <div className="about-links">
          <a href="https://project-osrm.org" target="_blank" rel="noreferrer">OSRM →</a>
          <a href="https://nominatim.org" target="_blank" rel="noreferrer">Nominatim →</a>
          <a href="https://leafletjs.com" target="_blank" rel="noreferrer">Leaflet →</a>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('Map');

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-top">
          <div className="logo">
            <div className="logo-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 9m0 8V9m0 0L9 7" />
              </svg>
            </div>
            <span>A* Pathfinder</span>
          </div>
          <nav className="tab-nav">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
        {activeTab === 'Map' && (
          <div className="header-hero">
            <div className="badge">
              <span className="badge-dot" />
              A* Algorithm · OpenStreetMap
            </div>
            <h1>Real-World Route Finder</h1>
            <p>Powered by OSRM routing engine &amp; Nominatim geocoding</p>
          </div>
        )}
      </header>

      <main className="app-main">
        {activeTab === 'Map' && <PathfindingVisualizer />}
        {activeTab === 'How It Works' && <HowItWorks />}
        {activeTab === 'About' && <About />}
      </main>

      <footer className="app-footer">
        <span>© 2024 A* Pathfinder</span>
        <span className="footer-sep">·</span>
        <a href="https://project-osrm.org" target="_blank" rel="noreferrer">OSRM</a>
        <span className="footer-sep">·</span>
        <a href="https://nominatim.org" target="_blank" rel="noreferrer">Nominatim</a>
        <span className="footer-sep">·</span>
        <a href="https://leafletjs.com" target="_blank" rel="noreferrer">Leaflet</a>
      </footer>
    </div>
  );
}

export default App;
