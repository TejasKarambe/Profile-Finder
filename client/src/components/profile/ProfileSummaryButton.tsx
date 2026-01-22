import type { Profile } from "../../types/profile";

interface Props {
  profile: Profile;
  onSelect: (profile: Profile) => void;
}

const ProfileSummaryButton = ({ profile, onSelect }: Props) => {
  return (
    <button
      onClick={() => onSelect(profile)}
      className="text-blue-600 text-sm hover:underline"
    >
      Show on Map
    </button>
  );
};

export default ProfileSummaryButton;
