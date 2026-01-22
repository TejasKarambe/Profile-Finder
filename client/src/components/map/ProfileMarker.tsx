import { Marker, Popup } from "react-leaflet";
import type { Profile } from "../../types/profile";

interface Props {
  profile: Profile;
}

const ProfileMarker = ({ profile }: Props) => {
  return (
    <Marker position={[profile.latitude, profile.longitude]}>
      <Popup minWidth={200}>
        <div className="space-y-2">
          {/* Photo */}
          {profile.photoUrl && (
            <img
              src={profile.photoUrl}
              alt={profile.fullName}
              className="w-full h-28 object-fit rounded transition-transform duration-300 hover:scale-205 hover:object-contain"
            />
          )}

          {/* Info */}
          <div>
            <h3 className="font-bold text-sm">{profile.fullName}</h3>
            <p className="text-xs text-gray-600">{profile.bio}</p>

            {profile.address && (
              <p className="text-xs text-gray-500 mt-1">
                📍 {profile.address}
              </p>
            )}
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

export default ProfileMarker;
