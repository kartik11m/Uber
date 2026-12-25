const axios = require('axios');
const captainModel = require('../models/captain.model');

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org';
const OSRM_URL = 'https://router.project-osrm.org';
const http = axios.create({
    timeout: 12000,
    headers: { 'User-Agent': 'UberRideApp/1.0 (location search and routing)' }
});
const suggestionCache = new Map();
let lastSuggestionRequest = 0;

module.exports.getAddressCoordinate = async (address) => {
    if (!address || typeof address !== 'string') throw new Error('A location is required');
    const response = await http.get(`${NOMINATIM_URL}/search`, {
        params: { q: address, format: 'jsonv2', limit: 1, addressdetails: 0 }
    });
    const place = response.data?.[0];
    if (!place) throw new Error('Location not found. Try adding a city or postal code.');
    return { lat: Number(place.lat), lng: Number(place.lon) };
};

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) throw new Error('Origin and destination are required');
    const [from, to] = await Promise.all([
        module.exports.getAddressCoordinate(origin),
        module.exports.getAddressCoordinate(destination)
    ]);
    const response = await http.get(`${OSRM_URL}/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}`, {
        params: { overview: 'false', steps: 'false' }
    });
    const route = response.data?.routes?.[0];
    if (response.data?.code !== 'Ok' || !route) throw new Error('No driving route found between these locations');
    const meters = Math.round(route.distance);
    const seconds = Math.round(route.duration);
    return {
        distance: meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${meters} m`,
        duration: seconds >= 3600 ? `${Math.floor(seconds / 3600)} hr ${Math.round((seconds % 3600) / 60)} mins` : `${Math.max(1, Math.round(seconds / 60))} mins`,
        distanceValue: meters,
        durationValue: seconds
    };
};

module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input || typeof input !== 'string') throw new Error('query is required');
    const normalized = input.trim().toLowerCase();
    if (normalized.length < 3) return [];
    const cached = suggestionCache.get(normalized);
    if (cached && Date.now() - cached.time < 10 * 60 * 1000) return cached.results;

    // Nominatim's public endpoint asks clients to stay at or below 1 request/sec.
    const wait = Math.max(0, 1100 - (Date.now() - lastSuggestionRequest));
    if (wait) await new Promise(resolve => setTimeout(resolve, wait));
    lastSuggestionRequest = Date.now();
    const response = await http.get(`${NOMINATIM_URL}/search`, {
        params: { q: input.trim(), format: 'jsonv2', limit: 6, addressdetails: 1, dedupe: 1, 'accept-language': 'en' }
    });
    const results = response.data.map((place) => ({
        description: place.display_name,
        place_id: String(place.place_id),
        lat: Number(place.lat),
        lon: Number(place.lon)
    }));
    suggestionCache.set(normalized, { time: Date.now(), results });
    if (suggestionCache.size > 200) suggestionCache.delete(suggestionCache.keys().next().value);
    return results;
};

module.exports.getCaptainsInTheRadius = async (lat, lng, radius) => captainModel.find({
    location: { $geoWithin: { $centerSphere: [[lng, lat], radius / 6371] } }
});
