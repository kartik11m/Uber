import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RouteMap = ({ ride }) => {
  const [coords, setCoords] = useState(null);
  useEffect(() => {
    let active = true;
    const lookup = async () => {
      if (!ride?.pickup || !ride?.destination) return;
      try {
        const headers = { Authorization: `Bearer ${localStorage.getItem('token')}` };
        const [pickup, drop] = await Promise.all([ride.pickup, ride.destination].map(address => axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-coordinates`, { params: { address }, headers })));
        if (active) setCoords({ pickup: pickup.data, drop: drop.data });
      } catch (err) { console.error('Could not locate ride stops:', err.message); }
    };
    lookup();
    return () => { active = false; };
  }, [ride?.pickup, ride?.destination]);

  if (!coords) return <div className="route-map-empty">Route map loads when both ride locations are available.</div>;
  const lat = (coords.pickup.lat + coords.drop.lat) / 2;
  const lng = (coords.pickup.lng + coords.drop.lng) / 2;
  const padLat = Math.max(Math.abs(coords.pickup.lat - coords.drop.lat) * 0.7, 0.012);
  const padLng = Math.max(Math.abs(coords.pickup.lng - coords.drop.lng) * 0.7, 0.012);
  const bbox = `${Math.min(coords.pickup.lng, coords.drop.lng) - padLng},${Math.min(coords.pickup.lat, coords.drop.lat) - padLat},${Math.max(coords.pickup.lng, coords.drop.lng) + padLng},${Math.max(coords.pickup.lat, coords.drop.lat) + padLat}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`;
  return <div className="live-map"><iframe title="Ride route map" src={src} loading="lazy" /><a className="live-map-link" href={`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${coords.pickup.lat}%2C${coords.pickup.lng}%3B${coords.drop.lat}%2C${coords.drop.lng}`} target="_blank" rel="noreferrer"><i className="ri-route-line" /> View driving route</a></div>;
};

export default RouteMap;
