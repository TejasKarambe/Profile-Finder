import { useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Profile } from "../types/profile";
import { ProfileService } from "../services/profile.service";

const ProfileDetails = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    ProfileService.getById(Number(id)).then(setProfile);
  }, [id]);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{profile.fullName}</h1>
      <p>{profile.bio}</p>
      <p className="text-sm text-gray-600">{profile.address}</p>
    </div>
  );
};

export default ProfileDetails;
