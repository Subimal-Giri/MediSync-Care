import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Default Leaflet marker icons reference bundled asset paths that break
// under Vite; point them at the CDN instead so pins actually render.
const icon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function HospitalMap({ center, hospitals = [] }) {
  if (!center) return null;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card">
      <MapContainer center={center} zoom={12} style={{ height: 360, width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center} icon={icon}>
          <Popup>You are here</Popup>
        </Marker>
        {hospitals.map((h) => (
          <Marker key={h.hospital.id} position={[h.hospital.coordinates[1], h.hospital.coordinates[0]]} icon={icon}>
            <Popup>
              <strong>{h.hospital.name}</strong>
              <br />{h.distanceKm} km away
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
