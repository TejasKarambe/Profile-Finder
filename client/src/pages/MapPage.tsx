import { useProfiles } from "../hooks/useProfiles";
import MapView from "../components/map/MapView";

const MapPage = () => {
  const { profiles, loading } = useProfiles();

  if (loading) return <p>Loading map...</p>;

  return (
    <div className="h-[calc(100vh-80px)]">
      <MapView profiles={profiles} />
    </div>
  );
};

export default MapPage;
