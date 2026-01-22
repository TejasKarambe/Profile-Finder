import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { LatLngLiteral } from "leaflet";
import "../../utils/leafletIcon";

interface Props {
  location: LatLngLiteral | null;
  onChange: (latlng: LatLngLiteral) => void;
}

const LocationMarker = ({ location, onChange }: Props) => {
  useMapEvents({
    click(e) {
      onChange(e.latlng);
    },
  });

  return location ? <Marker position={location} /> : null;
};

const MapPicker = ({ location, onChange }: Props) => {
  return (
    <MapContainer
      center={location ?? [20.5937, 78.9629]} // India default
      zoom={location ? 14 : 5}
      className="h-full w-full rounded"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <LocationMarker location={location} onChange={onChange} />
    </MapContainer>
  );
};

export default MapPicker;
