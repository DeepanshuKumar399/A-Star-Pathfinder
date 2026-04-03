# A* Pathfinder

A web app that visualizes real-world driving routes between two locations using the A* pathfinding algorithm, built with React, Leaflet, and OpenStreetMap.

## Features

- Enter any two locations (cities, addresses) worldwide
- Geocodes locations using the free Nominatim API
- Fetches real driving routes via OSRM
- Displays the route on an interactive Leaflet map
- Start and end markers with popups
- Map auto-fits to the calculated route

## Tech Stack

- **React 18** + **Vite**
- **Leaflet** + **react-leaflet** — interactive maps
- **Nominatim** (OpenStreetMap) — free geocoding, no API key required
- **OSRM** — open-source routing engine for driving directions
- **A\* Algorithm** — custom implementation for pathfinding on a grid

## Getting Started

```bash
cd Pathfinder
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1. Type a start location (e.g. `Delhi`)
2. Type an end location (e.g. `Chandigarh`)
3. Click **Calculate Path**
4. The route will appear on the map

## Project Structure

```
Pathfinder/
├── src/
│   ├── components/
│   │   ├── MapComponent.jsx        # Leaflet map with route rendering
│   │   └── PathfindingVisualizer.jsx  # Input form and state management
│   ├── utils/
│   │   ├── astar.jsx               # A* algorithm implementation
│   │   ├── createGrid.jsx          # Grid generator for A*
│   │   └── geocode.jsx             # Nominatim geocoding
│   ├── App.jsx
│   └── main.jsx
```

## License

MIT
