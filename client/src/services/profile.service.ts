import api from "./api";
import type { Profile, ProfilePayload } from "../types/profile";

export interface ProfileQuery {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  city?: string;
  country?: string;
}

export const ProfileService = {
  getAll: async (): Promise<Profile[]> => {
    const res = await api.get("/Profiles");
    return res.data.data;
  },

  getPaged: async (query: ProfileQuery) => {
  const res = await api.get("/Profiles", { params: query });
  return res.data;
},

getAdminPaged: async (query: ProfileQuery) => {
  const res = await api.get("/admin/profiles", { params: query });
  return res.data;
},

  getById: async (id: number): Promise<Profile> => {
    const res = await api.get(`/Profiles/${id}`);
    return res.data.data;
  },

  create: async (payload: ProfilePayload) => {
    return api.post("/Profiles", payload);
  },

  update: async (id: number, payload: ProfilePayload) => {
    return api.put(`/Profiles/${id}`, payload);
  },

  delete: async (id: number) => {
    return api.delete(`/Profiles/${id}`);
  },
};
