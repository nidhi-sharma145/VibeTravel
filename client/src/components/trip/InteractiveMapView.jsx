import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Hotel, Compass } from 'lucide-react';

// Custom Map Marker Icons using Leaflet divIcon
const createCustomIcon = (color, emoji) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 15px ${color};
        border: 2px solid white;
        font-size: 18px;
      ">
        ${emoji}
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36]
  });
};

const hotelIcon = createCustomIcon('#8b5cf6', '🏨');
const activityIcon = createCustomIcon('#06b6d4', '📍');

export default function InteractiveMapView({ itinerary = [], hotels = [], destination = 'Goa' }) {
  // Extract all valid markers
  const markers = [];

  hotels.forEach(h => {
    if (h.lat && h.lng) {
      markers.push({
        id: `h_${h.name}`,
        type: 'hotel',
        name: h.name,
        details: h.address || h.description,
        lat: h.lat,
        lng: h.lng,
        icon: hotelIcon
      });
    }
  });

  itinerary.forEach(day => {
    day.activities?.forEach(act => {
      if (act.lat && act.lng) {
        markers.push({
          id: `a_${act.title}`,
          type: 'activity',
          name: act.title,
          details: `${act.timeSlot} — ${act.location}`,
          lat: act.lat,
          lng: act.lng,
          icon: activityIcon
        });
      }
    });
  });

  // Default Center
  const defaultCenter = markers.length > 0 ? [markers[0].lat, markers[0].lng] : [15.2993, 74.1240];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-brand-cyan" />
            Interactive Destination Map
          </h3>
          <p className="text-xs text-slate-400">
            Showing key hotels (💜) and itinerary activity points (🩵) around {destination}
          </p>
        </div>
      </div>

      <div className="h-[450px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
        <MapContainer
          center={defaultCenter}
          zoom={12}
          scrollWheelZoom={false}
          style={{ width: '100%', height: '100%' }}
        >
          {/* Dark-themed OpenStreetMap tiles */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {markers.map(m => (
            <Marker key={m.id} position={[m.lat, m.lng]} icon={m.icon}>
              <Popup className="custom-leaflet-popup">
                <div className="p-1">
                  <span className="font-extrabold text-sm text-slate-900 block">{m.name}</span>
                  <span className="text-xs text-slate-600 block">{m.details}</span>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
