export async function geocode(location) {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`;

    const response = await fetch(url, {
        headers: { 'Accept-Language': 'en', 'User-Agent': 'AStarPathfinder/1.0' }
    });

    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const data = await response.json();
    if (!data.length) throw new Error(`Location not found: "${location}"`);

    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
}
