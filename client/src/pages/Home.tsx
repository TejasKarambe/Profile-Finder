import { useState } from "react";
import { useProfiles } from "../hooks/useProfiles";
import MapView from "../components/map/MapView";
import ProfileCard from "../components/profile/ProfileCard";
import type { Profile } from "../types/profile";

const Home = () => {
  const { profiles, loading } = useProfiles();
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 h-[calc(100vh-120px)]">
      {/* Profile List */}
      <div className="space-y-4 w-100 overflow-y-auto">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            onSelect={setSelectedProfile}
          />
        ))}
      </div>

      {/* Map */}
      <div className="h-full">
        <MapView
          profiles={profiles}
          selectedProfile={selectedProfile}
        />
      </div>
    </div>
  );
};

export default Home;
