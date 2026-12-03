import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const StoreMap = ({ stores }) => {
  const center = stores.length > 0 ? [stores[0].lat || 20.5937, stores[0].lng || 78.9629] : [20.5937, 78.9629];

  return (
    <MapContainer center={center} zoom={stores.length > 0 ? 10 : 5} className="rounded-2xl shadow-lg border border-gray-100" style={{ height: '400px' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {stores.filter(s => s.lat && s.lng).map((store) => (
        <Marker key={store._id} position={[store.lat, store.lng]}>
          <Popup>
            <div className="font-sans">
              <h3 className="font-bold text-sm mb-1">{store.name}</h3>
              <p className="text-xs text-gray-600">{store.address}</p>
              <p className="text-xs text-gray-500 mt-1">{store.city}, {store.state}</p>
              {store.phone && <p className="text-xs text-primary-600 mt-1">📞 {store.phone}</p>}
              {store.timings && <p className="text-xs text-gray-500">🕐 {store.timings}</p>}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default StoreMap;
