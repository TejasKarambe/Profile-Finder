import { create } from "zustand";
import type { Profile } from "../types/profile";
import { ProfileService } from "../services/profile.service";

interface ProfileState {
  profiles: Profile[];
  loading: boolean;
  fetchProfiles: () => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set:any) => ({
  profiles: [],
  loading: false,

  fetchProfiles: async () => {
    set({ loading: true });
    const data = await ProfileService.getAll();
    set({ profiles: data, loading: false });
  },
}));
