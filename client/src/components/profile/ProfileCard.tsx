import type { Profile } from "../../types/profile";
import ProfileSummaryButton from "./ProfileSummaryButton";

interface Props {
  profile: Profile;
  onSelect: (profile: Profile) => void;
}

const ProfileCard = ({ profile, onSelect }: Props) => {
  return (
    <div className="border rounded-lg shadow hover:shadow-md transition p-4 space-y-3">
      {/* Photo */}
      <div className="w-full h-40 bg-gray-100 rounded overflow-hidden">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={profile.fullName}
              className="w-full h-28 object-fit rounded transition-transform duration-300 hover:scale-205 hover:object-contain"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Photo
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <h3 className="font-bold text-lg">{profile.fullName}</h3>
        <p className="text-sm text-gray-600">{profile.bio}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
