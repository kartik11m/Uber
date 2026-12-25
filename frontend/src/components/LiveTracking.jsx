import React, { useEffect, useState } from 'react';

const FALLBACK = { lat: 28.6139, lng: 77.209 };
const LiveTracking = () => {
  const [position, setPosition] = useState(FALLBACK);
  useEffect(() => {
    if (!navigator.geolocation) return undefined;
    const id = navigator.geolocation.watchPosition(
      ({ coords }) => setPosition({ lat: coords.latitude, lng: coords.longitude }),
      () => {}, { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
    );
    return () => navigator.geolocation.clearWatch(id);
  }, []);

  const { lat, lng } = position;
  const delta = 0.018;
  const bounds = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bounds)}&layer=mapnik&marker=${lat}%2C${lng}`;
  return <div className="live-map"><iframe title="Live location map" src={mapUrl} loading="lazy" /><a className="live-map-link" href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`} target="_blank" rel="noreferrer"><i className="ri-map-pin-line" /> Open map</a></div>;
};

export default LiveTracking;
