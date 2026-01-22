import { useEffect } from "react";
import { useProfileStore } from "../store/profileStore";

export const useProfiles = () => {
  const { profiles, fetchProfiles, loading } = useProfileStore();

  useEffect(() => {
    fetchProfiles();
  }, []);

  return { profiles, loading };
};
