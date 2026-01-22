import { MapContainer, TileLayer } from "react-leaflet";
import type { Profile } from "../../types/profile";
import ProfileMarker from "./ProfileMarker";
import "../../utils/leafletIcon";

interface Props {
  profiles: Profile[];
  selectedProfile?: Profile | null;
}

const MapView = ({ profiles, selectedProfile }: Props) => {
  const center: [number, number] = selectedProfile
    ? [selectedProfile.latitude, selectedProfile.longitude]
    : [20.5937, 78.9629]; // India default

  return (
    <MapContainer
      center={center}
      zoom={selectedProfile ? 14 : 5}
      className="h-full w-full rounded-lg"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {profiles.map((profile) => (
        <ProfileMarker key={profile.id} profile={profile} />
      ))}
    </MapContainer>
  );
};

export default MapView;
